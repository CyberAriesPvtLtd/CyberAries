import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { company } from '../seo/company';

const { isoCertification, isoCertificate, registeredWith } = company;

// One slim strip under the hero: the ISO certificate, then the exchange and
// depository registrations. Facts come from src/seo/company.js.
const Credentials = () => (
  <section className="credentials" aria-label="Certification and registrations">
    <div className="credentials-inner">
      <div className="credentials-iso">
        <ShieldCheck className="credentials-icon" size={40} strokeWidth={1.75} aria-hidden="true" />
        <div>
          <h2 className="credentials-title">{isoCertification} Certified</h2>
          <p>
            Certificate {isoCertificate.number}{' '}
            <a href={isoCertificate.verifyUrl} target="_blank" rel="noopener noreferrer">
              Check with the issuer
            </a>
          </p>
        </div>
      </div>

      <div className="credentials-registrations">
        <h2 className="credentials-label">Registered system auditor for</h2>
        <ul>
          {registeredWith.map((body) => (
            <li key={body.short}><abbr title={body.name}>{body.short}</abbr></li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Credentials;
