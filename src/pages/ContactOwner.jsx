import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../contact-owner.css';

/* ICONS */
const BackArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const MoreIcon = () => (
   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1.5"></circle>
    <circle cx="12" cy="5" r="1.5"></circle>
    <circle cx="12" cy="19" r="1.5"></circle>
  </svg>
);

const MapPinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="white"></circle>
  </svg>
);

const ShieldCheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const PhoneFillIcon = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="none">
     <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
   </svg>
);

const EnvelopeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6" stroke="white" strokeWidth="2"></polyline>
  </svg>
);

/* TAB BAR ICONS */
const TabSearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const TabHeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const TabMessageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const TabProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);


function ContactOwner() {
  const navigate = useNavigate();

  return (
    <div className="contact-page fade-in">
      {/* Header */}
      <header className="contact-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <BackArrowIcon />
        </button>
        <span className="contact-title">Contact Owner</span>
        <button className="icon-btn">
          <MoreIcon />
        </button>
      </header>

      <main className="contact-main">
        {/* Inquiry Card */}
        <section className="inquiry-section">
          <div className="inquiry-card">
            <div className="inquiry-img-wrap">
              <img src="/images/cars/jaguar.jpg" alt="1967 Jaguar E-Type" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1549488344-c7da49479b18?q=80&w=2669&auto=format&fit=crop'; }} />
            </div>
            <div className="inquiry-content">
              <span className="inquiry-label">INQUIRY FOR</span>
              <h2 className="inquiry-car">1967 Jaguar E-Type</h2>
              <div className="inquiry-details">$185,000 • New York, NY</div>
            </div>
            <button className="btn-view-listing" onClick={() => navigate(-1)}>
              View Listing
            </button>
          </div>
        </section>

        {/* Owner Profile */}
        <section className="owner-profile-section delay-1 fade-in">
          <div className="owner-avatar-large">
            <img src="/avatar_1.png" alt="Julian Thorne" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=11'; }} />
            <div className="online-status"></div>
          </div>
          <h1 className="owner-full-name">Julian Thorne</h1>
          <div className="owner-sub-meta">Verified Owner • Private Collector</div>
        </section>

        {/* Trust & Location Info */}
        <section className="info-pills-section delay-2 fade-in">
          <div className="info-row">
            <div className="info-icon-box">
              <MapPinIcon />
            </div>
            <div className="info-text-col">
              <span className="info-label">LOCATION</span>
              <span className="info-value">Manhattan, New York</span>
            </div>
          </div>

          <div className="info-row">
            <div className="info-icon-box">
              <ShieldCheckIcon />
            </div>
            <div className="info-text-col">
              <span className="info-label">TRUST LEVEL</span>
              <span className="info-value">Top Rated Seller • 42 Sales</span>
            </div>
          </div>
        </section>

        {/* Contact Actions */}
        <section className="contact-actions-section delay-3 fade-in">
          <button className="btn-call">
            <PhoneFillIcon /> Call Owner
          </button>
          
          <button className="btn-email">
            <EnvelopeIcon /> Email Owner
          </button>

          <p className="terms-disclaimer">
            By contacting the owner, you agree to our Terms of Service. Response time is typically under 2 hours.
          </p>
        </section>
      </main>

      {/* BOTTOM NAVIGATION */}
      <nav className="buyer-bottom-nav">
        <div className="b-nav-item" onClick={() => navigate('/explore')}>
          <div className="icon-wrap">
            <TabSearchIcon />
          </div>
          <span>SEARCH</span>
        </div>
        <div className="b-nav-item">
          <div className="icon-wrap">
            <TabHeartIcon />
          </div>
          <span>SAVED</span>
        </div>
        <div className="b-nav-item" onClick={() => navigate('/messages/agreement')}>
          <div className="icon-wrap">
            <TabMessageIcon />
          </div>
          <span>MESSAGES</span>
        </div>
        <div className="b-nav-item active">
          <div className="icon-wrap">
            <TabProfileIcon />
          </div>
          <span>PROFILE</span>
        </div>
      </nav>
    </div>
  );
}

export default ContactOwner;
