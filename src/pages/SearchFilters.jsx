import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../search-filters.css';

/* SVG ICONS */
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const CarFrontIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
  </svg>
);

const SuvIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="12" width="18" height="6" rx="2"></rect>
    <path d="M4 12V8a2 2 0 0 1 2-2h10l3 4v2"></path>
    <circle cx="7" cy="18" r="2"></circle>
    <circle cx="17" cy="18" r="2"></circle>
  </svg>
);

const ElectricCarIcon = () => (
   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
    <path d="M12 4v4l-2 2h4l-2 2v4" stroke="currentColor" strokeWidth="1.5"></path>
  </svg>
);

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

const SnowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="2" x2="12" y2="22"></line>
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
    <line x1="22" y1="12" x2="2" y2="12"></line>
    <line x1="19.07" y1="4.93" x2="4.93" y2="19.07"></line>
  </svg>
);

const TouchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 10V6a4 4 0 0 1 8 0v8"></path>
    <path d="M16 14v1a4 4 0 0 1-4 4h-2a6 6 0 0 1-6-6V9"></path>
    <circle cx="12" cy="6" r="1" fill="currentColor"></circle>
  </svg>
);

const MusicIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l12-2v13"></path>
    <circle cx="6" cy="18" r="3"></circle>
    <circle cx="18" cy="16" r="3"></circle>
  </svg>
);


function SearchFilters() {
  const navigate = useNavigate();
  
  const [radius, setRadius] = useState(50);
  const [activeBrand, setActiveBrand] = useState('TESLA');
  const [fuelType, setFuelType] = useState('ELECTRIC');
  const [activeFeatures, setActiveFeatures] = useState(['Touchscreen']);

  const brands = [
    { name: 'TESLA', icon: <CarFrontIcon /> },
    { name: 'BMW', icon: <SuvIcon /> },
    { name: 'AUDI', icon: <ElectricCarIcon /> },
    { name: 'PORSCHE', icon: <CarFrontIcon /> },
    { name: 'LEXUS', icon: <SuvIcon /> },
  ];

  const toggleFeature = (feature) => {
    if (activeFeatures.includes(feature)) {
      setActiveFeatures(activeFeatures.filter(f => f !== feature));
    } else {
      setActiveFeatures([...activeFeatures, feature]);
    }
  };

  return (
    <div className="filters-page fade-in">
      {/* Header */}
      <header className="filters-header">
        <button className="icon-btn" onClick={() => navigate('/explore')}>
          <CloseIcon />
        </button>
        <h1 className="filters-title">Refine Search</h1>
        <button className="reset-btn" onClick={() => {
          setRadius(50); setActiveBrand(''); setFuelType(''); setActiveFeatures([]);
        }}>
          Reset All
        </button>
      </header>

      <main className="filters-main">
        {/* Radius */}
        <section className="filter-section">
          <div className="section-header-row">
            <h2>Search Radius</h2>
            <span className="value-highlight">{radius} miles</span>
          </div>
          <input 
            type="range" 
            className="radius-slider" 
            min="0" max="100" 
            value={radius} 
            onChange={(e) => setRadius(parseInt(e.target.value))}
            style={{ '--val': `${radius}%` }}
          />
          <div className="slider-labels">
            <span>0 MILES</span>
            <span>100 MILES</span>
          </div>
        </section>

        {/* Popular Brands */}
        <section className="filter-section">
          <h2>Popular Brands</h2>
          <div className="brands-grid">
            {brands.map(brand => (
              <div 
                key={brand.name}
                className={`brand-card ${activeBrand === brand.name ? 'active' : ''}`}
                onClick={() => setActiveBrand(brand.name)}
              >
                <div className="brand-icon">{brand.icon}</div>
                <span className="brand-name">{brand.name}</span>
              </div>
            ))}
            <div className="brand-card">
              <div className="brand-icon"><PlusIcon /></div>
              <span className="brand-name">MORE</span>
            </div>
          </div>
        </section>

        {/* Price Range */}
        <section className="filter-section">
          <h2>Price Range</h2>
          <div className="price-inputs">
            <div className="price-box">
              <span className="price-label">MIN PRICE</span>
              <div className="price-input-wrapper">
                <span className="currency">$</span>
                <input type="text" defaultValue="35,000" />
              </div>
            </div>
            <div className="price-box">
              <span className="price-label">MAX PRICE</span>
              <div className="price-input-wrapper">
                <span className="currency">$</span>
                <input type="text" defaultValue="95,000" />
              </div>
            </div>
          </div>
        </section>

        {/* Fuel Type */}
        <section className="filter-section">
          <h2>Fuel Type</h2>
          <div className="fuel-pills">
            {['ELECTRIC', 'HYBRID', 'PETROL'].map(type => (
              <button 
                key={type}
                className={`fuel-pill ${fuelType === type ? 'active' : ''}`}
                onClick={() => setFuelType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </section>

        {/* Year */}
        <section className="filter-section">
          <h2>Year</h2>
          <div className="year-dropdown">
            <span>2021 - 2024</span>
            <ChevronDownIcon />
          </div>
        </section>

        {/* Must-Have Features */}
        <section className="filter-section">
          <h2>Must-Have Features</h2>
          <div className="features-container">
            <button 
              className={`feature-btn ${activeFeatures.includes('Climate') ? 'active' : ''}`}
              onClick={() => toggleFeature('Climate')}
            >
              <SnowIcon /> Climate Control
            </button>
            <button 
              className={`feature-btn ${activeFeatures.includes('Touchscreen') ? 'active' : ''}`}
              onClick={() => toggleFeature('Touchscreen')}
            >
              <TouchIcon /> Touchscreen
            </button>
            <button 
              className={`feature-btn ${activeFeatures.includes('Sound') ? 'active' : ''}`}
              onClick={() => toggleFeature('Sound')}
            >
              <MusicIcon /> Premium Sound
            </button>
          </div>
        </section>

        {/* Spacer for button */}
        <div style={{ height: '100px' }}></div>
      </main>

      {/* Sticky Bottom Actions */}
      <div className="filters-bottom-action">
        <button className="btn-show-results" onClick={() => navigate('/explore')}>
          Show 1,420 Listings
        </button>
      </div>
    </div>
  );
}

export default SearchFilters;
