import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../post-trip-feedback.css';

// SVG Icons
const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const StarFilled = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const StarEmpty = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#cbd5e1" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const CarSparkleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H9.3a2 2 0 0 0-1.6.8L5 11l-5.16.86a1 1 0 0 0-.84.99V16h3"></path>
    <circle cx="6.5" cy="16.5" r="2.5"></circle>
    <circle cx="16.5" cy="16.5" r="2.5"></circle>
    <path d="M20 5l-2-2"></path>
    <path d="M20 1v3"></path>
    <path d="M24 5h-3"></path>
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <polyline points="9 12 11 14 15 10"></polyline>
  </svg>
);

// Bottom Nav Icons
const ExploreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const TripsSearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <circle cx="12" cy="12" r="10" fill="#dbeafe"></circle>
    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="var(--brand-blue-dark)" transform="translate(1 1) scale(0.9)"></path>
  </svg>
);

const WalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
    <line x1="2" y1="10" x2="22" y2="10"></line>
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

export default function PostTripFeedback() {
  const navigate = useNavigate();
  const [vehicleRating, setVehicleRating] = useState(4);
  const [hostRating, setHostRating] = useState(5);
  const [spotless, setSpotless] = useState(false);
  const [onTime, setOnTime] = useState(false);

  return (
    <div className="ptf-page">
      {/* Header */}
      <header className="ptf-header">
        <button className="icon-btn-transparent" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <span className="ptf-brand-title">The Editorial Motion</span>
        <div className="ptf-avatar-wrap">
          <img src="https://i.pravatar.cc/150?img=11" alt="User" />
        </div>
      </header>

      <main className="ptf-main scrollable">
        <div className="ptf-intro fade-in">
          <span className="ptf-eyebrow">POST-TRIP FEEDBACK</span>
          <h1 className="ptf-maintitle">How was your Journey?</h1>
          <p className="ptf-desc">
            Your feedback helps the community maintain the highest standards of architectural travel.
          </p>
        </div>

        {/* Vehicle Card */}
        <section className="ptf-card fade-in delay-1">
          <div className="veh-img-container">
            <img 
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80" 
              alt="BMW 5 Series" 
              className="veh-img" 
            />
            <div className="veh-img-overlay">
              <h2 className="veh-name">BMW 5 Series</h2>
              <span className="veh-meta">Luxury Class • 2023</span>
            </div>
          </div>
          <div className="ptf-card-body">
            <span className="ptf-label-dark">Rate the Vehicle</span>
            <div className="rating-row-bg">
              <div className="stars-flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={`v-${star}`} onClick={() => setVehicleRating(star)} className="star-btn-sm">
                    {star <= vehicleRating ? <StarFilled /> : <StarEmpty />}
                  </button>
                ))}
              </div>
              <span className="rating-score">{vehicleRating}.0</span>
            </div>
          </div>
        </section>

        {/* Host Card */}
        <section className="ptf-card ptf-host-card fade-in delay-2">
          <div className="hc-top">
            <img src="https://i.pravatar.cc/150?img=60" alt="Julian Vasseur" className="hc-img" />
            <div className="hc-info">
              <h3 className="hc-name">Julian Vasseur</h3>
              <span className="hc-meta">Host since 2021</span>
            </div>
          </div>
          <span className="ptf-label-meta">RATE COMMUNICATION</span>
          <div className="stars-flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={`h-${star}`} onClick={() => setHostRating(star)} className="star-btn-sm">
                {star <= hostRating ? <StarFilled /> : <StarEmpty />}
              </button>
            ))}
          </div>
        </section>

        {/* Review Card */}
        <section className="ptf-card fade-in delay-3">
          <div className="ptf-card-body">
            <h2 className="ptf-section-title">Write a Review</h2>
            <span className="ptf-label-dark block mb-2">Detailed Experience</span>
            <textarea 
              className="ptf-textarea" 
              placeholder="Describe the vehicle condition, the drive, and the host's coordination..."
            ></textarea>
            
            <div className="chips-grid">
              <div className={`ptf-chip ${spotless ? 'active' : ''}`} onClick={() => setSpotless(!spotless)}>
                <div className="chip-left">
                  <CarSparkleIcon />
                  <span className="chip-lbl">Spotless</span>
                </div>
                <div className={`chip-checkbox ${spotless ? 'checked' : ''}`}></div>
              </div>
              
              <div className={`ptf-chip ${onTime ? 'active' : ''}`} onClick={() => setOnTime(!onTime)}>
                <div className="chip-left">
                  <ClockIcon />
                  <span className="chip-lbl">On-Time</span>
                </div>
                <div className={`chip-checkbox ${onTime ? 'checked' : ''}`}></div>
              </div>
            </div>

            <button className="ptf-btn-primary" onClick={() => navigate('/dashboard')}>
              Submit Feedback
            </button>
            <div className="ptf-skip-wrap">
              <button className="ptf-btn-link" onClick={() => navigate('/dashboard')}>
                Skip for now
              </button>
            </div>
          </div>
        </section>

        {/* Verification Alert Info */}
        <section className="ptf-alert fade-in delay-3">
          <div className="alert-icon-wrap">
             <ShieldCheckIcon />
          </div>
          <p className="alert-text">
            Your review <strong>will</strong> be verified by our quality assurance team to ensure authenticity and respect <strong>for</strong> our community standards.
          </p>
        </section>

        <div className="bottom-nav-spacer"></div>
      </main>

      {/* Bottom Nav */}
      <nav className="mb-bottom-nav">
        <div className="r-nav-item" onClick={() => navigate('/rent-map')}>
          <div className="outline-icon-wrap"><ExploreIcon /></div>
          <span>EXPLORE</span>
        </div>
        <div className="r-nav-item active">
          <TripsSearchIcon />
          <span>TRIPS</span>
        </div>
        <div className="r-nav-item">
          <div className="outline-icon-wrap"><WalletIcon /></div>
          <span>WALLET</span>
        </div>
        <div className="r-nav-item">
          <div className="outline-icon-wrap"><ProfileIcon /></div>
          <span>PROFILE</span>
        </div>
      </nav>

    </div>
  );
}
