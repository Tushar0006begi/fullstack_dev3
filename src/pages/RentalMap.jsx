import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../rental-map.css';

/* MAP ICONS */
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const SearchMagnifyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const LightningIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const UsersIcon = () => (
   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
     <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
     <circle cx="9" cy="7" r="4"></circle>
     <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
   </svg>
);

const CarFrontIcon = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
     <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
   </svg>
);

const HeartSolidIcon = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
   </svg>
);

const LocationDotIcon = () => (
   <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <circle cx="12" cy="12" r="6"></circle>
  </svg>
);

/* TAB BAR ICONS */
const TabExploreFillIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="white"></polygon>
  </svg>
);

const TabTripsIcon = () => (
   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="3"></circle>
    <line x1="12" y1="2" x2="12" y2="9"></line>
    <line x1="12" y1="15" x2="12" y2="22"></line>
    <line x1="2" y1="12" x2="9" y2="12"></line>
    <line x1="15" y1="12" x2="22" y2="12"></line>
  </svg>
);

const TabWalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
  </svg>
);

const TabProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);


function RentalMap() {
  const navigate = useNavigate();

  return (
    <div className="rental-map-page">
      {/* Map Background Layer */}
      <div className="rental-map-layer"></div>

      {/* Foreground UI */}
      <div className="rental-ui-overlay">
        
        {/* Header */}
        <header className="rental-header fade-in">
          <button className="icon-btn">
            <MenuIcon />
          </button>
          <span className="rental-brand-title">The Editorial Motion</span>
          <div className="rental-avatar">
            <img src="/avatar_buyer.png" alt="You" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=12'; }} />
          </div>
        </header>

        {/* Floating Search Container */}
        <section className="search-floating-section fade-in delay-1">
          <div className="search-params-card" onClick={() => navigate('/rent-map/filters')} style={{cursor: 'pointer'}}>
            <div className="param-block left">
              <span className="param-label">LOCATION</span>
              <div className="param-val">
                <SearchMagnifyIcon /> <span>Near Union<br/>Square, SF</span>
              </div>
            </div>
            <div className="param-divider"></div>
            <div className="param-block right">
              <span className="param-label">TIMELINE</span>
              <div className="param-val">
                <span>Today, 10:00<br/>AM</span>
              </div>
            </div>
          </div>

          <div className="pills-scroll-row">
            <button className="filter-pill active">
              <StarIcon /> Premium
            </button>
            <button className="filter-pill">
              <LightningIcon /> Electric
            </button>
            <button className="filter-pill">
              <UsersIcon /> Family
            </button>
          </div>
        </section>

        {/* Map Center Pin */}
        <div className="map-center-pin fade-in delay-2">
          <CarFrontIcon />
        </div>

        {/* Main Focused Car Card */}
        <section className="focused-car-section fade-in delay-3">
          <div className="rental-car-card">
            <div className="rental-car-img-wrap">
              <div className="status-badge-overlay">AVAILABLE NOW</div>
              <img src="/images/cars/taycan.png" alt="Porsche Taycan" className="rental-car-img" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2787&auto=format&fit=crop'; }} />
            </div>
            
            <div className="rental-car-content">
              <div className="card-header-row">
                <div className="card-titles">
                  <h2 className="car-name">2024 Taycan 4S</h2>
                  <p className="car-sub">Electric &bull; 320mi range</p>
                </div>
                <button className="btn-favorite">
                  <HeartSolidIcon />
                </button>
              </div>

              <div className="car-metas">
                <span className="meta-item"><StarIcon /> 4.9 (128)</span>
                <span className="meta-dot">&bull;</span>
                <span className="meta-item"><LocationDotIcon /> 0.4 mi</span>
              </div>

              <div className="card-footer-row">
                <div className="price-block">
                  <span className="price-bold">$145</span>
                  <span className="price-unit">/day</span>
                </div>
                <button className="btn-reserve" onClick={() => navigate('/rent-map/car/2')}>
                  Reserve Now
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>

      {/* BOTTOM NAVIGATION */}
      <nav className="rental-bottom-nav fade-in delay-2">
        <div className="r-nav-item active">
          <div className="fill-icon-wrap">
            <TabExploreFillIcon />
          </div>
          <span>EXPLORE</span>
        </div>
        <div className="r-nav-item" onClick={() => navigate('/my-bookings')}>
          <TabTripsIcon />
          <span>TRIPS</span>
        </div>
        <div className="r-nav-item">
          <TabWalletIcon />
          <span>WALLET</span>
        </div>
        <div className="r-nav-item">
          <TabProfileIcon />
          <span>PROFILE</span>
        </div>
      </nav>
    </div>
  );
}

export default RentalMap;
