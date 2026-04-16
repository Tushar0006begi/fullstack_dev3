import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../set-rates.css';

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

const TrendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="17 6 23 6 23 12"></polyline>
  </svg>
);

const CompareIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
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
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0">
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    <circle cx="12" cy="12" r="3" fill="#fff"></circle>
  </svg>
);


function SetRates() {
  const navigate = useNavigate();
  const [dailyRate, setDailyRate] = useState('85');
  const [weeklyRate, setWeeklyRate] = useState('505');
  const [monthlyRate, setMonthlyRate] = useState('1850');

  const grossEarnings = 2550.00;
  const platformFee = 382.50;
  const insurance = 27.50;
  const netTakeHome = grossEarnings - platformFee - insurance;

  return (
    <div className="set-rates-page">
      <header className="dashboard-header">
        <button className="icon-btn menu-btn">
          <MenuIcon />
        </button>
        <div className="dashboard-title">Host Dashboard</div>
        <UserAvatar />
      </header>

      <div className="progress-container">
        <div className="progress-bars">
          <div className="bar active"></div>
          <div className="bar active"></div>
          <div className="bar"></div>
        </div>
        <span className="step-text">Step 2 of 3</span>
      </div>

      <main className="rates-main fade-in">
        <h1 className="page-heading">Set your rates.</h1>
        <p className="page-subtitle">Optimize your earnings with tiered pricing based on trip duration.</p>

        <section className="inputs-section">
          {/* DAILY RATE */}
          <div className="rate-group delay-1">
            <span className="input-eyebrow">DAILY RATE</span>
            <div className="rate-input-box">
              <span className="currency">$</span>
              <input 
                type="number" 
                value={dailyRate} 
                onChange={(e) => setDailyRate(e.target.value)} 
              />
              <span className="duration">/ day</span>
            </div>
            <p className="input-helper">Standard rate for 24-hour rentals.</p>
          </div>

          {/* WEEKLY RATE */}
          <div className="rate-group delay-2">
            <div className="eyebrow-row">
              <span className="input-eyebrow">WEEKLY RATE</span>
              <span className="saving-badge">SUGGESTING 15% SAVINGS</span>
            </div>
            <div className="rate-input-box highlight-border">
              <span className="currency">$</span>
              <input 
                className="highlighted"
                type="number" 
                value={weeklyRate} 
                onChange={(e) => setWeeklyRate(e.target.value)} 
              />
              <span className="duration">/ week</span>
            </div>
            <p className="input-helper">Recommended: $505 (was $595).</p>
          </div>

          {/* MONTHLY RATE */}
          <div className="rate-group delay-3">
            <span className="input-eyebrow">MONTHLY RATE</span>
            <div className="rate-input-box">
              <span className="currency">$</span>
              <input 
                type="number" 
                value={monthlyRate} 
                onChange={(e) => setMonthlyRate(e.target.value)} 
              />
              <span className="duration">/ month</span>
            </div>
            <p className="input-helper">Best for long-term fleet utilization.</p>
          </div>
        </section>

        {/* REVENUE BREAKDOWN */}
        <section className="revenue-breakdown delay-4">
          <h2 className="revenue-title">Revenue Breakdown</h2>
          
          <div className="estimated-row">
            <div>
              <div className="revenue-eyebrow">ESTIMATED MONTHLY</div>
              <div className="revenue-huge">${netTakeHome.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
            </div>
            <div className="trend-square">
              <TrendIcon />
            </div>
          </div>

          <div className="breakdown-list">
            <div className="breakdown-item">
              <span>Gross Earnings</span>
              <span className="val-positive">${grossEarnings.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="breakdown-item">
              <span>Platform Fee (15%)</span>
              <span className="val-negative">-${platformFee.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="breakdown-item">
              <span>Insurance Coverage</span>
              <span className="val-negative">-${insurance.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
          </div>

          <div className="divider"></div>

          <div className="take-home-row">
            <span className="take-home-label">Net Take-Home</span>
            <span className="take-home-val">${netTakeHome.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>

          <div className="market-compare-box">
            <CompareIcon />
            <p>
              Hosts in your area with similar vehicles earn an average of <strong>$1,850</strong> per month.
            </p>
          </div>
        </section>

        <button className="btn-continue btn-primary delay-5" onClick={() => navigate('/add-listing/availability')}>
          <span>Continue to Availability</span>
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

export default SetRates;
