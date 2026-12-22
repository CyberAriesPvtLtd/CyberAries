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
import hundredUnicornsLogo from '../images/clients/100unicorns.webp';
import axilorLogo from '../images/clients/axilor.webp';
import beamsLogo from '../images/clients/beams.webp';
import erayaCapitalLogo from '../images/clients/eraya-capital.webp';
import eximiusVcLogo from '../images/clients/eximius-vc.webp';
import infiniteCirclesLogo from '../images/clients/infinite-circles.webp';
import onterraCapitalLogo from '../images/clients/onterra-capital.webp';
import pegasusGrowthLogo from '../images/clients/pegasus-growth.webp';
import pointOneLogo from '../images/clients/point-one.webp';
import primeSecuritiesLogo from '../images/clients/prime-securities.webp';
import promoreLogo from '../images/clients/promore.webp';
import rgslGroupLogo from '../images/clients/rgsl-group.webp';
import theiaVenturesLogo from '../images/clients/theia-ventures.webp';
import turnaroundLogo from '../images/clients/turnaround.webp';
import vgCapitalLogo from '../images/clients/vg-capital.webp';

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
// name is on file. Entries without a logoUrl show the name in type; to
// add a logo, put the file in src/images/clients/ and import it above.
const defaultCompanies = [
  { id: 'prime-securities', name: 'Prime Securities', logoUrl: primeSecuritiesLogo },
  { id: 'hyperface', name: 'Hyperface' },
  { id: '100unicorns', name: '100Unicorns', logoUrl: hundredUnicornsLogo },
  { id: 'axilor', name: 'Axilor', logoUrl: axilorLogo },
  { id: 'samara-capital', name: 'Samara Capital', logoUrl: samaraCapitalLogo },
  { id: 'mitcon-credentia', name: 'MITCON Credentia Trusteeship' },
  { id: 'beams', name: 'Beams Fintech Fund', logoUrl: beamsLogo },
  { id: 'turnaround', name: 'Turnaround Corporate Advisors', logoUrl: turnaroundLogo },
  { id: 'prime-research', name: 'Prime Research and Advisory' },
  { id: 'prime-litmus', name: 'Prime Litmus' },
  { id: '9unicorns', name: '9Unicorns' },
  { id: 'etonhurst', name: 'Etonhurst', logoUrl: ethonhurstLogo },
  { id: 'akalpya-capital', name: 'Akalpya Capital' },
  { id: 'vg-capital', name: 'VG Capital', logoUrl: vgCapitalLogo },
  { id: 'nc-venture-partners', name: 'NC Venture Partners' },
  { id: 'nafa', name: 'NAFA', logoUrl: nafaLogo },
  { id: 'zero-one-aif', name: 'Zero One AIF' },
  { id: 'theia-ventures', name: 'Theia Ventures', logoUrl: theiaVenturesLogo },
  { id: 'superlatives-capital', name: 'Superlatives Capital' },
  { id: 'otp-ventures', name: 'OTP Ventures', logoUrl: otpVenturesLogo },
  { id: 'trinetra', name: 'Trinetra Strategic' },
  { id: 'eraya-capital', name: 'Eraya Capital', logoUrl: erayaCapitalLogo },
  { id: 'value-angels', name: 'Value Angels Network' },
  { id: 'point-one', name: 'Point One', logoUrl: pointOneLogo },
  { id: 'biiig', name: 'BIIIG Management' },
  { id: 'arali-ventures', name: 'Arali Ventures', logoUrl: araliVenturesLogo },
  { id: 'river-rocks', name: 'River Rocks' },
  { id: 'infinite-circles', name: 'Infinite Circles', logoUrl: infiniteCirclesLogo },
  { id: 'sampattika', name: 'Sampattika Fund' },
  { id: 'kitara-capital', name: 'Kitara Capital', logoUrl: kitaraCapitalLogo },
  { id: 'dhaval-vussonji', name: 'Dhaval Vussonji & Partners' },
  { id: 'profes-capital', name: 'Profes Capital', logoUrl: profesCapitalLogo },
  { id: 'matterhorn', name: 'Matterhorn' },
  { id: 'soonicorn-ventures', name: 'Soonicorn Ventures', logoUrl: soonicornVenturesLogo },
  { id: 'knightstone-capital', name: 'Knightstone Capital' },
  { id: 'sunrise', name: 'Sunrise', logoUrl: sunriseLogo },
  { id: 'axia', name: 'Axia Asset Management' },
  { id: 'twox-capital', name: 'TwoX Capital', logoUrl: twoXCapitalLogo },
  { id: 'prayog-advisors', name: 'Prayog Advisors' },
  { id: 'eximius-vc', name: 'Eximius VC', logoUrl: eximiusVcLogo },
  { id: 'relentless-it', name: 'Relentless IT' },
  { id: 'rgsl-group', name: 'RGSL Group', logoUrl: rgslGroupLogo },
  { id: 'bharat-edge', name: 'Bharat Edge Group' },
  { id: 'pegasus-growth', name: 'Pegasus Growth', logoUrl: pegasusGrowthLogo },
  { id: 'onterra-capital', name: 'Onterra Capital', logoUrl: onterraCapitalLogo },
  { id: 'promore', name: 'Promore', logoUrl: promoreLogo },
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
                    <span className="trusted-companies-logo-wordmark">{company.name}</span>
                  )}
                </div>
                {company.logoUrl && (
                  <span className="trusted-companies-logo-name" aria-hidden="true">{company.name}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedCompanies;
