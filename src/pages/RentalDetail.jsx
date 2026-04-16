import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../rental-detail.css';

/* ICONS */
const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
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

const HeartSolidIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const LightningBoltIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
  </svg>
);

const SpeedometerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20"></path>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

const SofaIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M20 9V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2"></path>
    <path d="M4 16c0-4.4 3.6-8 8-8s8 3.6 8 8"></path>
    <path d="M2 16h20v2H2z"></path>
  </svg>
);

const GasPumpIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 22v-8"></path>
    <path d="M7 22v-8"></path>
    <path d="M11 22v-8"></path>
    <path d="M14 14V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10h12z"></path>
    <path d="M14 9h7v5"></path>
    <path d="M21 14v6a2 2 0 0 1-2 2h-5"></path>
  </svg>
);

const CalendarPrev = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
);
const CalendarNext = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
);

const ShieldCheckSolid = () => (
   <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

/* TAB BAR ICONS */
const TabExploreIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>);
const TabTripsFillIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <circle cx="12" cy="12" r="10"></circle>
  </svg>
);
const TabWalletIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>);
const TabProfileIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);


function RentalDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="rent-detail-page scrollable-y">
      {/* Header */}
      <header className="rd-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <span className="rd-brand">The Editorial Motion</span>
        <div className="rd-header-actions">
           <button className="icon-btn"><ShareIcon /></button>
           <button className="icon-btn"><HeartSolidIcon /></button>
        </div>
      </header>

      {/* Photo Gallery Masonry */}
      <section className="rd-gallery fade-in">
        <div className="img-main">
          <img src="/images/cars/taycan.png" alt="Taycan Exterior" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2787'; }} />
        </div>
        <div className="img-stack">
          <div className="img-secondary">
             <img src="/images/cars/taycan_int.jpg" alt="Taycan Interior" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1606016159991-d2847ac7098e?q=80&w=2670'; }} />
          </div>
          <div className="img-secondary more-overlay-box">
             <img src="/images/cars/taycan_wheel.jpg" alt="Taycan Wheel" className="blur-img" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1503376713204-58a4369e46a7?q=80&w=2602'; }} />
             <div className="more-overlay-text">+12 Photos</div>
          </div>
        </div>
      </section>

      {/* Title & Description */}
      <section className="rd-info fade-in delay-1">
        <div className="rd-pill">PREMIUM FLEET</div>
        <h1 className="rd-title">Porsche<br/>Taycan 4S</h1>
        <p className="rd-desc">
          Experience the peak of electric performance. The Taycan 4S combines soul-stirring acceleration with the refinement of a grand tourer.
        </p>
      </section>

      {/* Specs Grid */}
      <section className="rd-specs fade-in delay-2">
        <div className="spec-card">
          <LightningBoltIcon />
          <span className="spec-label">RANGE</span>
          <span className="spec-val">280 mi</span>
        </div>
        <div className="spec-card">
          <SpeedometerIcon />
          <span className="spec-label">0-60 MPH</span>
          <span className="spec-val">3.8s</span>
        </div>
        <div className="spec-card">
          <SofaIcon />
          <span className="spec-label">SEATS</span>
          <span className="spec-val">4 Adults</span>
        </div>
        <div className="spec-card">
          <GasPumpIcon />
          <span className="spec-label">CHARGE</span>
          <span className="spec-val">80% in 22m</span>
        </div>
      </section>

      {/* Availability Calendar */}
      <section className="rd-calendar-section fade-in delay-2">
        <div className="rd-cal-card">
          <div className="rd-cal-header">
            <h2 className="rd-sec-title">Select Dates</h2>
            <div className="cal-nav">
              <button><CalendarPrev /></button>
              <button><CalendarNext /></button>
            </div>
          </div>

          <div className="cal-grid compact">
            <div className="day-h">SUN</div><div className="day-h">MON</div><div className="day-h">TUE</div><div className="day-h">WED</div><div className="day-h">THU</div><div className="day-h">FRI</div><div className="day-h">SAT</div>
            
            <div className="dy dis">28</div><div className="dy dis">29</div><div className="dy dis">30</div>
            <div className="dy">1</div><div className="dy">2</div><div className="dy">3</div><div className="dy">4</div>
            <div className="dy">5</div><div className="dy">6</div>
            <div className="dy sel">7</div><div className="dy sel">8</div><div className="dy sel">9</div><div className="dy sel">10</div>
            <div className="dy">11</div><div className="dy">12</div><div className="dy">13</div><div className="dy">14</div><div className="dy">15</div><div className="dy">16</div><div className="dy">17</div><div className="dy">18</div>
          </div>
        </div>
      </section>

      {/* Pricing Breakdown */}
      <section className="rd-pricing-section fade-in delay-3">
        <div className="pricing-card">
          <h3 className="pricing-h3">Pricing Breakdown</h3>
          
          <div className="price-massive">
            <span className="price-num">$180</span>
            <span className="price-den">/ day</span>
          </div>

          <div className="line-items">
            <div className="l-item">
              <span className="l-label">Daily Rate ($180 &times; 3 days)</span>
              <span className="l-val">$540.00</span>
            </div>
            <div className="l-item">
              <span className="l-label">Insurance Premium</span>
              <span className="l-val">$45.00</span>
            </div>
            <div className="l-item">
              <span className="l-label">Service Fee</span>
              <span className="l-val">$12.50</span>
            </div>
          </div>

          <div className="total-row">
            <span className="t-label">Total Cost</span>
            <span className="t-val">$597.50</span>
          </div>

          <button className="btn-confirm-book" onClick={() => navigate('/rent-map/booking-review')}>
            Confirm Booking
          </button>

          <div className="trust-badge-row">
            <ShieldCheckSolid />
            <p>Your booking is protected by our Platinum concierge insurance.</p>
          </div>
        </div>
      </section>

      <div style={{height: '100px'}}></div>

      {/* BOTTOM NAVIGATION */}
      <nav className="rental-bottom-nav fixed-n">
        <div className="r-nav-item" onClick={() => navigate('/rent-map')}>
          <div className="fill-icon-wrap" style={{background:'transparent'}} >
            <TabExploreIcon />
          </div>
          <span>EXPLORE</span>
        </div>
        <div className="r-nav-item active">
          <div className="fill-icon-wrap">
             <TabTripsFillIcon />
          </div>
          <span>TRIPS</span>
        </div>
        <div className="r-nav-item">
          <div className="fill-icon-wrap" style={{background:'transparent'}} >
             <TabWalletIcon />
          </div>
          <span>WALLET</span>
        </div>
        <div className="r-nav-item">
           <div className="fill-icon-wrap" style={{background:'transparent'}} >
            <TabProfileIcon />
          </div>
          <span>PROFILE</span>
        </div>
      </nav>
    </div>
  );
}

export default RentalDetail;
