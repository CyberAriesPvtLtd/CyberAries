import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { openCookieSettings } from '../consent';
import footerLogo from '../images/logos/cyberaries-logo-white.webp';
import Icon from './Icon';
import { useSeen } from './home/motion';
import './Footer.css';

const socialLinks = [
  { href: 'https://www.linkedin.com/company/cyberaries/', icon: 'linkedin', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/cyberariespvtltd/', icon: 'instagram', label: 'Instagram' },
  { href: 'https://medium.com/@cyberaries', icon: 'medium', label: 'Medium' },
];

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  // The columns rise in when the footer scrolls into view. They are only hidden
  // once this code runs, so the prerendered footer is readable without it.
  const footer = useRef(null);
  const seen = useSeen(footer, 0, 0.15);
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => setReady(true), []);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className={`footer--black${ready && !seen ? ' is-waiting' : ''}`} ref={footer}>
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <img
              src={footerLogo}
              alt="CyberAries logo"
              className="footer-logo"
              width="475"
              height="120"
              loading="lazy"
            />
            <p className="footer-description">
              Independent cybersecurity audit and testing. ISO/IEC 27001:2022
              certified. Registered system auditor for NSE, BSE, MCX, CDSL and
              NSDL.
            </p>
            <div className="footer-social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={social.label}
                >
                  <Icon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-title">Company</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Our Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/credentials">Credentials</Link></li>
              <li><Link to="/which-audit">Which Test or Audit?</Link></li>
              <li><Link to="/faq">Questions and Answers</Link></li>
              <li>
                <a
                  href="https://medium.com/@cyberaries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="blog-link"
                >
                  Blogs
                </a>
              </li>
              <li><Link to="/careers">Career</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-title">Our Services</h3>
            <ul className="footer-links">
              <li><Link to="/services/regulatory-audit">Regulatory Audit</Link></li>
              <li><Link to="/services/offensive-security">Offensive Security</Link></li>
              <li><Link to="/services/infrastructure-cloud">Infrastructure & Cloud</Link></li>
              <li><Link to="/services/compliance">Compliance</Link></li>
              <li><Link to="/services/data-privacy">Data Privacy</Link></li>
              <li><Link to="/services/strategic-consulting">Strategic Consulting</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h3 className="footer-title">Contact Us</h3>

            <div className="contact-item">
              <span className="contact-icon">
                <Icon name="location" />
              </span>
              <div className="contact-text">
                <div className="contact-label">Head Office</div>
                <div className="contact-value">
                  6th Floor, Hiranandani Business Park, Powai, Mumbai 400072
                </div>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <Icon name="phone" />
              </span>
              <div className="contact-text">
                <div className="contact-label">Call Us</div>
                <a href="tel:+918828495202" className="contact-value contact-link">
                  +91 8828495202
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <Icon name="envelope" />
              </span>
              <div className="contact-text">
                <div className="contact-label">Email Us</div>
                <a href="mailto:info@cyberaries.com" className="contact-value contact-link">
                  info@cyberaries.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="footer-copyright">
              © 2026 CyberAries Pvt Ltd. All Rights Reserved.
            </div>
            <div className="footer-links-bottom">
              <Link to="/terms-conditions">Terms of Service</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <button type="button" className="footer-cookie-link" onClick={openCookieSettings}>Cookie Settings</button>
            </div>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' is-shown' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={20} strokeWidth={2.5} />
      </button>
    </>
  );
};

export default Footer;
