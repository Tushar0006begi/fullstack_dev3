import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../set-rules.css';

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const UserAvatar = () => (
  <div className="avatar-placeholder">
    <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
  </div>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

/* TAB BAR ICONS */
const CarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
  </svg>
);

const CalendarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const EarningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const SettingsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    <circle cx="12" cy="12" r="3" fill="#fff"></circle>
  </svg>
);


function SetRules() {
  const navigate = useNavigate();
  const [minAge, setMinAge] = useState('21');
  const [mileage, setMileage] = useState('200');
  const [deposit, setDeposit] = useState('500');

  return (
    <div className="set-rules-page">
      <header className="dashboard-header">
        <button className="icon-btn menu-btn">
          <MenuIcon />
        </button>
        <div className="dashboard-title">Host Dashboard</div>
        <UserAvatar />
      </header>

      <main className="rules-main fade-in">
        <div className="rules-header-area">
          <span className="step-count-text">STEP 4 OF 4</span>
          <h1 className="page-heading">Rental Rules</h1>
          <p className="page-subtitle">
            Establish the guidelines for your renters. These settings protect your asset and ensure a smooth experience.
          </p>
        </div>

        <section className="inputs-section">
          {/* Minimum Age */}
          <div className="rule-group delay-1">
            <span className="input-eyebrow">MINIMUM AGE</span>
            <div className="rule-input-box">
              <select 
                value={minAge} 
                onChange={(e) => setMinAge(e.target.value)}
                className="rule-select"
              >
                <option value="18">18+ Years Old</option>
                <option value="21">21+ Years Old</option>
                <option value="25">25+ Years Old</option>
                <option value="30">30+ Years Old</option>
              </select>
            </div>
            <p className="input-helper">Renters under 25 may require additional insurance verification.</p>
          </div>

          {/* Mileage Limit */}
          <div className="rule-group delay-2">
            <span className="input-eyebrow">DAILY MILEAGE LIMIT</span>
            <div className="rule-input-box">
              <input 
                type="number" 
                value={mileage} 
                onChange={(e) => setMileage(e.target.value)} 
                className="rule-number"
              />
              <span className="unit">mi / day</span>
            </div>
            <p className="input-helper">Charge $0.50 per additional mile driven over the limit.</p>
          </div>

          {/* Security Deposit */}
          <div className="rule-group delay-3">
            <span className="input-eyebrow">SECURITY DEPOSIT</span>
            <div className="rule-input-box highlight-border">
              <span className="currency">$</span>
              <input 
                type="number" 
                value={deposit} 
                onChange={(e) => setDeposit(e.target.value)} 
                className="rule-number"
              />
            </div>
            <p className="input-helper">Held on the renter's card 24h before trip start.</p>
          </div>
        </section>

        <button className="btn-continue btn-primary delay-4" onClick={() => navigate('/add-listing/success', { state: { listingType: 'rent' } })}>
          <span>Publish Listing</span>
          <ArrowRightIcon />
        </button>
      </main>

      {/* DASHBOARD TAB BAR */}
      <nav className="bottom-tab-bar">
        <div className="tab-item">
          <CarIcon />
          <span>FLEET</span>
        </div>
        <div className="tab-item">
          <CalendarIcon />
          <span>CALENDAR</span>
        </div>
        <div className="tab-item">
          <EarningIcon />
          <span>EARNINGS</span>
        </div>
        <div className="tab-item active">
          <SettingsIcon />
          <span>SETTINGS</span>
        </div>
      </nav>
    </div>
  );
}

export default SetRules;
