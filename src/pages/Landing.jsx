import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-right, .fly-up');

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          target.style.animationPlayState = 'running';
          target.style.opacity = '1';
          observer.unobserve(target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px' 
    });

    animatedElements.forEach(el => {
      el.style.animationPlayState = 'paused';
      el.style.opacity = '0';
      observer.observe(el);
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="top-nav">
        <Link to="/" className="logo">Drive Nearby</Link>
        <button className="menu-btn" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </header>

      <main>
        <section className="hero fade-in">
          <div className="hero-content">
            <span className="eyebrow">THE ARCHITECTURE OF CHAUFFEUR</span>
            <h1 className="hero-title">Journey with <span className="italic-serif">Intent.</span></h1>
            <p className="hero-description">Experience a new standard of mobility. We've married a fleet and a service layer that treats every destination like a premiere arrival.</p>
            <div className="hero-buttons">
              <Link to="/signup" className="btn btn-primary">Book a Ride</Link>
              <Link to="/login" className="btn btn-secondary">Login</Link>
            </div>
          </div>
          <div className="hero-image-wrapper fly-up">
            <img src="/car_interior.png" alt="Luxury car interior" className="hero-image" id="car-image" />
          </div>
        </section>

        <section className="features">
          <div className="feature-card fade-in">
            <div className="icon-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="M9 12l2 2 4-4"></path>
              </svg>
            </div>
            <h3>Reliable Rides</h3>
            <p>Our drivers are meticulously vetted and our vehicles maintained to architectural standards.</p>
            <a href="#" className="learn-more">Learn about our safety protocol &rarr;</a>
          </div>

          <div className="accuracy-badge slide-in-right">
            <div className="badge-content">
              <span className="badge-number">99%</span>
              <span className="badge-text">ARRIVAL ACCURACY</span>
            </div>
          </div>

          <div className="feature-card fade-in delay-1">
            <div className="icon-wrap calendar-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2b3b5a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h3>Easy Booking</h3>
            <p>One-tap reservations for now or later.</p>
          </div>

          <div className="urban-precision fade-in delay-2">
             <img src="/hotel_entrance.png" alt="Urban precision hotel entrance" className="urban-img" id="urban-image" />
            <div className="urban-gradient"></div>
            <h4 className="urban-title">Urban Precision</h4>
          </div>

          <div className="stats-row fade-in delay-3">
            <div className="stat-item">
              <span className="stat-number">12k+</span>
              <span className="stat-label">PROFESSIONALS</span>
            </div>
            <div className="stat-item border-left border-right">
              <span className="stat-number">4.9/5</span>
              <span className="stat-label">USER RATING</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15m</span>
              <span className="stat-label">AVG. WAIT</span>
            </div>
          </div>
          
          <div className="pagination-dots">
            <div className="dot active"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="icon-car">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
                <circle cx="7" cy="17" r="2"></circle>
                <path d="M9 17h6"></path>
                <circle cx="17" cy="17" r="2"></circle>
              </svg>
            </div>
          </div>
        </section>

        <section className="voices">
          <h2 className="section-title">Voices of the<br />Journey</h2>
          <p className="section-desc">We don't just measure distance; we measure the quality of time spent in between.</p>
          
          <div className="voice-indicators">
            <div className="v-line active"></div>
            <div className="v-line"></div>
            <div className="v-line"></div>
          </div>

          <div className="testimonials">
            <div className="testimonial-card">
              <span className="quote-mark">"</span>
              <p className="quote-text">"The attention to detail is remarkable. It feels less like a ride-share and more like a private chauffeur service that understands my schedule."</p>
              <div className="author">
                <img src="/avatar_1.png" alt="Michael Rossi" className="avatar" id="avatar-1" />
                <div className="author-info">
                  <span className="author-name">Michael Rossi</span>
                  <span className="author-title">MANAGING DIRECTOR</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card delay-1">
              <p className="quote-text">"Clean, quiet, and consistently on time. Drive Nearby has completely removed the friction from my daily commute."</p>
              <div className="author">
                 <img src="/avatar_1.png" alt="Elena Rodriguez" className="avatar" id="avatar-2" style={{filter: 'hue-rotate(45deg)'}} />
                <div className="author-info">
                  <span className="author-name">Elena Rodriguez</span>
                  <span className="author-title">CHIEF OF STAFF</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="cta-card">
            <div className="bokeh-effect"></div>
            <div className="cta-content">
              <h2 className="cta-title">Ready for a<br />better way to<br />move?</h2>
              <p className="cta-desc">Join thousands of passengers who have upgraded their travel experience. Your first journey is waiting.</p>
              <div className="cta-buttons">
                <button className="btn btn-white">Download the App</button>
                <button className="btn btn-outline-white">Partner With Us</button>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-top">
            <Link to="/" className="logo">Drive Nearby</Link>
            <p className="footer-desc">Redefining urban mobility through architectural precision and premium service.</p>
          </div>
          
          <div className="footer-links">
            <div className="link-column">
              <span className="col-title">COMPANY</span>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Sustainability</a>
            </div>
            <div className="link-column">
              <span className="col-title">PRODUCT</span>
              <a href="#">Ride Types</a>
              <a href="#">Enterprise</a>
              <a href="#">Safety</a>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="col-title">SOCIAL</span>
            <div className="social-icons">
              <a href="#" className="social-icon">𝕏</a>
              <a href="#" className="social-icon">In</a>
              <a href="#" className="social-icon">Ig</a>
            </div>
          </div>
          <div style={{ height: '100px' }}></div>
        </footer>

        <nav className="bottom-nav">
          <Link to="/explore" className="nav-item active">
            <div className="nav-icon active-pill">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
              </svg>
            </div>
            <span>Explore</span>
          </Link>
          <Link to="/rent-map" className="nav-item">
            <div className="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
              </svg>
            </div>
            <span>Rides</span>
          </Link>
          <a href="#" className="nav-item">
            <div className="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path>
                <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path>
                <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path>
              </svg>
            </div>
            <span>Wallet</span>
          </a>
          <Link to="/signup" className="nav-item">
            <div className="nav-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <span>Profile</span>
          </Link>
        </nav>
      </main>
    </>
  );
}
