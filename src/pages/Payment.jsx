import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../payment.css';

/* ICONS */
const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const CardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"></path>
  </svg>
);

const RadioInactive = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="2">
    <circle cx="12" cy="12" r="9"></circle>
  </svg>
);

const UpiIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
     <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9h2v9h-2zM12 5c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"></path>
  </svg>
);

const QrIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M3 3h8v8H3z" fill="none" stroke="currentColor" strokeWidth="2"></path>
    <path d="M13 3h8v8h-8z" fill="none" stroke="currentColor" strokeWidth="2"></path>
    <path d="M3 13h8v8H3z" fill="none" stroke="currentColor" strokeWidth="2"></path>
    <path d="M14 14h2v2h-2z" fill="currentColor"></path>
    <path d="M18 14h2v2h-2z" fill="currentColor"></path>
    <path d="M16 16h2v2h-2z" fill="currentColor"></path>
    <path d="M14 18h2v2h-2z" fill="currentColor"></path>
    <path d="M18 18h2v2h-2z" fill="currentColor"></path>
  </svg>
);

const QrScanSmall = () => (
   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
     <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
     <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
     <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
     <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
     <circle cx="12" cy="12" r="3" fill="white"></circle>
   </svg>
);

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" fill="#1e293b"></rect>
    <line x1="12" y1="18" x2="12.01" y2="18" stroke="white"></line>
  </svg>
);

const BankIcon = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18"></path>
    <path d="M3 10h18"></path>
    <path d="M5 6l7-3 7 3"></path>
    <path d="M4 10v11"></path>
    <path d="M20 10v11"></path>
    <path d="M8 14v3"></path>
    <path d="M12 14v3"></path>
    <path d="M16 14v3"></path>
  </svg>
);

const WalletCashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M2 10h20"></path>
    <circle cx="12" cy="14" r="2"></circle>
  </svg>
);

const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M19 11h-1V7a7 7 0 0 0-14 0v4H3v11h16V11zm-9 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3-6H9V7c0-1.66 1.34-3 3-3s3 1.34 3 3v4z"></path>
  </svg>
);

const ShieldCheckSmall = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <path d="M9 12l2 2 4-4"></path>
  </svg>
);

/* TAB ICONS */
const TabExploreIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>);
const TabTripsIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="3"></circle><line x1="12" y1="2" x2="12" y2="9"></line><line x1="12" y1="15" x2="12" y2="22"></line><line x1="2" y1="12" x2="9" y2="12"></line><line x1="15" y1="12" x2="22" y2="12"></line></svg>);
const TabWalletFillIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
  </svg>
);
const TabProfileIcon = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>);


