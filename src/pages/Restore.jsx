import React from 'react';
import { Link } from 'react-router-dom';
import '../restore.css';

export default function Restore() {
  return (
    <div className="restore-page">
      <div className="restore-container">
        {/* Header */}
        <header className="restore-header">
          <Link to="/signup" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </Link>
          <span className="brand-text">Drive Nearby</span>
        </header>

        <main className="restore-main fade-in">
          {/* Action Icon */}
          <div className="action-icon-wrap delay-1">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="11" width="14" height="10" rx="2" ry="2" fill="currentColor" stroke="none"></rect>
              <path d="M12 11V7a4 4 0 0 0-8 0" stroke="currentColor"></path>
              <path d="M20 12A8.5 8.5 0 0 0 5.5 6"></path>
              <polygon points="5 2 5 6 9 6" fill="currentColor"></polygon>
            </svg>
          </div>

          <h1 className="restore-title delay-1">Restore Access</h1>
          <p className="restore-subtitle delay-1">
            Enter the email address associated with your account and we'll send a secure link to reset your password.
          </p>

          <form className="restore-form delay-2" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label>EMAIL ADDRESS</label>
              <div className="input-with-icon">
                <input type="email" placeholder="name@example.com" />
                <span className="input-icon">@</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-reset">
              Send Reset Link
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>

          <div className="support-link delay-3">
            Still need help? <a href="#">Contact Support</a>
          </div>

          <div className="security-badge delay-3">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
            </svg>
          </div>
        </main>

        <footer className="restore-footer fade-in delay-3">
          <p>ENCRYPTED TRANSACTION &bull; DRIVE NEARBY AUTH V2.0</p>
        </footer>
      </div>
    </div>
  );
}
