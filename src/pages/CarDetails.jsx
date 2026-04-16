import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../car-details.css';

const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function CarDetails() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    mileage: '',
    fuelType: '',
    transmission: '',
    condition: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContinue = () => {
    // In the real app, we validate and save to context/state, then proceed to step 3.
    console.log('Vehicle details:', formData);
    navigate('/add-listing/photos');
  };

  return (
    <div className="car-details-page">
      <header className="details-header">
        <button className="icon-btn" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <span className="header-title">Vehicle Specifications</span>
        <div className="icon-btn-placeholder"></div>
      </header>

      <main className="details-main fade-in">
        <div className="title-section">
          <h2>Tell us about your vehicle</h2>
          <p>Please provide accurate details. This information helps match your car with the right audience.</p>
        </div>

        <form className="details-form delay-1 fade-in">
          <div className="form-row">
            <div className="input-group">
              <label>MAKE</label>
              <input 
                type="text" 
                name="make" 
                placeholder="e.g. Porsche" 
                value={formData.make} 
                onChange={handleChange} 
              />
            </div>
            <div className="input-group">
              <label>MODEL</label>
              <input 
                type="text" 
                name="model" 
                placeholder="e.g. 911 Carrera" 
                value={formData.model} 
                onChange={handleChange} 
              />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label>YEAR</label>
              <input 
                type="number" 
                name="year" 
                placeholder="2023" 
                value={formData.year} 
                onChange={handleChange} 
              />
            </div>
            <div className="input-group">
              <label>MILEAGE (MILES)</label>
              <input 
                type="number" 
                name="mileage" 
                placeholder="10,000" 
                value={formData.mileage} 
                onChange={handleChange} 
              />
            </div>
          </div>

          <div className="input-group">
            <label>FUEL TYPE</label>
            <div className="select-wrapper">
              <select name="fuelType" value={formData.fuelType} onChange={handleChange}>
                <option value="" disabled>Select fuel type</option>
                <option value="gas">Gasoline</option>
                <option value="diesel">Diesel</option>
                <option value="electric">Electric (EV)</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label>TRANSMISSION</label>
            <div className="select-wrapper">
              <select name="transmission" value={formData.transmission} onChange={handleChange}>
                <option value="" disabled>Select transmission</option>
                <option value="automatic">Automatic</option>
                <option value="manual">Manual</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <label>CONDITION</label>
            <div className="select-wrapper">
              <select name="condition" value={formData.condition} onChange={handleChange}>
                <option value="" disabled>Select overall condition</option>
                <option value="excellent">Excellent (Like new)</option>
                <option value="good">Good (Minor wear)</option>
                <option value="fair">Fair (Noticeable wear)</option>
              </select>
            </div>
          </div>
        </form>
      </main>

      <div className="details-footer fade-in delay-2">
        <button className="btn-continue" onClick={handleContinue}>
          <span>Continue</span>
          <ArrowRightIcon />
        </button>
        <div className="step-indicator">
          Step 2 of 4: Vehicle Specifications
        </div>
      </div>
    </div>
  );
}
