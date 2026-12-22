import React from 'react';
import { Link } from 'react-router-dom';
import { faqsByPath } from '../data/faqs';
import { auditGuides, auditSteps, certIn, deliverables, sources } from '../data/auditGuides';
import { Tick } from '../components/home/AuditSheet';
import { Faqs, RuleTable, Sources } from '../components/home/Blocks';
import { Crescent, Page, PageHero, Reveal, Words } from '../components/home/motion';

const Ticks = ({ items }) => <ul className="hm-ticks">{items.map((item, i) => <li key={item}><Tick order={i} />{item}</li>)}</ul>;

// One regulatory audit explained: the short answer, the rules with sources,
// what we check and how it runs. Content is in src/data/auditGuides.js.
const AuditGuide = ({ path }) => {
  const guide = auditGuides[path];
  const { label, title, lead, question, answer, who, checks, tables, sourceKeys, extra, related } = guide;
  return (
    <Page key={path}>
      <PageHero
        trail={[{ to: '/services', label: 'Services' }, { to: '/services/regulatory-audit', label: 'Regulatory audit' }, { to: '/services/regulatory-audit/capital-markets', label: 'Capital markets' }, { label }]}
        title={title}
        lead={lead}
      >
        <Link className="hm-btn" to="/appointment">Book a free 30-minute call</Link>
      </PageHero>

      <section className="hm-sec hm-short">
        <h2>{question}</h2>
        <div className="hm-answer">
          {answer.map((text) => <p key={text}>{text}</p>)}
          <h3>Who it is for</h3>
          <Ticks items={who} />
        </div>
      </section>

      <section className="hm-sec hm-rules">
        {tables.map((table) => <RuleTable key={table.title} {...table} />)}
        <Sources items={[...sourceKeys.map((key) => sources[key]), ...(extra ? [extra] : [])]} />
      </section>

      <section className="hm-sec hm-checks">
        <Reveal className="hm-head">
          <h2><Words>What we check</Words></h2>
          <p>The regulator’s own checklist is always the base. In practice, these are the areas it covers.</p>
        </Reveal>
        <ul>{checks.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </section>

      <Reveal as="section" className="hm-sec hm-run hm-dark">
        <div className="hm-head">
          <h2><Words>How the audit runs</Words></h2>
          <p>Remote or at your office. You always know which step you are in.</p>
        </div>
        <ol>{auditSteps.map(([name, text], i) => <li key={name}><b>Step {i + 1}</b><h3>{name}</h3><p>{text}</p></li>)}</ol>
      </Reveal>

      <section className="hm-sec hm-get">
        <div><h2>What you receive</h2><Ticks items={deliverables} /></div>
        <div>
          <h2>Who signs the report</h2>
          <p>{certIn}</p>
          <p>Exchange and depository system audits are carried out by CyberAries as a registered system auditor.</p>
          <p><Link className="hm-go" to="/credentials">See our credentials</Link></p>
        </div>
      </section>

      <section className="hm-sec hm-ask-faq">
        <div><h2>Common questions</h2></div>
        <Faqs items={faqsByPath[path]} />
      </section>

      <section className="hm-sec">
        <div className="hm-head"><h2>Related pages</h2></div>
        <nav className="hm-related" aria-label="Related pages">{related.map(({ to, label: name }) => <Link key={to} to={to}>{name}</Link>)}</nav>
      </section>

      <Reveal as="section" className="hm-sec hm-end hm-end--long hm-dark">
        <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
        <h2><Words>Tell us your registration and your deadline</Words></h2>
        <p>We will tell you which audit applies, what we need from you and what it costs.</p>
        <Link className="hm-btn" to="/contact">Ask for a quote</Link>
      </Reveal>
    </Page>
  );
};

export default AuditGuide;
