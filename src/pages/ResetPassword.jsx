import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../reset-password.css';

export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="reset-page">
      <div className="reset-container">
        {/* Header */}
        <header className="reset-header">
          <Link to="/otp" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </Link>
          <span className="brand-text">Drive Nearby</span>
        </header>

        <main className="reset-main fade-in">
          <div className="eyebrow-accent delay-1">ACCOUNT RECOVERY</div>
          <h1 className="reset-title delay-1">Reset Password</h1>
          <p className="reset-subtitle delay-1">
            Choose a secure password to protect your account and trips.
          </p>

          <form className="reset-form delay-2" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label>NEW PASSWORD</label>
              <div className="input-with-icon">
                <input 
                  type={showPassword ? "text" : "password"} 
                  defaultValue="strongpassword" 
                />
                <button 
                  type="button" 
                  className="input-icon-clickable"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                      <line x1="1" y1="1" x2="23" y2="23"></line>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Strength Meter */}
            <div className="strength-meter">
              <div className="strength-header">
                <span className="strength-label">STRENGTH: STRONG</span>
                <div className="strength-bars">
                  <div className="s-bar filled"></div>
                  <div className="s-bar filled"></div>
                  <div className="s-bar filled"></div>
                  <div className="s-bar filled"></div>
                </div>
              </div>
              <p className="strength-text">Excellent! This password is hard to guess and very secure.</p>
            </div>

            <div className="input-group">
              <label>CONFIRM PASSWORD</label>
              <div className="input-with-icon">
                <input type="password" defaultValue="strongpassword" />
                <span className="input-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path>
                  </svg>
                </span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-save">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5"></path>
                <path d="M7 12V7a5 5 0 0 1 10 0v5"></path>
                <path d="M12 15v2"></path>
                <path d="M12 2v2"></path>
                <path d="M12 7v2"></path>
                <path d="M22 12a10 10 0 1 0-14.88 8.8"></path>
                <path d="M22 12h-2"></path>
                <path d="M2 12h2"></path>
              </svg>
              Reset Password
            </button>
          </form>
        </main>

        <footer className="reset-footer fade-in delay-3">
          <div className="encrypted-badge">
            <div className="encrypted-line"></div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <path d="M9 12l2 2 4-4"></path>
            </svg>
            <span>END-TO-END ENCRYPTED</span>
            <div className="encrypted-line"></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
