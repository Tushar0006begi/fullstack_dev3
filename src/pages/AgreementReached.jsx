import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../agreement-reached.css';

/* ICONS */
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const HandshakeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v4h2v-2.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v10.11l-5.38 5.38c-.39.39-1.02.39-1.41 0l-3.21-3.21v-3.28l5-5v.5z"></path>
    <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5v-4h-2v2.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5v-10.11l5.38-5.38c.39-.39 1.02-.39 1.41 0l3.21 3.21v3.28l-5 5v-.5z"></path>
  </svg>
);

const ChatBubbleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const MapPinSolid = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="none">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="var(--brand-blue-dark)"></circle>
  </svg>
);

const NavigationArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="white" stroke="none">
    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

/* TAB BAR ICONS */
const TabSearchIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);
const TabHeartIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>);
const TabMessageFillIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>);
const TabProfileIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);


function AgreementReached() {
  const navigate = useNavigate();

  return (
    <div className="agreement-reached-page fade-in">
      {/* Header */}
      <header className="ar-header">
        <button className="icon-btn">
          <MenuIcon />
        </button>
        <span className="ar-brand-title">The Editorial Motion</span>
        <div className="ar-avatar">
          <img src="/avatar_buyer.png" alt="You" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=12'; }} />
        </div>
      </header>

      <main className="ar-main">
        {/* Intro */}
        <section className="ar-intro-section fade-in">
          <div className="status-pill">TRANSACTION STATUS</div>
          <h1 className="ar-title">Agreement<br/>Reached.</h1>
          <p className="ar-desc">
            The terms have been successfully accepted by both parties. Your journey is now in motion.
          </p>
        </section>

        {/* Progress Card */}
        <section className="ar-progress-section fade-in delay-1">
          <div className="progress-card">
            <div className="progress-header-row">
              <span className="progress-eyebrow">IN PROGRESS</span>
              <span className="progress-step-text">Step 3 of 4</span>
            </div>
            
            <div className="progress-bar-container">
              <div className="progress-segment filled"></div>
              <div className="progress-segment filled"></div>
              <div className="progress-segment filled"></div>
              <div className="progress-segment empty"></div>
            </div>

            <div className="progress-details">
              <div className="progress-icon-box">
                <HandshakeIcon />
              </div>
              <div className="progress-text-col">
                <h3 className="progress-h3">Meet owner to finalize</h3>
                <p className="progress-p">Physical inspection and key handover is the final step before completion.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Owner Card */}
        <section className="ar-owner-section fade-in delay-2">
          <div className="owner-action-card">
            <div className="owner-info-row">
              <div className="owner-avatar-square">
                <img src="/avatar_1.png" alt="Marcus Sterling" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=11'; }} />
              </div>
              <div className="owner-name-col">
                <span className="owner-label-small">OWNER</span>
                <span className="owner-name-bold">Marcus Sterling</span>
              </div>
            </div>
            <button className="btn-msg-owner">
              <ChatBubbleIcon /> Message Marcus
            </button>
          </div>
        </section>

        {/* Meeting Point Card */}
        <section className="ar-meeting-section fade-in delay-3">
          <div className="meeting-card">
            <div className="meeting-icon-wrap">
              <MapPinSolid />
            </div>
            <h3 className="meeting-h3">Meeting Point</h3>
            <p className="meeting-address">Grand Central Terminal,<br/>West Concourse, Platform 42</p>
            <div className="meeting-time">
              <span className="time-large">14:00</span>
              <span className="time-sub">TODAY</span>
            </div>
          </div>
        </section>

        {/* Navigation Map Block */}
        <section className="ar-nav-map-section fade-in delay-4">
          <div className="ar-nav-map">
            <div className="nav-map-bg"></div>
            <button className="btn-open-nav">
              <div className="nav-icon-circle">
                <NavigationArrowIcon />
              </div>
              <span className="nav-btn-text">Open in Navigation</span>
              <ChevronRightIcon />
            </button>
          </div>
        </section>

        {/* Bottom Actions */}
        <section className="ar-bottom-actions-section fade-in delay-4">
          <button className="btn-confirm-arrival" onClick={() => alert('Arrival Confirmed! Journey begins.')}>
            Confirm Arrival
          </button>
          <button className="btn-reschedule">
             Reschedule Meeting
          </button>
        </section>

        <div style={{height: '100px'}}></div>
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

export default AgreementReached;
