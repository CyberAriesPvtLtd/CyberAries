import React from 'react';
import { Link } from 'react-router-dom';
import { founders } from '../data/founders';
import { sources } from '../data/whichAudit';
import { certIn } from '../data/auditGuides';
import { Certificate, PublicLists, RegistrationMap } from '../components/home/Credentials';
import { Sources } from '../components/home/Blocks';
import { Crescent, Page, PageHero, Reveal, Words } from '../components/home/motion';

const independence = [
  ['We do not fix what we audit', 'We explain each finding and check the fix. Your team, or another firm, makes the change.'],
  ['No recent consulting for the same client', 'For cyber audits of its members, NSE does not accept an auditor who has done consulting work for that firm in the last two years.'],
  ['Three years, then a break', 'The same auditor can do at most three yearly audits in a row. After that it must step away for two years.'],
  ['No ties to the owners', 'For system audits, NSE bars an auditor whose directors or partners are related to the member’s promoters or directors.'],
];

const Credentials = () => (
  <Page>
    <PageHero
      trail={[{ label: 'Credentials' }]}
      title="Check us before we check you"
      lead="Our registrations, our certificate, the people behind them and the rules that keep us independent."
    />

    <Reveal as="section" className="hm-sec hm-cred" amount={24}>
      <div className="hm-head">
        <h2><Words>Registered system auditor for five market bodies</Words></h2>
        <p>Three exchanges and two depositories. Choose one to see what its audit covers.</p>
      </div>
      <RegistrationMap />
      <PublicLists />
      <Certificate />
    </Reveal>

    <section className="hm-sec hm-rules hm-short">
      <h2>Audits that need <span className="hm-nowrap">CERT-In</span> empanelment</h2>
      <div className="hm-answer">
        <p>{certIn}</p>
        <p>CERT-In is India’s national agency for cyber incidents. It keeps a list of organisations approved to carry out security audits, and some regulators accept reports only from that list.</p>
      </div>
    </section>

    <section className="hm-sec hm-checks">
      <Reveal className="hm-head">
        <h2><Words>What keeps us independent</Words></h2>
        <p>An audit is worth little if the auditor is marking its own work. These are the rules we audit under.</p>
      </Reveal>
      <ul>{independence.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
      <Sources items={[sources.nseSystem, sources.nseCyber, sources.cscrf]}>Read in December 2026.</Sources>
    </section>

    <Reveal as="section" className="hm-sec hm-rules">
      <div className="hm-head"><h2><Words>The people responsible</Words></h2><p><Link className="hm-go" to="/about">More about CyberAries</Link></p></div>
      <dl className="hm-dates hm-dates--2">
        {founders.map(({ name, role, bio, listLabel, list }) => (
          <div key={name}><dt>{name}</dt><dd><b>{role}</b><p>{bio}</p><p>{listLabel}: {list.join(', ')}</p></dd></div>
        ))}
      </dl>
    </Reveal>

    <Reveal as="section" className="hm-sec hm-end hm-end--long hm-dark">
      <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Need our documents for your vendor file?</Words></h2>
      <p>Ask us for the certificate and registration details your compliance team needs.</p>
      <Link className="hm-btn" to="/contact">Contact us</Link>
    </Reveal>
  </Page>
);

export default Credentials;
