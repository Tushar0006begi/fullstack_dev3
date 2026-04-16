import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../listing-success.css';

const CheckMassiveIcon = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#9f1239" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const CameraIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="4" fill="white"></circle>
  </svg>
);

const MegaphoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 19 2 12 11 5 11 19"></polygon>
    <path d="M22 15.73A8 8 0 0 0 22 8.27"></path>
    <path d="M18 12.5a3.5 3.5 0 0 0 0-1"></path>
    <path d="M11 19v3"></path>
    <path d="M8 15.5v3.5"></path>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);


export default function ListingSuccess() {
  const navigate = useNavigate();

  return (
    <div className="success-page">
      <main className="success-main fade-in">
        
        {/* Main Header Component */}
        <div className="success-hero">
          <div className="massive-icon-wrap pop-up">
            <CheckMassiveIcon />
          </div>
          <h1 className="success-title">Your car is live for <br/>rent!</h1>
          <p className="success-desc">
            Congratulations! Your vehicle is now visible to thousands of potential renters in your area.
          </p>
        </div>

        {/* Live Listing Card */}
        <div className="live-card delay-1">
          <div className="live-card-img-wrap">
            <div className="active-badge">ACTIVE NOW</div>
            <img src="/images/cars/exterior_mock.png" alt="2023 Tesla Model S" className="live-car-img" />
          </div>
          
          <div className="live-card-content">
            <div className="live-card-top">
              <h2 className="live-car-title">2023 Tesla Model S</h2>
              <div className="new-badge">
                <StarIcon /> NEW
              </div>
            </div>
            
            <div className="live-car-location">
              <MapPinIcon /> Downtown, Los Angeles
            </div>

            <div className="live-card-grid">
              <div className="grid-item">
                <span className="grid-label">DAILY RATE</span>
                <span className="grid-value"><span className="val-big">$145</span> / day</span>
              </div>
              <div className="grid-divider"></div>
              <div className="grid-item">
                <span className="grid-label">PROTECTION</span>
                <span className="grid-value val-blue">Premium Plan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="main-action-buttons delay-2">
          <button className="btn-primary" onClick={() => console.log('Viewing...')}>
            View Listing
          </button>
          <button className="btn-secondary" onClick={() => navigate('/my-listings')}>
            Go to Dashboard
          </button>
        </div>

        {/* Upsell Cards */}
        <div className="upsell-container delay-3">
          <div className="upsell-card">
            <CameraIcon />
            <h4 className="upsell-title">Pro Photos</h4>
            <p className="upsell-desc">Book a professional photographer to boost bookings by 3x.</p>
          </div>

          <div className="upsell-card">
            <MegaphoneIcon />
            <h4 className="upsell-title">Boost Visibility</h4>
            <p className="upsell-desc">Share your unique link on social media to start earning.</p>
          </div>

          <div className="upsell-card">
            <ShieldCheckIcon />
            <h4 className="upsell-title">Host Support</h4>
            <p className="upsell-desc">Our premium protection plan is active for your peace of mind.</p>
          </div>
        </div>

        {/* Footer */}
        <div className="success-footer delay-4">
          HOSTING WITH KINETIC COBALT • REF: KC-92831-XP
        </div>

      </main>
    </div>
  );
}
