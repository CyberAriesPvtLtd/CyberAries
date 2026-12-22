import React from 'react';
import { Link } from 'react-router-dom';
import { goalHead, goals, sectorHead, sectors } from '../data/needs';
import { NeedTable } from '../components/home/Blocks';
import { Crescent, Page, PageHero, Reveal, Words } from '../components/home/motion';

const WhichAudit = () => (
  <Page>
    <PageHero
      trail={[{ label: 'Which test or audit do I need?' }]}
      title="Which test or audit do you need?"
      lead="Penetration testing, audits, security standards, privacy and investigations. Start with what you want to achieve, or with your type of business."
    />

    <section className="hm-sec">
      <Reveal className="hm-head">
        <h2><Words>Start with what you want to achieve</Words></h2>
        <p>Most clients need more than one of these. We can plan them together to save your team time.</p>
      </Reveal>
      <NeedTable head={goalHead} rows={goals} />
    </section>

    <section className="hm-sec hm-tinted">
      <Reveal className="hm-head">
        <h2><Words>Or start with your type of business</Words></h2>
        <p>These are the usual requirements. We confirm yours when we agree the scope.</p>
      </Reveal>
      <NeedTable head={sectorHead} rows={sectors} />
    </section>

    <Reveal as="section" className="hm-sec hm-end hm-end--long hm-dark">
      <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Still not sure where to start?</Words></h2>
      <p>Tell us what your business does and what is worrying you. We will tell you what is worth testing first, free of charge.</p>
      <Link className="hm-btn" to="/appointment">Book a free 30-minute call</Link>
    </Reveal>
  </Page>
);

export default WhichAudit;
