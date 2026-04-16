import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleNextStep = (e) => {
    e.preventDefault();
    if (name && email && password && phone) {
      // Strip all non-digit characters and prepend a single +
      let formattedPhone = '+' + phone.replace(/\D/g, '');

      navigate('/otp', { 
        state: { 
          name, 
          email, 
          phone: formattedPhone, 
          password, 
          role: role === 'customer' ? 'renter' : 'owner' 
        } 
      });
    } else {
      alert("Please fill in all required fields.");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        {/* Header */}
        <header className="signup-header">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Drive Nearby
          </Link>
        </header>

        <main className="signup-main">
          {/* Title Section */}
          <div className="title-section fade-in">
            <h1 className="signup-title">Begin your<br />journey.</h1>
            <p className="signup-subtitle">Join the community of modern explorers and commuters in your city.</p>
          </div>

          {/* Steps */}
          <div className="steps-container slide-in-right delay-1">
            <div className="step active">
              <div className="step-num">1</div>
              <div className="step-text">
                <span className="step-label">Step 01</span>
                <span className="step-desc">Personal Information</span>
              </div>
            </div>
            <div className="step">
              <div className="step-num inactive">2</div>
              <div className="step-text">
                <span className="step-label inactive">Step 02</span>
                <span className="step-desc inactive">Account Security</span>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="form-card fly-up delay-2">
            <h2 className="form-title">Create Account</h2>
            <p className="form-subtitle">Tell us who you are and how you'd like to use Drive Nearby.</p>

            {/* Role Selection */}
            <div className="role-selection">
              <div
                className={`role-card ${role === 'customer' ? 'active' : ''}`}
                onClick={() => setRole('customer')}
              >
                <div className="role-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"></path>
                  </svg>
                </div>
                <div className="role-title">Customer</div>
                <div className="role-desc">RENT OR BUY</div>
              </div>
              <div
                className={`role-card ${role === 'owner' ? 'active' : ''}`}
                onClick={() => setRole('owner')}
              >
                <div className="role-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"></path>
                  </svg>
                </div>
                <div className="role-title">Car Owner</div>
                <div className="role-desc">LIST YOUR FLEET</div>
              </div>
            </div>

            {/* Fields */}
            <form onSubmit={handleNextStep}>
              <div className="input-group">
                <label>FULL NAME</label>
                <input type="text" placeholder="Johnathan Doe" value={name} onChange={e => setName(e.target.value)} required />
              </div>

              <div className="input-group">
                <label>EMAIL ADDRESS</label>
                <input type="email" placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>

              <div className="input-group phone-group">
                <label>PHONE NUMBER (with country code)</label>
                <div className="phone-inputs">
                  <input type="tel" placeholder="+966 555 000 000" value={phone} onChange={e => setPhone(e.target.value)} required />
                </div>
              </div>
              
              <div className="input-group">
                <label>PASSWORD</label>
                <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>

              {/* Footer Actions */}
              <div className="form-actions">
                <Link to="/login" className="login-link">Already have an<br />account?</Link>
                <button type="submit" className="btn btn-primary btn-next" style={{border: 'none', cursor: 'pointer', fontFamily: 'inherit'}}>
                  <div className="btn-text">
                    <span>Next</span>
                    <span>Step</span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </form>
          </div>

          {/* Copyright */}
          <div className="signup-footer fade-in delay-3">
            <p>&copy; 2026 DRIVE NEARBY ECOSYSTEMS</p>
          </div>
        </main>
      </div>
    </div>
  );
}
