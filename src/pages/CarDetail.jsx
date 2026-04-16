import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../car-detail.css';

/* ICONS */
const BackArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const HeartIcon = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
   </svg>
);

const ShareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3"></circle>
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="19" r="3"></circle>
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
  </svg>
);

const SparkleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const CarFrontIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
    <rect x="7" y="14" width="2" height="2" fill="white"></rect>
    <rect x="15" y="14" width="2" height="2" fill="white"></rect>
  </svg>
);

const StarFilled = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#eab308" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const MapPinSolid = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="white"></circle>
  </svg>
);

const MessageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const BlueCheckBadge = () => (
  <div className="verified-badge">
    <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="var(--brand-blue-dark)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  </div>
);


export default function CarDetail() {
  const navigate = useNavigate();

  return (
    <div className="car-detail-page">
      {/* Header */}
      <header className="fixed-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <BackArrowIcon />
        </button>
        <span className="brand-title">The Editorial Motion</span>
        <div className="header-actions">
          <button className="icon-btn"><HeartIcon /></button>
          <button className="icon-btn"><ShareIcon /></button>
        </div>
      </header>

      <main className="detail-content scrollable">
        {/* Photo Gallery Grid */}
        <section className="gallery-section fade-in">
          <div className="hero-img-wrap">
            <img src="/images/cars/exterior_mock.png" alt="2024 Kinetic S-Pro Main" className="cover-img" onError={(e) => e.target.src='/car_interior.png'} />
          </div>
          <div className="side-imgs-col">
            <div className="side-img-wrap">
              <img src="/images/cars/bmw.png" alt="Interior" className="cover-img" onError={(e) => e.target.src='/car_interior.png'} />
            </div>
            <div className="side-img-wrap more-photos-box">
              <img src="/images/cars/porsche.png" alt="Wheel" className="cover-img blurred" onError={(e) => e.target.src='/car_interior.png'} />
              <div className="more-photos-overlay">
                +12<br/>Photos
              </div>
            </div>
          </div>
        </section>

        {/* Title & Price Area */}
        <section className="title-price-area fade-in delay-1">
          <span className="car-eyebrow">PREMIUM ELECTRIC</span>
          <h1 className="car-title-large">2024 Kinetic S-Pro</h1>
          
          <div className="price-details-row">
            <div className="ai-badge-group">
              <div className="badge-great-value">
                <SparkleIcon /> GREAT VALUE
              </div>
              <span className="listed-time">Listed 2 days ago</span>
            </div>
            
            <div className="price-block">
              <div className="main-price">$84,950</div>
              <div className="sub-price">$1,250/mo est.</div>
            </div>
          </div>
        </section>

        {/* Specs Grid */}
        <section className="specs-grid fade-in delay-2">
          {/* Highlight Spec Card */}
          <div className="spec-card hero-spec">
            <CarFrontIcon />
            <h2 className="spec-heading">Zero to 60 in 2.9 seconds</h2>
            <p className="spec-desc">Experience the peak of electric performance with dual motors.</p>
          </div>

          <div className="mini-specs-flex">
            <div className="mini-spec-card">
              <span className="spec-label">MILEAGE</span>
              <span className="spec-val">3,250</span>
            </div>
            <div className="mini-spec-card">
              <span className="spec-label">DRIVETRAIN</span>
              <span className="spec-val">AWD</span>
            </div>
            <div className="mini-spec-card">
              <span className="spec-label">RANGE</span>
              <span className="spec-val">380 <span className="unit">mi</span></span>
            </div>
            <div className="mini-spec-card">
              <span className="spec-label">COLOR</span>
              <span className="spec-val">Cobalt</span>
            </div>
          </div>
        </section>

        {/* Owner Trust Card */}
        <section className="owner-section fade-in delay-3">
          <div className="owner-card">
            <div className="owner-profile">
              <div className="owner-avatar-wrap">
                <img src="/avatar_1.png" alt="Julian Montgomery" onError={(e)=>e.target.src='https://i.pravatar.cc/150?img=11'} />
                <BlueCheckBadge />
              </div>
              <div className="owner-info">
                <h3 className="owner-name">Julian Montgomery</h3>
                <div className="owner-meta">Private Seller • Joined 2018</div>
                <div className="owner-rating">
                  <StarFilled /><StarFilled /><StarFilled /><StarFilled /><StarFilled /> <span className="rating-num">5.0</span>
                </div>
              </div>
            </div>
            <div className="owner-score-box">
              <span className="score-label">OWNER TRUST SCORE</span>
              <div className="score-val">98<span className="base-score">/100</span></div>
              <span className="score-status">Highly Trusted</span>
            </div>
          </div>
        </section>

        {/* Map Preview */}
        <section className="map-preview-section fade-in delay-4">
          <div className="map-block">
            {/* Using background color/pattern to simulate a map, or user can replace with image */}
            <div className="map-placeholder-bg"></div>
            <div className="map-location-pill">
              <MapPinSolid />
              <div className="loc-text-wrap">
                <span className="loc-title">West Lake Hills</span>
                <span className="loc-desc">Austin, TX • 12 miles away</span>
              </div>
            </div>
          </div>
        </section>

        <div style={{height: '120px'}}></div>
      </main>

      {/* Sticky Bottom Actions */}
      <div className="car-detail-bottom-action">
        <button className="icon-action-btn">
          <MessageIcon />
        </button>
        <button className="icon-action-btn">
          <PhoneIcon />
        </button>
        <button className="primary-action-btn" onClick={() => navigate('/explore/contact')}>
          Contact Owner
        </button>
      </div>
    </div>
  );
}
