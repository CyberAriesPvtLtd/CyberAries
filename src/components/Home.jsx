import React from 'react';
import { Link } from 'react-router-dom';
import { company } from '../seo/company';
import { faqsByPath } from '../data/faqs';
import { insightsData } from '../data/insights';
import { goalHead, goals } from '../data/needs';
import AuditSheet, { Tick } from './home/AuditSheet';
import { Faqs, NeedTable } from './home/Blocks';
import ClientWall from './home/ClientWall';
import Credentials from './home/Credentials';
import SecureSteps from './home/SecureSteps';
import Testimonials from './home/Testimonials';
import { CountUp, Crescent, Page, Reveal, Words, prefersReducedMotion } from './home/motion';
import { categories, fourD, reasons, results, services, teamFacts } from './home/homeContent';

const { isoCertification, registeredWith } = company;
const latest = [...insightsData].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

const scrollToServices = (event) => {
  event.preventDefault();
  document.getElementById('services').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
};

const Facts = ({ items }) => (
  <ul className="hm-big">
    {items.map(({ value, suffix, label }) => <li key={label}><CountUp value={value} suffix={suffix} />{label}</li>)}
  </ul>
);

const Home = () => (
  <Page>
    <section className="hm-hero">
      <Crescent id="hm-moon-hero" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <div className="hm-intro">
        <p className="hm-by">Trusted by 100+ organisations</p>
        <h1><Words>One registered auditor for your exchanges and depositories.</Words></h1>
        <p className="hm-lead">CyberAries is an independent cybersecurity audit firm in Mumbai. We carry out SEBI, RBI and exchange audits and penetration testing for regulated businesses.</p>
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

    {/* Order: positioning, services, proof, method, trust, next steps. */}
    <section className="hm-sec hm-svc" id="services">
      <Reveal className="hm-head">
        <h2><Words>Our services</Words></h2>
        <p>From a single app to your whole network, we test it, tell you what is wrong and show you what to fix first.</p>
      </Reveal>
      <ul className="hm-cats">
        {categories.map(({ slug, name, count, text }) => (
          <li key={slug}><Link to={`/services/${slug}`}><h3>{name}</h3><p>{text}</p><span>{count} services</span></Link></li>
        ))}
      </ul>
      <ul className="hm-tests">
        {services.map(({ icon: Icon, to, title, text }) => (
          <li key={title}><Link to={to}><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></Link></li>
        ))}
      </ul>
    </section>

    <Reveal as="section" className="hm-sec hm-find hm-dark" amount={8}>
      <div className="hm-head">
        <h2><Words>Which test or audit do you need?</Words></h2>
        <p>Start with what you want to achieve. We agree the exact scope with you before you commit to anything.</p>
      </div>
      <NeedTable head={goalHead} rows={goals} />
      <Link className="hm-btn w" to="/which-audit">See it by type of business</Link>
    </Reveal>

    <Credentials />

    <SecureSteps />

    <Reveal as="section" className="hm-sec hm-four">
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

    <Reveal as="section" className="hm-sec hm-why hm-tinted">
      <div className="hm-head">
        <h2><Words>Why organisations choose CyberAries</Words></h2>
        <p>We look at every part of your security, so your business stays protected and ready for its next audit.</p>
      </div>
      <ul>
        {reasons.map(({ icon: Icon, title, text }, i) => (
          <li key={title} style={{ '--i': i }}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ul>
    </Reveal>

    <Reveal as="section" className="hm-sec hm-mis hm-dark">
      <Crescent id="hm-moon-mission" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Your security, our mission</Words></h2>
      <p>We find the gaps, explain them in plain English and check that the fixes worked. That is how you stay ahead of attackers and ready for regulators.</p>
      <h3>Trusted. Proven. Secure.</h3>
      <Facts items={results} />
      <Facts items={teamFacts} />
    </Reveal>

    <Reveal as="section" className="hm-sec hm-ind">
      <h2><Words>We never audit our own work.</Words></h2>
      <div>
        <p>If we audit it, we had no part in building it, running it or writing its policies.</p>
        <p>So the report gives your regulator, board and investors an outside view.</p>
        <p><Link to="/credentials">How we stay independent</Link></p>
      </div>
    </Reveal>

    <Testimonials />

    <ClientWall />

    <Reveal as="section" className="hm-sec hm-news">
      <div className="hm-head">
        <h2><Words>Latest insights</Words></h2>
        <p>Short reads on security testing, standards and regulation. <Link to="/resources/news">See all insights</Link></p>
      </div>
      <ul>
        {latest.map(({ id, title, subtitle, date }) => (
          <li key={id}><Link to={`/resources/news/${id}`}><h3>{title}</h3><p>{subtitle}</p><span>{date}</span></Link></li>
        ))}
      </ul>
    </Reveal>

    <Reveal as="section" className="hm-sec hm-ask-faq">
      <div>
        <h2><Words>Questions we are often asked</Words></h2>
        <p><Link className="hm-go" to="/faq">See all questions</Link></p>
      </div>
      <Faqs items={faqsByPath['/']} />
    </Reveal>

    <Reveal as="section" className="hm-sec hm-end hm-dark">
      <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Ready to secure your business?</Words></h2>
      <p>We start by understanding your business, not by selling tools. Tell us what you run and we will tell you which audits apply.</p>
      <Link className="hm-btn" to="/contact">Get your audit quote now</Link>
    </Reveal>
  </Page>
);

export default Home;
