import React from 'react';
import '../set-availability.css';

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

const ChevronLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const CalendarIconBtn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const BlockIconBtn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
  </svg>
);

const PartyIconBtn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5.8 11.3 2 22l10.7-3.79"></path>
    <path d="M4 3h.01"></path>
    <path d="M22 8h.01"></path>
    <path d="M15 2h.01"></path>
    <path d="M22 20h.01"></path>
    <path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"></path>
    <path d="m22 13-.82-.33c-.86-.39-1.34-1.41-1.07-2.3L20 10"></path>
    <path d="m11 2 .33.82c.39.86 1.41 1.34 2.3 1.07L14 4"></path>
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.25 14.5L6.5 12.25l1.41-1.41 2.84 2.83 5.41-5.41 1.41 1.41z"></path>
  </svg>
);

/* TAB BAR ICONS */
const CarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
  </svg>
);

const CalendarActiveIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z"></path>
  </svg>
);

const EarningIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const SettingsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);


function SetAvailability() {
  return (
    <div className="set-avail-page">
      <header className="dashboard-header">
        <button className="icon-btn menu-btn">
          <MenuIcon />
        </button>
        <div className="dashboard-title">Host Dashboard</div>
        <UserAvatar />
      </header>

      <main className="avail-main fade-in">
        <div className="avail-header-area">
          <span className="step-count-text">STEP 3 OF 4</span>
          <h1 className="page-heading">Availability</h1>
          <p className="page-subtitle">
            Set your fleet's schedule. Select dates manually or use quick-actions to block your calendar.
          </p>
        </div>

        {/* Calendar Card */}
        <section className="calendar-card delay-1">
          <div className="calendar-nav">
            <h2 className="calendar-month">January 2024</h2>
            <div className="nav-arrows">
              <button className="arrow-btn"><ChevronLeftIcon /></button>
              <button className="arrow-btn"><ChevronRightIcon /></button>
            </div>
          </div>

          <div className="calendar-grid">
            <div className="day-header">MON</div>
            <div className="day-header">TUE</div>
            <div className="day-header">WED</div>
            <div className="day-header">THU</div>
            <div className="day-header">FRI</div>
            <div className="day-header weekend">SAT</div>
            <div className="day-header weekend">SUN</div>

            {/* Row 1 */}
            <div className="date-cell prev-month">25</div>
            <div className="date-cell prev-month">26</div>
            <div className="date-cell prev-month">27</div>
            <div className="date-cell prev-month">28</div>
            <div className="date-cell prev-month">29</div>
            <div className="date-cell prev-month">30</div>
            <div className="date-cell">1</div>

            {/* Row 2 */}
            <div className="date-cell">2</div>
            <div className="date-cell">3</div>
            <div className="date-cell blocked">4</div>
            <div className="date-cell blocked">5</div>
            <div className="date-cell blocked">6</div>
            <div className="date-cell">7</div>
            <div className="date-cell">8</div>

            {/* Row 3 */}
            <div className="date-cell">9</div>
            <div className="date-cell">10</div>
            <div className="date-cell">11</div>
            <div className="date-cell">12</div>
            <div className="date-cell selected">13</div>
            <div className="date-cell selected">14</div>
            <div className="date-cell selected">15</div>

            {/* Row 4 */}
            <div className="date-cell">16</div>
            <div className="date-cell">17</div>
            <div className="date-cell">18</div>
            <div className="date-cell">19</div>
            <div className="date-cell">20</div>
            <div className="date-cell">21</div>
            <div className="date-cell">22</div>

            {/* Row 5 */}
            <div className="date-cell">23</div>
            <div className="date-cell">24</div>
            <div className="date-cell holiday">25</div>
            <div className="date-cell holiday">26</div>
            <div className="date-cell">27</div>
            <div className="date-cell">28</div>
            <div className="date-cell">29</div>
          </div>

          <div className="calendar-legend">
            <div className="legend-item">
              <div className="legend-color available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="legend-color blocked"></div>
              <span>Booked/Blocked</span>
            </div>
            <div className="legend-item">
              <div className="legend-color selected"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="legend-color holiday"></div>
              <span>Holidays</span>
            </div>
          </div>
        </section>

        {/* Quick Block */}
        <section className="quick-block-card delay-2">
          <h3 className="section-title">Quick Block</h3>
          <div className="action-list">
            <div className="action-item">
              <span>All Weekends</span>
              <CalendarIconBtn />
            </div>
            <div className="action-item">
              <span>Next 7 Days</span>
              <BlockIconBtn />
            </div>
            <div className="action-item border-none">
              <span>All Holidays</span>
              <PartyIconBtn />
            </div>
          </div>
        </section>

        {/* Selection Actions */}
        <section className="selection-actions-card delay-3">
          <h3 className="section-title">Selection Actions</h3>
          <p className="selection-context">Jan 13 - Jan 15 selected (3 days)</p>
          
          <div className="action-buttons">
            <button className="btn-block">
              <LockIcon />
              <span>Block Dates</span>
            </button>
            <button className="btn-available">
              <CheckCircleIcon />
              <span>Set Available</span>
            </button>
            <button className="btn-clear">
              Clear Selection
            </button>
          </div>
        </section>

        <button className="btn-primary delay-4" onClick={() => window.location.href = '/add-listing/rules'} style={{marginTop: '16px'}}>
          <span>Continue to Rental Rules</span>
        </button>
      </main>

      {/* DASHBOARD TAB BAR */}
      <nav className="bottom-tab-bar">
        <div className="tab-item">
          <CarIcon />
          <span>FLEET</span>
        </div>
        <div className="tab-item active">
          <CalendarActiveIcon />
          <span>CALENDAR</span>
        </div>
        <div className="tab-item">
          <EarningIcon />
          <span>EARNINGS</span>
        </div>
        <div className="tab-item">
          <SettingsIcon />
          <span>SETTINGS</span>
        </div>
      </nav>
    </div>
  );
}

export default SetAvailability;
