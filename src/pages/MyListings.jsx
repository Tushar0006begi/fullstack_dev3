import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../my-listings.css';

// Simple Icons
const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const MoreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1.5"></circle>
    <circle cx="12" cy="5" r="1.5"></circle>
    <circle cx="12" cy="19" r="1.5"></circle>
  </svg>
);

const ExploreIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
  </svg>
);

const CarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="10" width="18" height="8" rx="2"></rect>
    <path d="M5 10l1.5-4.5h11L19 10"></path>
    <circle cx="7" cy="18" r="2"></circle>
    <circle cx="17" cy="18" r="2"></circle>
  </svg>
);

const WalletIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
  </svg>
);

const ProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const GearIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
  </svg>
);

const GaugeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 14l4-4M3.34 16a10 10 0 1 1 17.32 0"/>
  </svg>
);

const ZapIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

const LayoutIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>
  </svg>
);

const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);


function MyListings() {
  const navigate = useNavigate();

  const cars = [
    {
      id: 1,
      image: '/images/cars/porsche.png',
      name: 'Porsche 911 Carrera',
      price: '$450',
      status: 'LIVE',
      features: [
        { icon: <GearIcon />, text: 'Automatic' },
        { icon: <GaugeIcon />, text: '500 HP' }
      ]
    },
    {
      id: 2,
      image: '/images/cars/tesla.png',
      name: 'Tesla Model S Plaid',
      price: '$320',
      status: 'DRAFT',
      features: [
        { icon: <ZapIcon />, text: 'Electric' },
        { icon: <ClockIcon />, text: '1.9s 0-60' }
      ]
    },
    {
      id: 3,
      image: '/images/cars/bmw.png',
      name: 'BMW M4 Comp.',
      price: '$280',
      status: 'LIVE',
      features: [
        { icon: <LayoutIcon />, text: 'Twin Turbo' },
        { icon: <UsersIcon />, text: '4 Seats' }
      ]
    }
  ];

  const goToAddListing = () => {
    navigate('/add-listing');
  };

  return (
    <div className="portfolio-page">
      {/* Top Header */}
      <header className="portfolio-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <h1 className="header-title">My Listings</h1>
        <button className="icon-btn" onClick={goToAddListing}>
          <PlusIcon />
        </button>
      </header>

      {/* Main Content */}
      <main className="portfolio-content">
        <div className="title-area fade-in">
          <h2 className="main-title">Portfolio.</h2>
          <p className="main-desc">
            Manage your premium fleet and monitor performance across your active rental and sale inventory.
          </p>
        </div>

        <div className="cars-list">
          {cars.map((car, index) => (
            <div key={car.id} className={`car-card fade-in delay-${index + 1}`}>
              <div className="car-image-wrapper">
                <img src={car.image} alt={car.name} className="car-img" />
                <span className={`status-badge ${car.status.toLowerCase()}`}>{car.status}</span>
              </div>
              <div className="car-details">
                <div className="car-header-row">
                  <h3 className="car-name">{car.name}</h3>
                  <div className="car-price">
                    <span className="price-amount">{car.price}</span>
                    <span className="price-unit">/day</span>
                  </div>
                </div>
                <div className="car-features">
                  {car.features.map((feat, i) => (
                    <div key={i} className="feature">
                      {feat.icon}
                      <span>{feat.text}</span>
                    </div>
                  ))}
                </div>
                <div className="car-actions">
                  {car.status === 'DRAFT' ? (
                    <button className="action-btn btn-publish">Publish</button>
                  ) : (
                    <button className="action-btn btn-edit">Edit</button>
                  )}
                  <button className="more-btn"><MoreIcon /></button>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Vehicle Card */}
          <div className="add-vehicle-card fade-in delay-3" onClick={goToAddListing}>
            <div className="plus-circle">
              <PlusIcon />
            </div>
            <h4 className="add-vehicle-title">Add New Vehicle</h4>
            <p className="add-vehicle-desc">Expand your rental reach</p>
          </div>
        </div>
      </main>

      {/* Spacer for bottom nav */}
      <div className="bottom-nav-spacer"></div>

      {/* Bottom Navigation */}
      <nav className="portfolio-bottom-nav">
        <div className="nav-item cursor-pointer" onClick={() => navigate('/explore')}>
          <ExploreIcon />
          <span>EXPLORE</span>
        </div>
        <div className="nav-item active">
          <CarIcon />
          <span>MY CARS</span>
        </div>
        <div className="nav-item">
          <WalletIcon />
          <span>WALLET</span>
        </div>
        <div className="nav-item relative">
          <ProfileIcon />
          <span>PROFILE</span>
        </div>
        
        {/* Floating Action Button */}
        <button className="fab-btn fly-up delay-2" onClick={goToAddListing}>
          <PlusIcon />
        </button>
      </nav>
    </div>
  );
}

export default MyListings;
