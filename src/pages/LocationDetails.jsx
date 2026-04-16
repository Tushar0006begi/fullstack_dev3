import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../location-details.css';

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

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const CrosshairIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="16"></line>
    <line x1="8" y1="12" x2="16" y2="12"></line>
  </svg>
);

const CarPinIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="10" width="18" height="8" rx="2"></rect>
    <path d="M5 10l1.5-4.5h11L19 10"></path>
    <circle cx="7" cy="18" r="2"></circle>
    <circle cx="17" cy="18" r="2"></circle>
  </svg>
);

const LocationPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
  </svg>
);


export default function LocationDetails() {
  const navigate = useNavigate();

  return (
    <div className="location-page">
      {/* Map Background Layer */}
      <div className="map-background">
        {/* We use a CSS grid pattern to simulate a clean street map background */}
        <div className="map-grid-layer"></div>
      </div>

      <div className="location-ui-layer">
        <header className="location-header">
          <button className="icon-btn" onClick={() => navigate(-1)}>
            <BackIcon />
          </button>
          <span className="header-title">My Listings</span>
          <button className="icon-btn">
            <PlusIcon />
          </button>
        </header>

        <main className="location-main">
          {/* Progress Header */}
          <div className="progress-header fade-in">
            <div className="progress-top">
              <span className="step-text">STEP 04 OF 05</span>
              <span className="step-label">Location Details</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '80%' }}></div>
            </div>
          </div>

          {/* Title Area */}
          <div className="location-title-area fade-in delay-1">
            <h1 className="location-title">
              Pin your <span className="highlight">car's home.</span>
            </h1>
            <p className="location-desc">
              Precise location helps renters find your vehicle faster. Use the map or search bar to set the pickup spot.
            </p>
          </div>

          {/* Center Map Pin (Visual Only) */}
          <div className="center-pin-container fly-up delay-2">
            <div className="car-pin">
              <CarPinIcon />
            </div>
            <div className="pin-leg"></div>
          </div>

          {/* Fixed Bottom UI Elements */}
          <div className="location-bottom-elements">
            
            {/* Search Input */}
            <div className="search-bar fade-in delay-2">
              <span className="search-icon"><SearchIcon /></span>
              <input type="text" defaultValue="240 Stockton St, San Francisco, CA" />
              <button className="gps-icon"><CrosshairIcon /></button>
            </div>

            {/* Confirmed Area Card */}
            <div className="confirmed-area-card fade-in delay-3">
              <div className="confirmed-icon">
                <LocationPinIcon />
              </div>
              <div className="confirmed-text">
                <span className="confirmed-label">CONFIRMED AREA</span>
                <h4 className="confirmed-title">Union Square District</h4>
                <p className="confirmed-desc">Car will be pinned at this exact location for booking requests.</p>
              </div>
            </div>

          </div>
        </main>

        <footer className="location-footer fade-in delay-3">
          <button className="btn-secondary-action">
            SAVE<br/>DRAFT
          </button>
          <button className="btn-primary-action" onClick={() => navigate('/add-listing/review')}>
            CONFIRM<br/>LOCATION
          </button>
        </footer>
      </div>
    </div>
  );
}
