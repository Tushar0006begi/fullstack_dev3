const express = require('express');
const router = express.Router();

const User = require('../models/User');
const Listing = require('../models/Listing');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

// In-memory OTP cache
const otpCache = new Map();

// Optional Twilio setup
let twilioClient;
try {
  const twilio = require('twilio');
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
  }
} catch (e) {
  console.log('[API] Twilio module not loaded, using SMS mock fallback.');
}

// === USERS ===
router.get('/users/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const pendingKyc = await User.countDocuments({ kycStatus: 'pending' });
    res.json({ totalUsers, pendingKyc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// === AUTHENTICATION ===
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    // Simplistic plain-text check for prototyping (no hashing)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      },
      token: 'fake-jwt-token'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// === OTP ROUTES ===
router.post('/auth/send-otp', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: 'Phone number required' });
    
    // Generate 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store in cache (5 minutes expiration)
    otpCache.set(phone, { code, expiresAt: Date.now() + 5 * 60 * 1000 });
    
    // Attempt real SMS
    if (twilioClient && process.env.TWILIO_PHONE_NUMBER) {
      try {
        await twilioClient.messages.create({
          body: `Your Drive Nearby secure code is: ${code}`,
          from: process.env.TWILIO_PHONE_NUMBER,
          to: phone
        });
        console.log(`[Twilio SMS] Sent OTP to ${phone}`);
        return res.json({ success: true, message: 'OTP dispatched successfully' });
      } catch (smsErr) {
        console.error('[Twilio Error] Failed to send SMS:', smsErr.message);
        console.log(`\n=== [SMS FALLBACK] ===\nTo: ${phone}\nCode: ${code}\n======================\n`);
        return res.status(500).json({ error: 'Failed to send OTP SMS: ' + smsErr.message });
      }
    } else {
      // Development Fallback Logging
      console.log(`\n=== [SMS FALLBACK (No Twilio Config)] ===\nTo: ${phone}\nOTP Code Required: ${code}\n=========================================\n`);
      return res.json({ success: true, message: 'OTP dispatched successfully (Dev Mode)', dev_code: code });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/auth/verify-otp', async (req, res) => {
  try {
    const { phone, code } = req.body;
    
    const cached = otpCache.get(phone);
    if (!cached) {
      return res.status(400).json({ error: 'No active OTP request found for this number.' });
    }
    if (cached.expiresAt < Date.now()) {
      otpCache.delete(phone);
      return res.status(400).json({ error: 'OTP has expired.' });
    }
    if (cached.code !== code) {
      return res.status(400).json({ error: 'Invalid security code.' });
    }
    
    otpCache.delete(phone);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// === LISTINGS ===
router.get('/listings', async (req, res) => {
  try {
    const listings = await Listing.find().populate('ownerId', 'name avatar');
    res.json(listings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/listings', async (req, res) => {
  try {
    const listing = new Listing(req.body);
    await listing.save();
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// === BOOKINGS ===
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('renterId', 'name avatar')
      .populate('listingId', 'brand model');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/bookings', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
