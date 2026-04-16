import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../upload-photos.css';

const BackIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path>
  </svg>
);

const CameraIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
    <circle cx="12" cy="13" r="4"></circle>
    <line x1="22" y1="2" x2="22" y2="6"></line>
    <line x1="20" y1="4" x2="24" y2="4"></line>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"></circle>
    <line x1="12" y1="1" x2="12" y2="3"></line>
    <line x1="12" y1="21" x2="12" y2="23"></line>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
    <line x1="1" y1="12" x2="3" y2="12"></line>
    <line x1="21" y1="12" x2="23" y2="12"></line>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
  </svg>
);

const GridIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const ArrowRightMini = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function UploadPhotos() {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([
    { id: 1, url: '/images/cars/exterior_mock.png' },
    { id: 2, url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600' }
  ]);

  const minPhotos = 3;
  const isNextEnabled = photos.length >= minPhotos;

  const handleAddPhoto = () => {
    // Simulate adding a photo. In a real app this opens a file picker.
    const newId = Date.now();
    setPhotos([...photos, { id: newId, url: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&q=80' }]);
  };

  const removePhoto = (id) => {
    setPhotos(photos.filter(p => p.id !== id));
  };

  return (
    <div className="upload-page">
      <header className="upload-header">
        <div className="header-left">
          <button className="icon-btn" onClick={() => navigate(-1)}>
            <BackIcon />
          </button>
          <span className="header-title">Add Listing</span>
        </div>
        <div className="header-right">
          <span className="step-text">Step 3 of 4</span>
        </div>
      </header>

      <main className="upload-main fade-in">
        <div className="title-section">
          <h2>Capture the Details</h2>
          <p>High-quality photos increase your booking rate by up to 40%. Show your car in the best light.</p>
        </div>

        <div className="alert-banner">
          <InfoIcon />
          <span>Min. {minPhotos} photos required to continue</span>
        </div>

        <div className="photos-grid">
          {/* Main Upload Box */}
          <div className="upload-box main-box" onClick={handleAddPhoto}>
            <div className="camera-icon-wrap">
              <CameraIcon />
            </div>
            <span className="upload-title">Upload main photo</span>
            <span className="upload-desc">Drag & drop or tap to browse</span>
          </div>

          {/* Render Uploaded Photos */}
          {photos.map((photo) => (
            <div key={photo.id} className="photo-card fade-in">
              <img src={photo.url} alt="Uploaded car" className="uploaded-img" />
              <button className="btn-delete" onClick={(e) => { e.stopPropagation(); removePhoto(photo.id); }}>
                <TrashIcon />
              </button>
            </div>
          ))}

          {/* Render Empty Slots up to 3 minimum */}
          {Array.from({ length: Math.max(0, 3 - photos.length) }).map((_, i) => (
            <div key={`empty-${i}`} className="photo-card empty-slot" onClick={handleAddPhoto}>
              <span className="plus-sign">+</span>
            </div>
          ))}
        </div>

        {/* Tips Section */}
        <div className="tips-card delay-1 fade-in">
          <h3 className="tips-title">Photography Tips</h3>
          <div className="tip-item">
            <div className="tip-icon"><SunIcon /></div>
            <div className="tip-content">
              <h4>Natural Light</h4>
              <p>Shoot during the 'Golden Hour' for a premium aesthetic.</p>
            </div>
          </div>
          <div className="tip-item">
            <div className="tip-icon"><GridIcon /></div>
            <div className="tip-content">
              <h4>Cover All Angles</h4>
              <p>Include front, side, rear, and key interior features.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="upload-footer fade-in delay-2">
        <div className="upload-progress">
          <span className="progress-label">UPLOADED</span>
          <span className="progress-count">{photos.length} / {minPhotos} <br/><small>Photos</small></span>
        </div>
        
        <div className="footer-actions">
          <button className="btn-save-draft">
            Save Draft
          </button>
          <button 
            className={`btn-next-step ${isNextEnabled ? 'enabled' : ''}`}
            onClick={() => isNextEnabled && navigate('/add-listing/location')}
          >
            Next Step <ArrowRightMini />
          </button>
        </div>
      </footer>
    </div>
  );
}
