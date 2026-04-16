import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../login.css';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to login');
      }
      
      // Store session info (simplistic for prototyping)
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Navigate by role
      if (data.user.role === 'admin') {
        navigate('/admin');
      } else if (data.user.role === 'owner') {
        navigate('/my-listings');
      } else {
        navigate('/dashboard'); // Renter
      }
      
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container fade-in">
        <header className="login-header">
          <Link to="/" className="back-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </Link>
          <span className="brand-text">Drive Nearby</span>
        </header>

        <main className="login-main">
          <div className="login-card delay-1">
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">Continue your journey with us.</p>

            <form className="login-form" onSubmit={handleLogin}>
              {error && <div className="error-message" style={{color: 'red', marginBottom: '16px', fontSize: '14px'}}>{error}</div>}
              <div className="input-group">
                <label>EMAIL OR PHONE</label>
                <input 
                  type="text" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>

              <div className="input-group">
                <div className="password-header">
                  <label>PASSWORD</label>
                  <Link to="/restore" className="forgot-link">Forgot Password?</Link>
                </div>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>

              <button type="submit" className="btn-login" disabled={isLoading}>
                {isLoading ? 'Logging inside...' : 'Login'}
              </button>

              <div className="divider">
                <span>OR</span>
              </div>

              <button type="button" className="btn-google">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.13v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.13C1.43 8.55 1 10.22 1 12s.43 3.45 1.13 4.93l3.71-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.13 7.07l3.71 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <div className="login-footer-link">
                Don't have an account? <Link to="/signup" className="create-acc-link">Create Account</Link>
              </div>
            </form>
          </div>
        </main>

        <footer className="login-footer">
          <p>&copy; 2024 DRIVE NEARBY GLOBAL. ALL RIGHTS RESERVED.</p>
        </footer>
      </div>
    </div>
  );
}
