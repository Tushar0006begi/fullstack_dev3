import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../otp.css';

export default function Otp() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const location = useLocation();
  const navigate = useNavigate();
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState(null);
  const [isSent, setIsSent] = useState(false);

  React.useEffect(() => {
    const dispatchOtp = async () => {
      if (location.state && location.state.phone && !isSent) {
        try {
          const res = await fetch('http://localhost:5000/send-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone: location.state.phone })
          });
          const data = await res.json();
          setIsSent(true);

          if (!res.ok) {
            alert("Error: " + (data.error || "Failed to send OTP"));
            return;
          }

          if (data.dev_code) {
            alert(`[DEV MODE] Twilio is off. Your Mock OTP is: ${data.dev_code}`);
          }
        } catch (err) {
          console.error("Failed to send initial OTP", err);
          alert("Failed to connect to the backend server. Make sure it is running on port 8080!");
        }
      }
    };
    dispatchOtp();
  }, [location.state, isSent]);

  // Handle keypad presses
  const handleKeyPress = (val) => {
    if (val === 'backspace') {
      const reversedIndex = [...code].reverse().findIndex(digit => digit !== '');
      if (reversedIndex !== -1) {
        const targetIndex = 5 - reversedIndex;
        const newCode = [...code];
        newCode[targetIndex] = '';
        setCode(newCode);
      }
    } else if (val === 'fingerprint') {
      // biometric toggle placeholder
    } else {
      const firstEmptyIndex = code.findIndex(digit => digit === '');
      if (firstEmptyIndex !== -1) {
        const newCode = [...code];
        newCode[firstEmptyIndex] = val;
        setCode(newCode);
      }
    }
  };

  const handleVerify = async () => {
    // Ensure all 6 digits are entered
    if (code.includes('')) {
      setError("Please enter the full 6-digit code.");
      return;
    }

    if (!location.state) {
      setError("Missing registration details. Please restart signup.");
      return;
    }

    const enteredOtp = code.join('');

    setIsVerifying(true);
    setError(null);

    try {
      // 1. Ask Server to verify the OTP cleanly
      const verifyRes = await fetch('http://localhost:5000/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: location.state.phone, code: enteredOtp })
      });
      const verifyData = await verifyRes.json();

      if (!verifyRes.ok) {
        throw new Error(verifyData.error || 'Invalid OTP');
      }

      // 2. Verified Successfully -> Create the Final User Record
      const response = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(location.state)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create account');
      }

      // Automatically log the new user in
      localStorage.setItem('user', JSON.stringify(data));

      // Route based on newly created role
      if (data.role === 'owner') {
        navigate('/my-listings');
      } else {
        navigate('/dashboard'); // Renter goes to dashboard
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="otp-page">
      <div className="otp-container">
        {/* Header */}
        <header className="otp-header">
          <Link to="/signup" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            OTP Verification
          </Link>
          <span className="brand-text">Drive Nearby</span>
        </header>

        <main className="otp-main fade-in">
          {/* Security Icon */}
          <div className="security-icon-wrap delay-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <path d="M9 12l2 2 4-4"></path>
            </svg>
          </div>

          <h1 className="otp-title delay-1">Security Check</h1>
          <p className="otp-subtitle delay-1">
            We've sent a 6-digit code to <strong>{location.state?.phone || '+1 (555) 000-0092'}</strong>.<br />
            Please enter it below to continue. <span style={{ color: '#64748b', fontSize: '0.8rem' }}>(Check server terminal for code)</span>
          </p>

          {/* OTP Input Boxes */}
          <div className="otp-inputs delay-2">
            {code.map((digit, index) => (
              <div key={index} className={`otp-box ${digit !== '' ? 'filled' : ''}`}>
                {digit !== '' ? digit : <span className="dot-placeholder">&bull;</span>}
              </div>
            ))}
          </div>

          {/* Resend Actions */}
          <div className="resend-actions delay-2">
            <div className="timer-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              RESEND IN 0:59
            </div>
            <button className="btn-resend">Resend Code</button>
          </div>

          {/* Verify Button */}
          <div className="verify-action delay-2">
            {error && <div className="error-message" style={{ color: 'red', marginBottom: '16px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}
            <button className="btn btn-primary btn-verify" onClick={handleVerify} disabled={isVerifying}>
              {isVerifying ? 'Verifying...' : 'Verify & Continue'}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>

          {/* Keypad */}
          <div className="keypad slide-in-right delay-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button key={num} className="key" onClick={() => handleKeyPress(num.toString())}>
                {num}
              </button>
            ))}
            <button className="key icon-key fingerprint-key" onClick={() => handleKeyPress('fingerprint')}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 13.5a10 10 0 0 1 20 0M12 20v-8M8 20v-5.5M16 20v-5.5"></path>
                <path d="M4 17.5A8 8 0 0 1 20 17.5M12 7.5a4.5 4.5 0 0 0-9 0M21 10.5a7 7 0 0 0-14 0"></path>
              </svg>
            </button>
            <button className="key" onClick={() => handleKeyPress('0')}>0</button>
            <button className="key icon-key backspace-key" onClick={() => handleKeyPress('backspace')}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M22 3H7c-.69 0-1.23.35-1.59.88L0 12l5.41 8.11c.36.53.9.89 1.59.89h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-3 12.59L17.59 17 14 13.41 10.41 17 9 15.59 12.59 12 9 8.41 10.41 7 14 10.59 17.59 7 19 8.41 15.41 12 19 15.59z"></path>
              </svg>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
