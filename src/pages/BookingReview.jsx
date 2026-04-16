import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../booking-review.css';

/* ICONS */
const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const CalendarCheckIn = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const CalendarCheckOut = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
    {/* add a minimal arrow loop to indicate check out/refresh */}
    <path d="M14 16h-4M10 16l2-2M10 16l2 2"></path>
  </svg>
);

const LocationPinSmall = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="white" stroke="none">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="var(--brand-blue-dark)"></circle>
  </svg>
);

const RadioActive = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="var(--brand-blue-dark)" strokeWidth="2">
    <circle cx="12" cy="12" r="9"></circle>
    <circle cx="12" cy="12" r="4" fill="var(--brand-blue-dark)" stroke="none"></circle>
  </svg>
);

const RadioInactive = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="transparent" stroke="#cbd5e1" strokeWidth="2">
    <circle cx="12" cy="12" r="9"></circle>
  </svg>
);

const ChevronRight = () => (
   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);


function BookingReview() {
  const navigate = useNavigate();
  const [insurance, setInsurance] = useState('premier');

  return (
    <div className="booking-review-page fade-in">
      {/* Header */}
      <header className="br-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <div className="br-header-center">
          <span className="br-brand">The Editorial<br/>Motion</span>
          <span className="br-phase">BOOKING<br/>PHASE</span>
        </div>
        <div className="br-badge-round">04</div>
      </header>

      <main className="br-main scrollable">
        
        {/* Title Block */}
        <section className="br-intro">
          <span className="br-eyebrow">CONFIRM YOUR JOURNEY</span>
          <h1 className="br-maintitle">Booking Review</h1>
          <p className="br-desc">
            Please review the curated details of your upcoming motion experience.
          </p>
        </section>

        {/* Date Cards */}
        <section className="br-dates-section fade-in delay-1">
          <div className="date-card">
            <CalendarCheckIn />
            <div className="d-text">
              <span className="d-label">CHECK-IN</span>
              <span className="d-val">Oct 24, 2024</span>
            </div>
          </div>
          <div className="date-card">
            <CalendarCheckOut />
            <div className="d-text">
              <span className="d-label">CHECK-OUT</span>
              <span className="d-val">Oct 31, 2024</span>
            </div>
          </div>
        </section>

        {/* Lodge/Destination Card */}
        <section className="br-destination-section fade-in delay-1">
          <div className="dest-image-card">
            <img src="https://images.unsplash.com/photo-1542315570-5b651ed952b2?q=80&w=2664" alt="Dolomites Italy" className="dest-img" />
            <div className="dest-overlay">
               <div className="dest-loc-pill">
                 <LocationPinSmall />
                 <span>THE DOLOMITES, ITALY</span>
               </div>
               <h2 className="dest-name">Vanguard Summit<br/>Lodge</h2>
            </div>
          </div>
        </section>

        {/* Insurance Selection */}
        <section className="br-insurance-section fade-in delay-2">
          <h3 className="section-title-sm">Insurance Selection</h3>
          
          <div className={`insurance-card ${insurance === 'premier' ? 'active' : ''}`} onClick={() => setInsurance('premier')}>
            <div className="ins-header">
              <div className="ins-title-row">
                {insurance === 'premier' ? <RadioActive /> : <RadioInactive />}
                <span className="ins-name">Premier Protection</span>
              </div>
              <span className="ins-price">$142.00</span>
            </div>
            <p className="ins-desc">
              Full coverage including medical, delay cancellation, and premium gear protection.
            </p>
          </div>

          <div className={`insurance-card ${insurance === 'standard' ? 'active' : ''}`} onClick={() => setInsurance('standard')}>
            <div className="ins-header">
              <div className="ins-title-row">
                {insurance === 'standard' ? <RadioActive /> : <RadioInactive />}
                <span className="ins-name">Standard Essential</span>
              </div>
              <span className="ins-price">$65.00</span>
            </div>
             <p className="ins-desc">
              Basic trip cancellation and essential medical emergencies only.
            </p>
          </div>
        </section>

        {/* Summary of Investment */}
        <section className="br-summary-section fade-in delay-3">
          <div className="summary-card">
            <div className="summary-eyebrow">SUMMARY OF INVESTMENT</div>
            
            <div className="s-line-items">
              <div className="s-item">
                <span className="s-lbl">7 Nights Accommodation</span>
                <span className="s-val">$2,840.00</span>
              </div>
              <div className="s-item">
                <span className="s-lbl">Editorial Concierge Fee</span>
                <span className="s-val">$150.00</span>
              </div>
              <div className="s-item">
                <span className="s-lbl">Insurance Premium</span>
                <span className="s-val">$142.00</span>
              </div>
            </div>

            <div className="s-divider"></div>

            <div className="deposit-block">
              <div className="dep-text">
                <span className="dep-lbl">DEPOSIT REQUIRED</span>
                <span className="dep-sub">30% of total amount</span>
              </div>
              <span className="dep-val">$939.60</span>
            </div>

            <div className="total-highlight-block">
              <span className="th-lbl">Total<br/>Amount</span>
              <span className="th-val">$3,132.00</span>
            </div>

            <button className="btn-complete-booking" onClick={() => navigate('/checkout/payment')}>
              Complete Booking
            </button>
            <p className="disclaimer-text">
              By clicking "Complete Booking" you agree to our curated terms of service and the privacy philosophy of The Editorial Motion.
            </p>
          </div>
        </section>

        {/* Arrival Point Footer */}
        <section className="br-arrival-footer fade-in delay-3">
           <div className="arrival-card">
             <div className="arr-map-thumb">
               {/* Mock mapping using gradient */}
               <div className="map-grad-bg"></div>
             </div>
             <div className="arr-text">
               <span className="arr-lbl">ARRIVAL POINT</span>
               <span className="arr-name">Bolzano Airport (BZO)</span>
             </div>
             <ChevronRight />
           </div>
        </section>

        <div style={{height: '40px'}}></div>
      </main>
    </div>
  );
}

export default BookingReview;
