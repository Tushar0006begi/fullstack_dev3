import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../rent-search-filters.css';

/* ICONS */
const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const LocationPinSolid = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="white"></circle>
  </svg>
);

const CalPrevIcon = () => (
   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6"></polyline>
  </svg>
);

const CalNextIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="none">
    <circle cx="12" cy="12" r="12"></circle>
    <path d="M9 12l2 2 4-4" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
  </svg>
);

/* Car Type Icons */
const ElectricIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
     <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
     {/* Plus indicating electric battery typically */}
     <path d="M12 4v4m-2-2h4" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round"></path>
  </svg>
);
const SedanIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#64748b" stroke="none">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a2 2 0 00-1.6-.8H9.3a2 2 0 00-1.6.8L5 11l-5.16.86a1 1 0 00-.84.99V16h3m14 0a2 2 0 11-4 0 2 2 0 014 0zM7 16a2 2 0 11-4 0 2 2 0 014 0z"></path>
  </svg>
);
const SuvIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#64748b" stroke="none">
    <path d="M4 14l3-8h10l3 8H4z"></path>
    <path d="M4 14v4a2 2 0 002 2h12a2 2 0 002-2v-4"></path>
    <circle cx="7" cy="18" r="2" fill="white"></circle>
    <circle cx="17" cy="18" r="2" fill="white"></circle>
  </svg>
);
const LuxuryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="12" r="3"></circle>
    <circle cx="18" cy="12" r="3"></circle>
    <path d="M9 12h6"></path>
    <path d="M6 9a5 5 0 0112 0"></path>
  </svg>
);

function RentSearchFilters() {
  const navigate = useNavigate();
  // We'll hardcode calendar UI just like the mockup for demonstration
  return (
    <div className="rent-filters-page">
      {/* Header */}
      <header className="rent-filters-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <CloseIcon />
        </button>
        <span className="rent-filters-title">D-02: Search Filters</span>
        <button className="btn-reset">Reset all</button>
      </header>

      <main className="rent-filters-scroll">
        
        {/* Step 1: Destination */}
        <section className="filter-step">
          <span className="step-eyebrow">STEP 01</span>
          <h2 className="step-heading">Destination</h2>
          <div className="input-wrap icon-left">
            <div className="input-icon">
              <LocationPinSolid />
            </div>
            <input type="text" className="destination-input" defaultValue="Reykjavík, Iceland" readOnly />
          </div>
        </section>

        {/* Step 2: Timeline */}
        <section className="filter-step">
          <div className="step-header-row">
            <span className="step-eyebrow">STEP 02</span>
            <span className="timeline-badge">7 DAYS</span>
          </div>
          <h2 className="step-heading">Timeline</h2>
          
          <div className="calendar-widget">
            <div className="calendar-header">
              <span className="month-year">October 2024</span>
              <div className="cal-nav">
                <button><CalPrevIcon /></button>
                <button><CalNextIcon /></button>
              </div>
            </div>
            
            <div className="calendar-grid">
              <div className="day-name">MO</div><div className="day-name">TU</div><div className="day-name">WE</div>
              <div className="day-name">TH</div><div className="day-name">FR</div><div className="day-name">SA</div><div className="day-name">SU</div>
              
              <div className="day disabled">29</div><div className="day disabled">30</div>
              <div className="day">1</div><div className="day">2</div><div className="day">3</div><div className="day">4</div><div className="day">5</div>
              <div className="day">6</div><div className="day">7</div><div className="day">8</div><div className="day">9</div><div className="day">10</div>
              
              <div className="day selected-start">11</div><div className="day in-range">12</div><div className="day in-range">13</div>
              <div className="day in-range">14</div><div className="day in-range">15</div><div className="day in-range">16</div><div className="day in-range">17</div>
              
              <div className="day selected-end">18</div><div className="day">19</div>
            </div>
          </div>
        </section>

        {/* Step 3: Car Type */}
        <section className="filter-step">
          <span className="step-eyebrow">STEP 03</span>
          <h2 className="step-heading">Car Type</h2>
          
          <div className="car-type-grid">
            <div className="car-type-card active">
              <div className="card-top-row">
                <ElectricIcon />
                <CheckCircleIcon />
              </div>
              <div className="card-text">
                <h3 className="type-name">Electric</h3>
                <p className="type-desc">Sustainably Crafted</p>
              </div>
            </div>
            
            <div className="car-type-card">
              <div className="card-top-row">
                <SedanIcon />
              </div>
               <div className="card-text">
                <h3 className="type-name">Sedan</h3>
                <p className="type-desc">Executive Comfort</p>
              </div>
            </div>
            
            <div className="car-type-card">
               <div className="card-top-row">
                <SuvIcon />
              </div>
               <div className="card-text">
                <h3 className="type-name">SUV 4x4</h3>
                <p className="type-desc">Rugged Terrain</p>
              </div>
            </div>
            
            <div className="car-type-card">
              <div className="card-top-row">
                <LuxuryIcon />
              </div>
               <div className="card-text">
                <h3 className="type-name">Luxury</h3>
                <p className="type-desc">Premium Motion</p>
              </div>
            </div>
          </div>
        </section>

        {/* Step 4: Price Range */}
        <section className="filter-step">
          <span className="step-eyebrow">STEP 04</span>
          <div className="step-header-row margin-bot">
             <h2 className="step-heading margin-0">Price Range</h2>
             <span className="price-range-val">$120 — $450 <span className="price-unit">/ day</span></span>
          </div>
          
          {/* Mock Histogram Slider */}
          <div className="histogram-slider-container">
            <div className="histogram-bars rent-bars">
              <div className="h-bar empty" style={{height: '10%'}}></div>
              <div className="h-bar empty" style={{height: '25%'}}></div>
              <div className="h-bar filled" style={{height: '35%'}}></div>
              <div className="h-bar filled" style={{height: '50%'}}></div>
              <div className="h-bar filled" style={{height: '80%'}}></div>
              <div className="h-bar filled" style={{height: '100%'}}></div>
              <div className="h-bar filled" style={{height: '60%'}}></div>
              <div className="h-bar empty" style={{height: '40%'}}></div>
              <div className="h-bar empty" style={{height: '15%'}}></div>
              <div className="h-bar empty" style={{height: '10%'}}></div>
            </div>
            <div className="range-track-system">
              <div className="track-base"></div>
              <div className="track-fill" style={{left: '20%', width: '50%'}}></div>
              <div className="knob knob-left" style={{left: '20%'}}></div>
              <div className="knob knob-right" style={{left: '70%'}}></div>
            </div>
          </div>
        </section>
        
        <div style={{height: '80px'}}></div>
      </main>

      {/* Fixed Bottom Footer */}
      <footer className="rent-filters-footer">
        <div className="estimated-total-block">
          <span className="est-label">ESTIMATED TOTAL</span>
          <span className="est-amount">$840.00</span>
        </div>
        <button className="btn-show-results" onClick={() => navigate('/rent-map')}>
          SHOW 124 RESULTS
        </button>
      </footer>
    </div>
  );
}

export default RentSearchFilters;
