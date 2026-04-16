import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../request-sent.css';

/* ICONS */
const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const CheckCircleLarge = () => (
   <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
  </svg>
);

const ClockIconSmall = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const ArrowRightSmall = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

function RequestSent() {
  const navigate = useNavigate();

  return (
    <div className="req-sent-page fade-in">
      {/* Header */}
      <header className="req-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <ArrowLeftIcon />
        </button>
        <span className="req-header-title">D-06: Request Sent</span>
        <div className="avatar-small">
          <img src="/avatar_buyer.png" alt="You" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=12'; }} />
        </div>
      </header>

      <main className="req-main scrollable-hidden">
        
        {/* Status Head */}
        <section className="req-status-section">
          <div className="icon-badge-box">
             <CheckCircleLarge />
          </div>
          <h1 className="req-status-title">Your request is on<br/>the way.</h1>
          <div className="status-pill">
             <ClockIconSmall />
             <span>PENDING CONFIRMATION</span>
          </div>
        </section>

        {/* Car Details Card */}
        <section className="req-card-section fade-in delay-1">
          <div className="car-res-card">
            <div className="cr-image-area">
              <img src="/images/cars/bmw_yellow.png" alt="BMW i4 M50" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=2670'; }} />
              <div className="badge-electric">ELECTRIC</div>
            </div>
            
            <div className="cr-info-area">
               <div className="cr-title-row">
                 <h2 className="cr-name">BMW i4 M50</h2>
                 <div className="cr-rating"><StarIcon /> 4.9</div>
               </div>
               <p className="cr-host">Hosted by Marcus Sterling</p>
               
               <div className="cr-dates-box">
                 <div className="cr-date-col">
                   <span className="cr-d-lbl">PICK UP</span>
                   <span className="cr-d-val">Oct 24,<br/>10:00 AM</span>
                 </div>
                 <div className="cr-arrow"><ArrowRightSmall /></div>
                 <div className="cr-date-col align-right">
                   <span className="cr-d-lbl">DROP OFF</span>
                   <span className="cr-d-val">Oct 27,<br/>04:00 PM</span>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* Awaiting Host Alert Box */}
        <section className="req-host-section fade-in delay-2">
          <div className="awaiting-card">
            <h3 className="aw-title">Awaiting Marcus</h3>
            <p className="aw-desc">
              The owner usually responds within <span className="fw-700">2 hours</span>. They have 24 hours to confirm or decline your request.
            </p>
            
            <div className="aw-footer-row">
              <div className="av-stack">
                <img src="/avatar_owner.png" alt="Host" className="av-img" onError={(e) => { e.target.src = 'https://i.pravatar.cc/150?img=32'; }} />
                <div className="av-more">+12</div>
              </div>
              <span className="aw-social-proof">12 OTHERS BOOKED THIS WEEK</span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <section className="req-actions-section fade-in delay-3">
           <button className="btn-message-host">
             Message Marcus
           </button>
           <button className="btn-cancel-req" onClick={() => navigate('/rent-map')}>
             Cancel Request
           </button>
        </section>

      </main>
    </div>
  );
}

export default RequestSent;
