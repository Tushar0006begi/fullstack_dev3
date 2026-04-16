import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../terms-agreement.css';

/* ICONS */
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const CalendarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const MapPinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const LocationDotIcon = () => (
   <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <circle cx="12" cy="12" r="6"></circle>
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
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

// We need a filled version for the active state of MESSAGES
const TabMessageFillIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);


function TermsAgreement() {
  const navigate = useNavigate();

  return (
    <div className="terms-page fade-in">
      {/* Header */}
      <header className="terms-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <CloseIcon />
        </button>
        <span className="terms-brand">The Editorial Motion</span>
        <div className="avatar-small">
          <img src="/avatar_buyer.png" alt="You" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=12'; }} />
        </div>
      </header>

      <main className="terms-main scrollable">
        {/* Title Block */}
        <section className="terms-intro">
          <span className="eyebrow">FINALIZATION STAGE</span>
          <h1 className="page-title">Terms of Agreement</h1>
          <p className="page-desc">
            Review the negotiated details for your upcoming journey. Both parties must confirm to finalize the contract.
          </p>
        </section>

        {/* Chat Preview Block */}
        <section className="chat-preview-block fade-in delay-1">
          {/* Incoming Msg */}
          <div className="msg-row incoming">
            <div className="msg-avatar">
              <img src="/avatar_1.png" alt="John D." onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=11'; }} />
            </div>
            <div className="msg-bubble incoming-bubble">
              <div className="msg-meta">John D. &bull; 10:42 AM</div>
              <div className="msg-text">
                The terms look perfect. I've adjusted the final price to $450 as we discussed during the call. Does the central station meeting point still work for you?
              </div>
            </div>
          </div>

          {/* Outgoing Msg */}
          <div className="msg-row outgoing">
            <div className="msg-bubble outgoing-bubble">
              <div className="msg-meta">You &bull; 10:45 AM</div>
              <div className="msg-text">
                Yes, $450 is agreed. Central Station North Entrance at 9:00 AM works perfectly for the start of the motion project.
              </div>
            </div>
            <div className="msg-avatar">
              <img src="/avatar_buyer.png" alt="You" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=12'; }} />
            </div>
          </div>
        </section>

        {/* Map Block */}
        <section className="map-embed-section fade-in delay-2">
          <div className="map-frame">
            <div className="map-bg"></div>
            <div className="map-pill">
              <LocationDotIcon />
              <span>NORTH ENTRANCE, CENTRAL STATION</span>
            </div>
          </div>
        </section>

        {/* Summary Card */}
        <section className="summary-card-section fade-in delay-3">
          <div className="summary-card">
            <h2 className="summary-title">Summary of Terms</h2>
            
            <div className="investment-block">
              <span className="inv-label">TOTAL INVESTMENT</span>
              <div className="inv-amount">$450.00</div>
            </div>

            <div className="term-items">
              <div className="term-item">
                <div className="term-icon-wrap">
                  <CalendarIcon />
                </div>
                <div className="term-text">
                  <div className="term-label">SCHEDULED DATE</div>
                  <div className="term-val-primary">October 24, 2024</div>
                  <div className="term-val-secondary">9:00 AM — 5:00 PM</div>
                </div>
              </div>

              <div className="term-item">
                <div className="term-icon-wrap">
                  <MapPinIcon />
                </div>
                <div className="term-text">
                  <div className="term-label">MOTION ROUTE</div>
                  <div className="term-val-primary">Central to West District</div>
                  <div className="term-val-secondary">Premium Concierge Path</div>
                </div>
              </div>
            </div>

            <div className="confirmation-status">
              <div className="status-dot"></div>
              <span>John D. has already confirmed.</span>
            </div>

            <button className="btn-confirm-agree" onClick={() => navigate('/messages/agreement-reached')}>
              Confirm Agreement
            </button>
            <button className="btn-suggest-changes">
              Suggest Changes
            </button>
          </div>
        </section>

        <div style={{ height: '40px' }}></div>
      </main>

      {/* BOTTOM NAVIGATION */}
      <nav className="buyer-bottom-nav fixed-bottom">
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
        <div className="b-nav-item active">
          <div className="icon-wrap">
            <TabMessageFillIcon />
          </div>
          <span>MESSAGES</span>
        </div>
        <div className="b-nav-item" onClick={() => navigate('/explore/contact')}>
          <div className="icon-wrap">
            <TabProfileIcon />
          </div>
          <span>PROFILE</span>
        </div>
      </nav>
    </div>
  );
}

export default TermsAgreement;
