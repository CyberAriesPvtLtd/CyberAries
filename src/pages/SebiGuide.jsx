import React from 'react';
import { Link } from 'react-router-dom';
import { brokerCategory, brokerSystemAudit, cyberAuditCycle, dates, fundCategory, otherCategories, sebiFirms, sources } from '../data/whichAudit';
import { NeedTable, RuleTable, Sources } from '../components/home/Blocks';
import { Crescent, Page, PageHero, Reveal, Words } from '../components/home/motion';

const SebiGuide = () => (
  <Page>
    <PageHero
      trail={[{ to: '/which-audit', label: 'Which test or audit do I need?' }, { label: 'SEBI CSCRF guide' }]}
      title="SEBI CSCRF: which audits apply to your firm?"
      lead="For brokers, depository participants, fund managers and other SEBI registered firms. Find your registration, then check your size. Written for owners and compliance officers, from the regulators' own circulars."
    />

    <section className="hm-sec">
      <Reveal className="hm-head">
        <h2><Words>Start with your registration</Words></h2>
        <p>If you hold more than one registration, read every row that fits. The strictest requirement usually applies.</p>
      </Reveal>
      <NeedTable head={['If you are a', 'Rules', 'What you usually need']} rows={sebiFirms} />
    </section>

    <Reveal as="section" className="hm-sec hm-run hm-dark">
      <div className="hm-head"><h2><Words>Dates to know</Words></h2><p>Two from NSE’s cyber audit circular of 7 October 2026, and one from India’s privacy law.</p></div>
      <dl className="hm-dates">{dates.map(([date, text]) => <div key={date}><dt>{date}</dt><dd>{text}</dd></div>)}</dl>
    </Reveal>

    <section className="hm-sec hm-rules">
      <div className="hm-head">
        <h2>Then check your size</h2>
        <p>SEBI’s Cybersecurity and Cyber Resilience Framework (CSCRF) sorts firms into categories. Your category decides how often you are audited.</p>
      </div>
      {[cyberAuditCycle, brokerCategory, fundCategory, otherCategories, brokerSystemAudit].map((table) => <RuleTable key={table.title} {...table} />)}
      <Sources items={Object.values(sources)} />
    </section>

    <Reveal as="section" className="hm-sec hm-end hm-end--long hm-dark">
      <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Still not sure which one applies?</Words></h2>
      <p>Tell us what you are registered as and roughly how big you are. We will tell you what applies, free of charge.</p>
      <Link className="hm-btn" to="/appointment">Book a free 30-minute call</Link>
    </Reveal>
  </Page>
);

export default SebiGuide;
