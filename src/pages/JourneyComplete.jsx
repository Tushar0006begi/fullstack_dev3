import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../journey-complete.css';

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const UserHeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const StarFilled = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="var(--brand-blue-dark)" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const StarEmpty = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="#cbd5e1" stroke="#cbd5e1" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const VerifiedBadge = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="white" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default function JourneyComplete() {
  const navigate = useNavigate();
  const [vehicleRating, setVehicleRating] = useState(4);
  const [hostRating, setHostRating] = useState(5);

  return (
    <div className="journey-complete-page fade-in">
      {/* Header */}
      <header className="jc-header">
        <button className="icon-btn-transparent" onClick={() => navigate('/my-bookings')}>
          <CloseIcon />
        </button>
        <span className="jc-brand-title">The Editorial Motion</span>
        <div className="jc-header-right-btn">
          <UserHeartIcon />
        </div>
      </header>

      <main className="jc-main scrollable">
        <div className="jc-intro">
          <h1 className="jc-title">Journey Complete.</h1>
          <p className="jc-subtitle">
            Your experience drives our community. How was your time with the vehicle and its curator?
          </p>
        </div>

        {/* Vehicle Card */}
        <section className="jc-card vehicle-card fade-in delay-1">
          <div className="vc-image-container">
            <img 
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80" 
              alt="2023 BMW M4 Competition" 
              className="vc-img" 
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80'; }} 
            />
          </div>
          
          <div className="vc-body">
            <span className="eyebrow-label">THE VEHICLE</span>
            <h2 className="item-title">2023 BMW M4 Competition</h2>
            
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={`v-${star}`} onClick={() => setVehicleRating(star)} className="star-btn">
                  {star <= vehicleRating ? <StarFilled /> : <StarEmpty />}
                </button>
              ))}
            </div>

            <span className="eyebrow-label mt-5">PERFORMANCE & CONDITION</span>
            <textarea 
              className="jc-textarea" 
              placeholder="Describe the driving dynamics and cleanliness..."
            ></textarea>
          </div>
        </section>

        {/* Host Card */}
        <section className="jc-card host-card fade-in delay-2">
          <div className="hc-avatar-wrapper">
            <img 
              src="https://i.pravatar.cc/150?img=60" 
              alt="Julian Vance" 
              className="hc-avatar" 
            />
            <div className="hc-verified-badge">
              <VerifiedBadge />
            </div>
          </div>
          
          <span className="eyebrow-label center">THE HOST</span>
          <h2 className="item-title center">Julian Vance</h2>
          <p className="hc-question">
            How was Julian's communication and the hand-off process?
          </p>
          
          <div className="rating-stars center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={`h-${star}`} onClick={() => setHostRating(star)} className="star-btn">
                {star <= hostRating ? <StarFilled /> : <StarEmpty />}
              </button>
            ))}
          </div>
        </section>

        {/* Private Feedback */}
        <section className="jc-feedback-section fade-in delay-3">
          <h2 className="feedback-title">Private Feedback for Julian</h2>
          <p className="feedback-desc">
            This won't be shown publicly. Share tips for future rentals.
          </p>
          <textarea 
            className="jc-textarea light-bg" 
            placeholder="Optional notes for the owner..."
          ></textarea>
        </section>

        <div className="bottom-nav-spacer"></div>
      </main>

      {/* Fixed Bottom Action Bar */}
      <div className="jc-bottom-actions">
        <button className="jc-btn-skip" onClick={() => navigate('/my-bookings')}>
          Skip for now
        </button>
        <button className="jc-btn-submit" onClick={() => navigate('/my-bookings')}>
          Submit Review
        </button>
      </div>
    </div>
  );
}
