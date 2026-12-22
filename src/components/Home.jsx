import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { company } from '../seo/company';
import AuditSheet, { Tick } from './home/AuditSheet';
import ClientWall from './home/ClientWall';
import SecureSteps from './home/SecureSteps';
import Testimonials from './home/Testimonials';
import { CountUp, Crescent, Reveal, Words, prefersReducedMotion } from './home/motion';
import { categories, fourD, reasons, results, services, teamFacts } from './home/homeContent';

const { isoCertification, isoCertificate, registeredWith } = company;

// On a direct visit the prerendered hero is already on screen with its entrance
// under way when React replaces it. This finds when that entrance began, so the
// new copy can carry on from the same point instead of starting again.
const introStart = () => {
  const moon = typeof document === 'undefined' ? null : document.querySelector('.hm-hero .hm-moon svg');
  return moon?.getAnimations?.()[0]?.startTime ?? null;
};

const scrollToServices = (event) => {
  event.preventDefault();
  document.getElementById('services').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

const Facts = ({ items }) => (
  <ul className="hm-big">
    {items.map(({ value, suffix, label }) => <li key={label}><CountUp value={value} suffix={suffix} />{label}</li>)}
  </ul>
);

const Home = () => {
  const [start] = useState(introStart);
  const [animated, setAnimated] = useState(false);
  const main = useRef(null);

  useLayoutEffect(() => {
    if (start !== null) main.current.style.setProperty('--intro', `${Math.round(start - document.timeline.currentTime)}ms`);
    setAnimated(true);
  }, [start]);

  return (
    <main className={`hm${animated ? ' hm-animated' : ''}`} ref={main}>
      <section className="hm-hero">
        <Crescent id="hm-moon-hero" from="#ff2b43" via="#b80c23" to="#4a0611" />
        <div className="hm-intro">
          <p className="hm-by">Trusted by 100+ organisations</p>
          <h1><Words>Find it before the regulator does.</Words></h1>
          <p className="hm-lead">Expert audits, penetration testing and compliance checks from an independent cybersecurity firm.</p>
          <ul className="hm-facts">
            <li><Tick order={0} />{isoCertification} certified</li>
            <li><Tick order={1} />Registered auditor: {registeredWith.map((body) => body.short).join(', ')}</li>
            <li><Tick order={2} />24/7 support</li>
          </ul>
          <div className="hm-cta">
            <Link className="hm-btn" to="/contact">Get started</Link>
            <a className="hm-txt" href="#services" onClick={scrollToServices}>See our services</a>
          </div>
        </div>
        <AuditSheet />
      </section>

      <Reveal as="section" className="hm-reg" amount={6} aria-label="Certification and registrations">
        <h2 className="hm-reg-title">Registered system auditor for</h2>
        <ul className="hm-names">
          {registeredWith.map(({ short, name }, i) => (
            <li key={short} style={{ '--i': i }}><abbr title={name}>{short}</abbr></li>
          ))}
        </ul>
        <div className="hm-regrow">
          <p><b>{isoCertification} certified.</b> Certificate {isoCertificate.number}.</p>
          <p><a href={isoCertificate.verifyUrl} target="_blank" rel="noopener noreferrer">Check with the issuer</a></p>
        </div>
      </Reveal>

      <Reveal as="section" className="hm-sec hm-why">
        <div className="hm-head">
          <h2><Words>Why companies choose CyberAries</Words></h2>
          <p>We look at every part of your security, so your business stays protected and ready for its next audit.</p>
        </div>
        <ul>
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ '--i': i }}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="section" className="hm-sec hm-mis hm-dark">
        <Crescent id="hm-moon-mission" from="#e0132c" via="#b30f25" to="#8f0a1b" />
        <h2><Words>Your security, our mission</Words></h2>
        <p>We find the gaps, explain them in plain English and check that the fixes worked. That is how you stay ahead of attackers and ready for regulators.</p>
        <Facts items={teamFacts} />
      </Reveal>

      <SecureSteps />

      <Reveal as="section" className="hm-sec hm-stats hm-dark">
        <h2><Words>Trusted. Proven. Secure.</Words></h2>
        <Facts items={results} />
      </Reveal>

      <section className="hm-sec hm-svc" id="services">
        <Reveal className="hm-head">
          <h2><Words>Cybersecurity services</Words></h2>
          <p>From a single app to your whole network, we test it, tell you what is wrong and show you what to fix first.</p>
        </Reveal>
        <Reveal className="hm-mos">
          {services.map(({ icon: Icon, tone, to, title, text }, i) => (
            <Link key={title} to={to} className={tone} style={{ '--i': (i % 3) + Math.floor(i / 3) }}>
              <Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
            </Link>
          ))}
        </Reveal>
        <div className="hm-cats">
          {categories.map(({ slug, name, count }) => (
            <Link key={slug} to={`/services/${slug}`}>{name} <span>{count} services</span></Link>
          ))}
        </div>
      </section>

      <Reveal as="section" className="hm-sec hm-four hm-dark">
        <div className="hm-head">
          <h2><Words>Our 4D approach to forensics-driven cybersecurity</Words></h2>
          <p>How we turn a security incident into something your team can act on.</p>
        </div>
        <ol>
          {fourD.map(({ title, color, text }, i) => (
            <li key={title} style={{ '--n': i, '--c': color }}><span>Stage {i + 1}</span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className="hm-sec hm-ind">
        <h2><Words>We never audit our own work.</Words></h2>
        <div>
          <p>If we audit it, we had no part in building it, running it or writing its policies.</p>
          <p>So the report gives your regulator, board and investors an outside view.</p>
        </div>
      </Reveal>

      <Testimonials />
      <ClientWall />

      <Reveal as="section" className="hm-sec hm-end hm-dark">
        <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
        <h2><Words>Ready to secure your business?</Words></h2>
        <p>We start by understanding your business, not by selling tools. Tell us what you run and we will tell you which audits apply.</p>
        <Link className="hm-btn" to="/contact">Get your audit quote now</Link>
      </Reveal>
    </main>
  );
};

export default Home;
