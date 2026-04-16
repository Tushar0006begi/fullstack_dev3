import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../review-listing.css';

const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"></path>
  </svg>
);

const RocketIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
  </svg>
);

const ExploreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const CarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="10" width="18" height="8" rx="2"></rect>
    <path d="M5 10l1.5-4.5h11L19 10"></path>
    <circle cx="7" cy="18" r="2"></circle>
    <circle cx="17" cy="18" r="2"></circle>
  </svg>
);

const WalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);


export default function ReviewListing() {
  const navigate = useNavigate();

  const handleGoLive = () => {
    // Proceed to success screen
    navigate('/add-listing/success');
  };

  return (
    <div className="review-page">
      <header className="review-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <span className="header-title">My Listings</span>
        <button className="icon-btn">
          <PlusIcon />
        </button>
      </header>

      <main className="review-main">
        <div className="review-top fade-in">
          <span className="step-text">STEP 5 OF 5</span>
          <h1 className="review-title">
            Ready to <span className="highlight-italic">Go Live?</span>
          </h1>
          <p className="review-desc">
            Review your vehicle details and photographs. This is how your listing will appear to potential buyers.
          </p>
        </div>

        {/* Main Image Cover */}
        <div className="review-main-image fade-in delay-1">
          <img src="/images/cars/bmw.png" alt="Car Exterior" />
          <span className="badge">FRONT PROFILE</span>
        </div>

        {/* Details Card */}
        <div className="details-card fade-in delay-1">
          <h2 className="car-name">2023 BMW M5 Competition</h2>
          <p className="car-color">Individual Frozen Marina Bay Blue</p>
          
          <div className="specs-row">
            <div className="spec-item">
              <span className="spec-label">MILEAGE</span>
              <span className="spec-value">12,400 mi</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">TRANSMISSION</span>
              <span className="spec-value">Automatic</span>
            </div>
          </div>
        </div>

        {/* Price Card */}
        <div className="price-card fade-in delay-2">
          <span className="price-label">ASKING PRICE</span>
          <h3 className="price-value">$104,500</h3>
          <span className="verified-badge">Verified Specs</span>
        </div>

        {/* Location Card */}
        <div className="location-card fade-in delay-2">
          <div className="map-thumb">
            {/* Map abstract icon matching screenshot */}
            <div className="map-art"></div>
          </div>
          <div className="location-info">
            <span className="loc-label">LOCATION</span>
            <h4 className="loc-value">Beverly Hills, CA</h4>
            <p className="loc-desc">90210 • 12 miles from city center</p>
          </div>
          <button className="btn-edit-round">
            <EditIcon />
          </button>
        </div>

        {/* Owner's Note Card */}
        <div className="note-card fade-in delay-2">
          <div className="note-header">
            <h4>Owner's Note</h4>
            <button className="btn-edit-text">EDIT</button>
          </div>
          <p className="note-text">
            "Immaculate condition, single owner, garage kept. Upgraded carbon fiber interior package and sport exhaust. Full service history at BMW Beverly Hills. No accidents or track days."
          </p>
        </div>

        {/* Minimal Photo Gallery */}
        <div className="gallery-preview fade-in delay-3">
          <div className="gallery-thumb">
            <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=200" alt="Interior" />
          </div>
          <div className="gallery-thumb">
            <img src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=200" alt="Wheel" />
          </div>
          <div className="gallery-more">
            <span>+8</span>
          </div>
        </div>

        {/* Go Live Action */}
        <div className="action-area fade-in delay-3">
          <button className="btn-go-live" onClick={handleGoLive}>
            <RocketIcon />
            Go Live Now
          </button>
          <p className="disclaimer">
            By clicking "Go Live Now" you agree to our <a href="#">Seller Terms & Conditions</a> and confirm all information is accurate.
          </p>
        </div>
      </main>

      {/* Bottom Nav spacer */}
      <div style={{ height: '80px' }}></div>

      {/* Bottom Navigation */}
      <nav className="portfolio-bottom-nav">
        <div className="nav-item">
          <ExploreIcon />
          <span>EXPLORE</span>
        </div>
        <div className="nav-item active">
          <CarIcon />
          <span>MY CARS</span>
        </div>
        <div className="nav-item">
          <WalletIcon />
          <span>WALLET</span>
        </div>
        <div className="nav-item">
          <ProfileIcon />
          <span>PROFILE</span>
        </div>
      </nav>
    </div>
  );
}