function Payment() {
  const navigate = useNavigate();

  return (
    <div className="payment-page fade-in">
      {/* Header */}
      <header className="pay-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <span className="pay-brand">The Editorial Motion</span>
        <div className="avatar-small">
          <img src="/avatar_buyer.png" alt="You" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=12'; }} />
        </div>
      </header>

      <main className="pay-scrollable scrollable">
        
        {/* Intro */}
        <section className="pay-intro">
          <span className="pay-eyebrow">CHECKOUT JOURNEY</span>
          <h1 className="pay-maintitle">D-05: Payment</h1>
          
          <div className="pay-meta-row">
            <div className="meta-col">
              <span className="meta-lbl">MERCHANT</span>
              <span className="meta-val">Luxury Motion<br/>Rentals</span>
            </div>
            <div className="meta-col border-left">
              <span className="meta-lbl">REFERENCE</span>
              <span className="meta-val">#EM-88291-支付</span>
            </div>
          </div>
        </section>

        {/* Amount Card */}
        <section className="pay-amount-section fade-in">
          <div className="amount-card">
            <div className="amt-left">
              <span className="amt-lbl">Amount to Pay</span>
              <span className="amt-val">₹12,450.00</span>
            </div>
            <div className="amt-right">
              <div className="pill-small dark">PARTIAL</div>
              <div className="pill-small dark">DEPOSIT</div>
            </div>
          </div>
        </section>

        {/* Methods */}
        <section className="pay-methods-section fade-in delay-1">
          <h2 className="methods-heading">Choose Payment Method</h2>

          <div className="method-group">
            <div className="group-header">
              <CardIcon />
              <span className="group-title">SAVED CARDS</span>
            </div>
            <div className="saved-card-item">
              <RadioInactive />
              <div className="card-info">
                <span className="c-name">HDFC Bank &bull;&bull;&bull;&bull; 4291</span>
                <span className="c-exp">Expires 12/26</span>
              </div>
              <div className="card-cc-icon">💳</div>
            </div>
          </div>

          <div className="method-group">
             <div className="group-header flex-between">
              <div className="gh-left">
                <UpiIcon />
                <span className="group-title">UPI / APPS</span>
              </div>
              <div className="tiny-upi-badge">UPI</div>
            </div>
            
            <div className="upi-grid">
              <div className="upi-box">
                <div className="upi-icon-wrap">
                  <span className="gpay-logo">GPay</span>
                </div>
                <span>GPay</span>
              </div>
              <div className="upi-box">
                 <div className="upi-icon-wrap">
                   <PhoneIcon />
                 </div>
                 <span>PhonePe</span>
              </div>
              <div className="upi-box outline">
                <div className="upi-icon-wrap fill-blue">
                   <QrScanSmall />
                </div>
                <span style={{color: 'var(--brand-blue-dark)', fontWeight: '800'}}>New VPA</span>
              </div>
            </div>
          </div>

          <div className="method-list-items">
            <div className="list-item">
              <BankIcon />
              <span className="li-text">Net Banking</span>
              <ChevronRight />
            </div>
            <div className="list-item">
              <WalletCashIcon />
              <span className="li-text">EMI / Pay Later</span>
              <ChevronRight />
            </div>
          </div>
        </section>

        {/* Summary Card */}
        <section className="pay-summary-section fade-in delay-2">
           <div className="booking-summary-card">
              <div className="booking-img-header">
                <img src="/images/cars/taycan.png" alt="Taycan" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2787'; }} />
                <div className="img-dark-overlay">
                  <h3 className="b-car-name">Porsche Taycan 4S</h3>
                  <p className="b-car-sub">Pick up: Mar 24, 10:00 AM</p>
                </div>
              </div>
              
              <div className="booking-breakdown-body">
                 <div className="b-row">
                   <span className="b-label">Total Rental (4 Days)</span>
                   <span className="b-val-bold">₹48,000.00</span>
                 </div>
                 <div className="b-row mt-large highlight">
                   <span className="b-label-dark">Payable Now</span>
                   <span className="b-val-massive">₹12,450.00</span>
                 </div>
                 <p className="b-disclaimer">
                   *Includes ₹10,000 security deposit (refundable) + ₹2,450 booking token. Remaining balance to be paid on delivery.
                 </p>
              </div>
           </div>
        </section>

        {/* Action Bottom */}
        <section className="pay-action-section fade-in delay-3">
          <button className="btn-pay-securely" onClick={() => navigate('/checkout/success')}>
            <LockIcon /> Confirm & Pay Securely
          </button>
          <div className="pci-sec">
             <ShieldCheckSmall />
             <span>PCI-DSS COMPLIANT GATEWAY</span>
          </div>
        </section>

        <div style={{height: '80px'}}></div>
      </main>

      {/* BOTTOM NAVIGATION */}
      <nav className="rental-bottom-nav fixed-bottom">
        <div className="r-nav-item" onClick={() => navigate('/rent-map')}>
          <div className="fill-icon-wrap" style={{background:'transparent'}} >
            <TabExploreIcon />
          </div>
          <span>EXPLORE</span>
        </div>
        <div className="r-nav-item" onClick={() => navigate('/rent-map/booking-review')}>
          <div className="fill-icon-wrap" style={{background:'transparent'}}>
             <TabTripsIcon />
          </div>
          <span>TRIPS</span>
        </div>
        <div className="r-nav-item active">
          <div className="fill-icon-wrap">
             <TabWalletFillIcon />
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

export default Payment;
