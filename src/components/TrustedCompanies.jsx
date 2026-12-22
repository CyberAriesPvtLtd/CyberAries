import React from 'react';
import { motion } from 'framer-motion';
import './TrustedCompanies.css';
import ethonhurstLogo from '../images/clients/ethonhurst.webp';
import nafaLogo from '../images/clients/nafa.webp';
import otpVenturesLogo from '../images/clients/otp-ventures.webp';
import samaraCapitalLogo from '../images/clients/samara-capital.webp';
import araliVenturesLogo from '../images/clients/arali-ventures.webp';
import kitaraCapitalLogo from '../images/clients/kitara-capital.webp';
import profesCapitalLogo from '../images/clients/profes-capital.webp';
import soonicornVenturesLogo from '../images/clients/soonicorn-ventures.webp';
import sunriseLogo from '../images/clients/sunrise.webp';
import twoXCapitalLogo from '../images/clients/twox-capital.webp';

// ------------------------------------------------------------------
// Turns a company name into a short monogram (e.g. "Northbridge
// Financial" -> "NF") for the logo-mark placeholder shown when no
// logoUrl is supplied. Mirrors the initials treatment already used
// for testimonial avatars on the Home page, so the two "client trust"
// sections share the same visual language.
// ------------------------------------------------------------------
const getCompanyInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

// ------------------------------------------------------------------
// "Trusted by Leading Enterprises" section animation variants.
// Sequence runs once when the section enters the viewport:
// subtitle -> title -> description (staggered), then the marquee
// fades/lifts in. The infinite logo scroll itself is a pure CSS
// animation (see TrustedCompanies.css) — kept independent of Framer
// Motion so the loop never restarts or stutters on re-render.
// ------------------------------------------------------------------
const headerContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

const headerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

const marqueeRevealVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }
  }
};

// Client roster. Only list a client here once written permission to use its
// name is on file. Entries without a logoUrl show initials; to
// add a logo, put the file in src/images/clients/ and import it above.
const defaultCompanies = [
  { id: 'etonhurst', name: 'Etonhurst', logoUrl: ethonhurstLogo },
  { id: 'vg-capital', name: 'VG Capital' },
  { id: 'nafa', name: 'NAFA', logoUrl: nafaLogo },
  { id: 'theia-ventures', name: 'Theia Ventures' },
  { id: 'otp-ventures', name: 'OTP Ventures', logoUrl: otpVenturesLogo },
  { id: 'eraya-capital', name: 'Eraya Capital' },
  { id: 'point-one', name: 'Point One' },
  { id: 'samara-capital', name: 'Samara Capital', logoUrl: samaraCapitalLogo },
  { id: 'akalpya-capital', name: 'Akalpya Capital' },
  { id: 'arali-ventures', name: 'Arali Ventures', logoUrl: araliVenturesLogo },
  { id: 'infinite-circles', name: 'Infinite Circles' },
  { id: 'kitara-capital', name: 'Kitara Capital', logoUrl: kitaraCapitalLogo },
  { id: 'nc-venture-partners', name: 'NC Venture Partners' },
  { id: 'zero-one-aif', name: 'Zero One AIF' },
  { id: 'profes-capital', name: 'Profes Capital', logoUrl: profesCapitalLogo },
  { id: 'superlatives-capital', name: 'Superlatives Capital' },
  { id: 'soonicorn-ventures', name: 'Soonicorn Ventures', logoUrl: soonicornVenturesLogo },
  { id: 'trinetra', name: 'Trinetra Strategic' },
  { id: 'value-angels', name: 'Value Angels Network' },
  { id: 'sunrise', name: 'Sunrise', logoUrl: sunriseLogo },
  { id: 'biiig', name: 'BIIIG Management' },
  { id: 'twox-capital', name: 'TwoX Capital', logoUrl: twoXCapitalLogo },
  { id: 'river-rocks', name: 'River Rocks' },
  { id: 'sampattika', name: 'Sampattika Fund' },
  { id: 'prime-securities', name: 'Prime Securities' },
  { id: 'axilor', name: 'Axilor' },
  { id: 'eximius-vc', name: 'Eximius VC' },
  { id: 'mitcon-credentia', name: 'MITCON Credentia Trusteeship' },
  { id: 'rgsl-group', name: 'RGSL Group' },
  { id: 'dhaval-vussonji', name: 'Dhaval Vussonji & Partners' },
  { id: 'hyperface', name: 'Hyperface' },
  { id: 'pegasus-growth', name: 'Pegasus Growth' },
  { id: 'matterhorn', name: 'Matterhorn' },
  { id: 'knightstone-capital', name: 'Knightstone Capital' },
  { id: 'axia', name: 'Axia Asset Management' },
  { id: 'onterra-capital', name: 'Onterra Capital' },
  { id: 'prayog-advisors', name: 'Prayog Advisors' },
  { id: 'promore', name: 'Promore' },
  { id: 'relentless-it', name: 'Relentless IT' },
  { id: 'bharat-edge', name: 'Bharat Edge Group' },
];

const TrustedCompanies = ({ companies = defaultCompanies }) => {
  // Duplicate the roster once so the marquee track is exactly 200%
  // wide. Animating from translateX(0) to translateX(-50%) then lands
  // on a frame identical to the start — a seamless loop with no visible
  // jump. The duplicated half is hidden from assistive tech.
  const marqueeLogos = [...companies, ...companies];

  return (
    <section className="trusted-companies" aria-label="Enterprises that trust CyberAries">
      <div className="trusted-companies-container">
        <motion.div
          className="trusted-companies-header"
          variants={headerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.div className="trusted-companies-subtitle" variants={headerItemVariants}>
            TRUSTED ACROSS INDUSTRIES
          </motion.div>
          <motion.h2 className="trusted-companies-title" variants={headerItemVariants}>
            Leading Enterprises Trust Cyber<span className="trusted-companies-title-accent">Aries</span>
          </motion.h2>
          <motion.p className="trusted-companies-description" variants={headerItemVariants}>
            Helping organizations strengthen their cybersecurity through VAPT, GRC, Audits, Compliance and Managed Security Services.
          </motion.p>
        </motion.div>

        <motion.div
          className="trusted-companies-marquee-wrapper"
          variants={marqueeRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div
            className="trusted-companies-marquee-track"
            style={{ '--company-count': companies.length }}
          >
            {marqueeLogos.map((company, index) => (
              <div
                className="trusted-companies-logo-item"
                key={`${company.id}-${index}`}
                aria-hidden={index >= companies.length ? 'true' : undefined}
              >
                <div className="trusted-companies-logo-mark">
                  {company.logoUrl ? (
                    <img
                      src={company.logoUrl}
                      alt={company.name}
                      className="trusted-companies-logo-img"
                      loading="lazy"
                    />
                  ) : (
                    <span className="trusted-companies-logo-placeholder" aria-hidden="true">
                      {getCompanyInitials(company.name)}
                    </span>
                  )}
                </div>
                <span className="trusted-companies-logo-name">{company.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
