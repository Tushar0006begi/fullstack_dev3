import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../my-bookings.css';

// Icons
const TabExploreFillIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="white"></polygon>
  </svg>
);

const TabTripsIcon = () => (
   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="3"></circle>
    <line x1="12" y1="2" x2="12" y2="9"></line>
    <line x1="12" y1="15" x2="12" y2="22"></line>
    <line x1="2" y1="12" x2="9" y2="12"></line>
    <line x1="15" y1="12" x2="22" y2="12"></line>
  </svg>
);

const TabWalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
  </svg>
);

const TabProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const MessageIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

function MyBookings() {
  const navigate = useNavigate();

  const confirmedBooking = {
    id: 1,
    carName: "2024 Taycan 4S",
    image: "/images/cars/taycan.png",
    status: "CONFIRMED",
    dates: "Oct 24 - Oct 31, 2024",
    location: "Vanguard Summit Lodge, Dolomites",
    owner: {
      name: "Julian Vance",
      avatar: "https://i.pravatar.cc/150?img=60",
      phone: "+1 (555) 123-4567",
      responseTime: "Usually responds in 1 hr"
    }
  };

  return (
    <div className="my-bookings-page">
      {/* Header */}
      <header className="mb-header fade-in">
        <h1 className="mb-title">My Bookings</h1>
      </header>

      <main className="mb-content scrollable">
        <div className="mb-intro fade-in">
          <p className="mb-desc">Your curated upcoming and previous motion experiences.</p>
        </div>

        {/* Confirmed Booking Card */}
        <section className="booking-card fade-in delay-1">
          <div className="bk-image-wrap">
            <span className="bk-status-badge confirmed">{confirmedBooking.status}</span>
            <img src={confirmedBooking.image} alt={confirmedBooking.carName} className="bk-img" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?q=80&w=2787&auto=format&fit=crop'; }} />
          </div>

          <div className="bk-details">
            <h2 className="bk-car-name">{confirmedBooking.carName}</h2>
            
            <div className="bk-info-grid">
              <div className="bk-info-item">
                <CalendarIcon />
                <span>{confirmedBooking.dates}</span>
              </div>
              <div className="bk-info-item">
                <MapPinIcon />
                <span>{confirmedBooking.location}</span>
              </div>
            </div>

            <div className="bk-divider"></div>

            <div className="bk-owner-section">
              <span className="owner-eyebrow">YOUR CONCIERGE / OWNER</span>
              <div className="owner-card">
                <img src={confirmedBooking.owner.avatar} alt="Owner" className="owner-avatar" />
                <div className="owner-info">
                  <span className="owner-name">{confirmedBooking.owner.name}</span>
                  <span className="owner-meta">{confirmedBooking.owner.responseTime}</span>
                </div>
              </div>
              <div className="owner-actions">
                <button className="oa-btn secondary">
                  <MessageIcon /> Message
                </button>
                <button className="oa-btn primary">
                  <PhoneIcon /> Call
                </button>
              </div>
            </div>

            <div className="bk-booking-actions">
              <button className="bk-action-link">View Receipt</button>
              <button className="bk-action-link">Cancel Policy</button>
            </div>
          </div>
        </section>

      </main>

      <div className="bottom-nav-spacer"></div>

      {/* BOTTOM NAVIGATION */}
      <nav className="mb-bottom-nav fade-in delay-2">
        <div className="r-nav-item" onClick={() => navigate('/rent-map')}>
          <div className="outline-icon-wrap">
            <TabExploreFillIcon />
          </div>
          <span>EXPLORE</span>
        </div>
        <div className="r-nav-item active">
          <TabTripsIcon />
          <span>TRIPS</span>
        </div>
        <div className="r-nav-item">
          <TabWalletIcon />
          <span>WALLET</span>
        </div>
        <div className="r-nav-item">
          <TabProfileIcon />
          <span>PROFILE</span>
        </div>
      </nav>
    </div>
  );
}

export default MyBookings;
