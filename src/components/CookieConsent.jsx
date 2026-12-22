import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getChoice, loadTracking, onOpenCookieSettings, saveChoice } from '../consent';

const CookieConsent = () => {
  // Starts closed so the notice is never part of the prerendered page.
  const [open, setOpen] = useState(false);
  const [reopened, setReopened] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    const choice = getChoice();
    if (choice === 'accepted') loadTracking();
    if (!choice) setOpen(true);
    return onOpenCookieSettings(() => {
      setReopened(true);
      setOpen(true);
    });
  }, []);

  // Move focus only when the visitor asked for the notice from the footer.
  useEffect(() => {
    if (open && reopened && boxRef.current) boxRef.current.focus();
  }, [open, reopened]);

  if (!open) return null;

  const choose = (choice) => {
    setOpen(false);
    setReopened(false);
    saveChoice(choice);
  };

  return (
    <section className="cookie-consent" aria-label="Cookie notice" ref={boxRef} tabIndex={-1}>
      <div className="cookie-consent-text">
        <h2>Cookies on this site</h2>
        <p>
          We use analytics and LinkedIn cookies to see how the site is used. They stay off unless you accept.{' '}
          <Link to="/privacy-policy">Privacy Policy</Link>
        </p>
      </div>
      <div className="cookie-consent-actions">
        <button type="button" onClick={() => choose('rejected')}>Reject</button>
        <button type="button" onClick={() => choose('accepted')}>Accept</button>
      </div>
    </section>
  );
};

export default CookieConsent;
