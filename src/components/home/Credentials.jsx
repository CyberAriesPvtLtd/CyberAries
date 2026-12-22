import React from 'react';
import { Link } from 'react-router-dom';
import { company } from '../../seo/company';
import { Reveal, Words } from './motion';

const { isoCertification, isoCertificate, registeredWith } = company;

const about = {
  NSE: { to: '/services/regulatory/nse-cyber-audit', text: 'Trading member audits' },
  BSE: { to: '/services/regulatory/bse-cyber-audit', text: 'Trading member audits' },
  MCX: { to: '/services/regulatory/mcx-system-audit', text: 'Commodity member audits' },
  CDSL: { to: '/services/regulatory/depository-participant-audit', text: 'Participant audits' },
  NSDL: { to: '/services/regulatory/depository-participant-audit', text: 'Participant audits' },
};
const pick = (...names) => registeredWith.filter(({ short }) => names.includes(short));

export const longDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const Bodies = ({ items, side }) => (
  <ul className={`hm-bodies hm-bodies--${side}`}>
    {items.map(({ short, name }) => (
      <li key={short}>
        <Link to={about[short].to}><b>{short}</b><span>{name}<small>{about[short].text}</small></span></Link>
      </li>
    ))}
  </ul>
);

// Lines from each exchange and depository into the client's firm.
export const RegistrationMap = () => (
  <div className="hm-map">
    <h3 className="hm-map-a">Exchanges, where trades happen</h3>
    <Bodies side="a" items={pick('NSE', 'BSE', 'MCX')} />
    <svg className="hm-wire hm-wire--a" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 50C62 50 38 150 100 150" /><path d="M0 150H100" /><path d="M0 250C62 250 38 150 100 150" />
    </svg>
    <div className="hm-hub"><b>Your firm</b><p>One audit team for every registration you hold</p></div>
    <svg className="hm-wire hm-wire--b" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 150C62 150 38 75 100 75" /><path d="M0 150C62 150 38 225 100 225" />
    </svg>
    <h3 className="hm-map-b">Depositories, where securities are held</h3>
    <Bodies side="b" items={pick('CDSL', 'NSDL')} />
  </div>
);

// Bodies that publish their list of auditors, so a visitor can check us there.
export const PublicLists = () => registeredWith.filter(({ listUrl }) => listUrl).map(({ short, listUrl }) => (
  <p className="hm-listed" key={short}>
    {short} publishes its list of empanelled system auditors, and CyberAries is on it.{' '}
    <a href={listUrl} target="_blank" rel="noopener noreferrer">Check it with {short}</a>
  </p>
));

export const Certificate = ({ children }) => (
  <div className="hm-cert">
    <div>
      <h3>{isoCertification} certified</h3>
      <p>{isoCertificate.scope}.</p>
    </div>
    <dl>
      <div><dt>Certificate</dt><dd>{isoCertificate.number}</dd></div>
      <div><dt>Issued by</dt><dd>{isoCertificate.issuer}</dd></div>
      <div><dt>Valid until</dt><dd>{longDate(isoCertificate.expires)}</dd></div>
    </dl>
    <p className="hm-cert-links">
      <a href={isoCertificate.verifyUrl} target="_blank" rel="noopener noreferrer">Check it with the issuer</a>
      {children}
    </p>
  </div>
);

const Credentials = () => (
  <Reveal as="section" className="hm-sec hm-cred" amount={24}>
    <div className="hm-head">
      <h2><Words>Industry recognition and accreditations</Words></h2>
      <p>CyberAries is a registered system auditor for three exchanges and two depositories, and is certified to ISO/IEC 27001:2022.</p>
    </div>
    <RegistrationMap />
    <Certificate><Link to="/credentials">See all our credentials</Link></Certificate>
  </Reveal>
);

export default Credentials;
