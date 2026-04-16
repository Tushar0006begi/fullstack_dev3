import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../add-listing.css';

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-blue-dark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const UserAvatar = () => (
  <div className="avatar-placeholder">
    <img src="https://i.pravatar.cc/150?img=11" alt="User Avatar" />
  </div>
);

const KeyIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--brand-blue-dark)" stroke="none">
    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
  </svg>
);

const TagIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="#64748b" stroke="none">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path>
  </svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

function AddListing() {
  const navigate = useNavigate();
  const [listingType, setListingType] = useState('rent');

  const handleContinue = () => {
    if (listingType === 'rent') {
      navigate('/add-listing/rates', { state: { listingType } });
    } else {
      navigate('/add-listing/details', { state: { listingType } });
    }
  };

  return (
    <div className="add-listing-page">
      <header className="listing-header">
        <button className="icon-btn close-btn" onClick={() => navigate('/my-listings')}>
          <CloseIcon />
        </button>
        <div className="step-count">STEP 1 OF 3</div>
        <UserAvatar />
      </header>

      <main className="listing-main fade-in">
        <div className="listing-title-area">
          <span className="eyebrow-text">PATHWAY SELECTION</span>
          <h1 className="main-heading">
            <span className="text-dark">How would you</span><br />
            <span className="text-blue">like to host?</span>
          </h1>
        </div>

        <div className="options-container">
          {/* For Rent Option */}
          <div 
            className={`host-card ${listingType === 'rent' ? 'active-rent' : ''} delay-1`}
            onClick={() => setListingType('rent')}
          >
            <div className="card-top-row">
              <div className="icon-wrap">
                <KeyIcon />
              </div>
              {listingType === 'rent' && (
                <div className="selected-badge">
                  <div className="check-circle"><CheckIcon /></div>
                  <span>SELECTED</span>
                </div>
              )}
            </div>
            
            <h2 className="card-title">For Rent</h2>
            <p className="card-desc">
              Generate passive income through car-sharing. Keep ownership while others enjoy the ride.
            </p>

            {listingType === 'rent' && (
              <div className="metrics-row">
                <div className="metric-box">
                  <span className="metric-label">AVG. MONTHLY</span>
                  <span className="metric-value">$850+</span>
                </div>
                <div className="metric-box">
                  <span className="metric-label">INSURANCE</span>
                  <span className="metric-value">Fully Inc.</span>
                </div>
              </div>
            )}
          </div>

          {/* For Sale Option */}
          <div 
            className={`host-card ${listingType === 'sale' ? 'active-sale' : ''} delay-2`}
            onClick={() => setListingType('sale')}
          >
            <div className="card-top-row">
              <div className="icon-wrap bg-light-grey">
                <TagIcon />
              </div>
              {listingType === 'sale' && (
                <div className="selected-badge alt">
                  <div className="check-circle"><CheckIcon /></div>
                  <span>SELECTED</span>
                </div>
              )}
            </div>
            
            <h2 className="card-title text-dark-title">For Sale</h2>
            <p className="card-desc text-dark-desc">
              List your vehicle for direct purchase. Reach thousands of verified buyers in our curated marketplace.
            </p>
          </div>
        </div>
      </main>

      <footer className="listing-footer fade-in delay-3">
        <button className="btn-continue" onClick={handleContinue}>
          <span>Continue</span>
          <ArrowRightIcon />
        </button>
      </footer>
    </div>
  );
}

export default AddListing;
