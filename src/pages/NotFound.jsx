import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Mail, SearchX } from 'lucide-react';

// Uses the existing "coming soon" page styles.
const NotFound = () => (
  <div className="coming-soon-wrapper">
    <div className="cs-background"><div className="cs-grid"></div></div>
    <div className="coming-soon-container">
      <div className="cs-brand">
        <div className="cs-logo-circle"><SearchX size={48} aria-hidden="true" /></div>
      </div>
      <div className="cs-content">
        <div className="cs-badge">404</div>
        <h1 className="cs-title">Page Not Found</h1>
        <p className="cs-description">This page does not exist or has moved. You can find everything we do on the services page.</p>
        <div className="cs-actions">
          <Link to="/" className="cs-btn cs-btn-primary"><Home size={20} /><span>Back to Home</span></Link>
          <Link to="/contact" className="cs-btn cs-btn-secondary"><Mail size={20} /><span>Contact Us</span></Link>
        </div>
      </div>
      <div className="cs-footer">
        <p><Link to="/services" className="cs-social-link">See all services</Link></p>
      </div>
    </div>
  </div>
);

export default NotFound;
