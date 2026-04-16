import React from 'react';
import '../buyer-map.css';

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

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const FilterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="21" x2="4" y2="14"></line>
    <line x1="4" y1="10" x2="4" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12" y2="3"></line>
    <line x1="20" y1="21" x2="20" y2="16"></line>
    <line x1="20" y1="12" x2="20" y2="3"></line>
    <line x1="1" y1="14" x2="7" y2="14"></line>
    <line x1="9" y1="8" x2="15" y2="8"></line>
    <line x1="17" y1="16" x2="23" y2="16"></line>
  </svg>
);

const TargetIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const MinusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const FuelIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 22h12"></path>
    <path d="M5 22V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v18"></path>
    <path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"></path>
    <rect x="7" y="6" width="4" height="4"></rect>
  </svg>
);

const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const StarSmallIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

/* TAB BAR ICONS */
const TabSearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const TabHeartIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const TabMessageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const TabProfileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);


function BuyerMap() {
  const cars = [
    {
      id: 1,
      image: '/images/cars/exterior_mock.png',
      eyebrow: 'PREMIUM SPORT',
      title: 'Porsche 911 Turbo',
      price: '$120',
      fuel: 'Hybrid',
      seats: '2 Seats',
      rating: '4.9 (128)',
    },
    {
      id: 2,
      image: '/images/cars/porsche.png', // Replace with any fallback you have
      eyebrow: 'LUXURY SEDAN',
      title: 'BMW M5 Competition',
      price: '$145',
      fuel: 'Gasoline',
      seats: '4 Seats',
      rating: '4.8 (94)',
    },
    {
      id: 3,
      image: '/images/cars/tesla.png', // Replace passing image
      eyebrow: 'ELECTRIC',
      title: 'Tesla Model S Plaid',
      price: '$130',
      fuel: 'Electric',
      seats: '5 Seats',
      rating: '5.0 (201)',
    }
  ];

  return (
    <div className="buyer-map-page">
      
      {/* MAP BACKGROUND */}
      <div className="map-layer">
        {/* We use CSS patterns in the stylesheet to simulate a street map if no image is available */}
        <div className="map-overlay"></div>
      </div>

      {/* TOP HEADER */}
      <header className="map-header fade-in">
        <button className="icon-btn">
          <MenuIcon />
        </button>
        <span className="brand-title">The Editorial Motion</span>
        <UserAvatar />
      </header>

      {/* SEARCH AND FILTERS */}
      <div className="map-search-container fade-in delay-1">
        <div className="search-bar">
          <SearchIcon />
          <input type="text" placeholder="Where to?" className="search-input" />
          <div className="search-divider"></div>
          <button className="filter-btn" onClick={() => window.location.href = '/explore/filters'}>
            <FilterIcon />
          </button>
        </div>

        <div className="filter-pills">
          <div className="pill active">Luxury</div>
          <div className="pill">Electric</div>
          <div className="pill">SUV</div>
          <div className="pill">Convertible</div>
        </div>
      </div>

      {/* MAP MARKERS & CONTROLS */}
      <div className="map-interactive-area fade-in delay-2">
        {/* Example marker */}
        <div className="price-marker">
          $85/d
        </div>

        {/* Map Controls */}
        <div className="map-controls">
          <button className="control-btn target-btn">
            <TargetIcon />
          </button>
          <div className="zoom-controls">
            <button className="control-btn zoom-btn border-b"><PlusIcon /></button>
            <button className="control-btn zoom-btn"><MinusIcon /></button>
          </div>
        </div>
      </div>

      {/* BOTTOM CAROUSEL */}
      <div className="car-carousel fade-in delay-3">
        {cars.map((car) => (
          <div className="car-card cursor-pointer" key={car.id} onClick={() => window.location.href = `/explore/car/${car.id}`}>
            <div className="car-card-img-wrap">
              <button className="heart-btn" onClick={(e) => { e.stopPropagation(); console.log('Saved'); }}>
                <HeartIcon />
              </button>
              <img src={car.image} alt={car.title} className="car-card-img" onError={(e) => { e.target.src = '/car_interior.png'; }} />
            </div>
            <div className="car-card-content">
              <div className="card-top-row">
                <span className="car-eyebrow">{car.eyebrow}</span>
                <div className="car-price">
                  <span className="price-val">{car.price}</span> <span className="price-unit">/day</span>
                </div>
              </div>
              <h3 className="car-title">{car.title}</h3>
              
              <div className="car-meta">
                <div className="meta-item">
                  <FuelIcon /> {car.fuel}
                </div>
                <div className="meta-item">
                  <UsersIcon /> {car.seats}
                </div>
                <div className="meta-item rating">
                  <StarSmallIcon /> {car.rating}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM NAVIGATION */}
      <nav className="buyer-bottom-nav">
        <div className="b-nav-item active">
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
        <div className="b-nav-item">
          <div className="icon-wrap">
            <TabMessageIcon />
          </div>
          <span>MESSAGES</span>
        </div>
        <div className="b-nav-item">
          <div className="icon-wrap">
            <TabProfileIcon />
          </div>
          <span>PROFILE</span>
        </div>
      </nav>

    </div>
  );
}

export default BuyerMap;
