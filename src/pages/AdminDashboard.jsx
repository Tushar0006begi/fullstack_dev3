import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../admin-dashboard.css';

// SVG Icons
const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const PlusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const UsersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
  </svg>
);

const CarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H9.3a2 2 0 0 0-1.6.8L5 11l-5.16.86a1 1 0 0 0-.84.99V16h3"></path>
    <circle cx="6.5" cy="16.5" r="2.5"></circle>
    <circle cx="16.5" cy="16.5" r="2.5"></circle>
  </svg>
);

const ShieldAlertIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const WalletIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="5" width="20" height="14" rx="2"></rect>
    <line x1="2" y1="10" x2="22" y2="10"></line>
  </svg>
);

const AlertCircleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="8" x2="12" y2="12"></line>
    <line x1="12" y1="16" x2="12.01" y2="16"></line>
  </svg>
);

const ServerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
    <line x1="6" y1="6" x2="6.01" y2="6"></line>
    <line x1="6" y1="18" x2="6.01" y2="18"></line>
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const ChevronRightIcon = () => (
   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>
);

const DashboardGridIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const AnalyticsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"></line>
    <line x1="12" y1="20" x2="12" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="14"></line>
  </svg>
);

const BotFaceIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2"></rect>
    <circle cx="12" cy="5" r="2"></circle>
    <path d="M12 7v4"></path>
    <line x1="8" y1="16" x2="8" y2="16"></line>
    <line x1="16" y1="16" x2="16" y2="16"></line>
  </svg>
);

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard-page">
      {/* Header */}
      <header className="ad-header">
        <button className="icon-btn-transparent">
          <MenuIcon />
        </button>
        <span className="ad-brand-title">Fleet Control</span>
        <div className="ad-avatar-wrap">
          <img src="https://i.pravatar.cc/150?img=12" alt="Admin" />
        </div>
      </header>

      <main className="ad-main scrollable">
        <div className="ad-intro fade-in">
          <span className="ad-eyebrow">SYSTEMS OPERATIONAL</span>
          <h1 className="ad-maintitle">Welcome back,<br/>Commander.</h1>
          <p className="ad-desc">
            Your fleet is currently performing at 98.4% efficiency. Here's what needs your attention today.
          </p>
        </div>

        {/* Global Action Buttons */}
        <div className="ad-top-actions fade-in delay-1">
          <button className="ad-btn-primary">
            <PlusIcon /> New Listing
          </button>
          <button className="ad-btn-secondary">
            <DownloadIcon /> Export Data
          </button>
        </div>

        {/* Stat Cards */}
        <section className="ad-stats-grid fade-in delay-1">
          {/* Card 1: Users */}
          <div className="ad-stat-card theme-light">
            <div className="stat-top">
              <div className="stat-icon-wrap blue-bg"><UsersIcon /></div>
              <span className="stat-badge text-green">↑ +12%</span>
            </div>
            <span className="stat-label">Total Users</span>
            <div className="stat-value">24,512</div>
          </div>

          {/* Card 2: Active Listings */}
          <div className="ad-stat-card theme-light">
            <div className="stat-top">
              <div className="stat-icon-wrap blue-bg"><CarIcon /></div>
              <span className="stat-badge text-dark">Stable</span>
            </div>
            <span className="stat-label">Active Listings</span>
            <div className="stat-value">1,894</div>
          </div>

          {/* Card 3: Pending KYC */}
          <div className="ad-stat-card theme-warning">
            <div className="stat-top">
              <div className="stat-icon-wrap white-bg"><ShieldAlertIcon /></div>
              <div className="red-dot"></div>
            </div>
            <span className="stat-label text-orange">Pending KYC</span>
            <div className="stat-value text-orange">42</div>
          </div>

           {/* Card 4: Total Revenue */}
           <div className="ad-stat-card theme-dark">
            <div className="stat-top">
              <div className="stat-icon-wrap white-alpha-bg"><WalletIcon /></div>
              <span className="stat-badge alpha-bg text-white">LIVE</span>
            </div>
            <span className="stat-label text-white">Total Revenue</span>
            <div className="stat-value text-white">$142.8k</div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="ad-activity-section fade-in delay-2">
          <div className="sec-header">
            <h2 className="sec-title">Recent Activity</h2>
            <button className="sec-link">View All</button>
          </div>
          
          <div className="activity-list">
            <div className="activity-item">
              <img src="https://i.pravatar.cc/150?img=33" alt="Julianne Devis" className="act-avatar" />
              <div className="act-details">
                <p className="act-text"><strong>Julianne Devis</strong> listed a new <span className="text-blue">Tesla Model S</span></p>
                <span className="act-meta">2 minutes ago • San Francisco, CA</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="act-icon-wrap warn-bg">
                <AlertCircleIcon />
              </div>
              <div className="act-details">
                <p className="act-text"><strong>System Alert:</strong> Multiple failed login attempts on server <span className="pill-gray">US-WEST-2</span></p>
                <span className="act-meta">15 minutes ago • Security Protocol</span>
              </div>
            </div>

            <div className="activity-item pb-0 border-0">
              <img src="https://i.pravatar.cc/150?img=53" alt="Marcus King" className="act-avatar" />
              <div className="act-details">
                <p className="act-text"><strong>Marcus King</strong> completed KYC verification</p>
                <span className="act-meta">1 hour ago • Verified by Admin 04</span>
              </div>
            </div>
          </div>
        </section>

        {/* System Controls */}
        <section className="ad-controls-section fade-in delay-3">
          <h2 className="controls-title">System Controls</h2>
          <p className="controls-desc">Direct access to administrative overrides and maintenance tools.</p>

          <div className="control-btn-list">
            <button className="ctrl-btn">
              <div className="ctrl-left">
                <ServerIcon /> Node Health
              </div>
              <ChevronRightIcon />
            </button>
            <button className="ctrl-btn">
              <div className="ctrl-left">
                <ShieldIcon /> Permissions
              </div>
              <ChevronRightIcon />
            </button>
            <button className="ctrl-btn">
              <div className="ctrl-left">
                <SettingsIcon /> Automation
              </div>
              <ChevronRightIcon />
            </button>
          </div>

          <button className="ad-fab">
            <BotFaceIcon />
          </button>
        </section>

        <div className="bottom-nav-spacer"></div>
      </main>

      {/* Admin Bottom Nav */}
      <nav className="ad-bottom-nav">
        <div className="ad-nav-item active">
          <div className="blocky-active-bg">
            <DashboardGridIcon />
            <span>DASHBOARD</span>
          </div>
        </div>
        <div className="ad-nav-item">
          <CarIcon />
          <span>FLEET</span>
        </div>
        <div className="ad-nav-item">
          <AnalyticsIcon />
          <span>ANALYTICS</span>
        </div>
        <div className="ad-nav-item">
          <ProfileIcon />
          <span>PROFILE</span>
        </div>
      </nav>

    </div>
  );
}
