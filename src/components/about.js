import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Handshake, Settings2, ShieldCheck, Target, Users } from 'lucide-react';
import Founders from './Founders';
import { Tick } from './home/AuditSheet';
import { CountUp, Crescent, Page, PageHero, Reveal, Words } from './home/motion';

const strengths = [
  { icon: ShieldCheck, title: 'Proactive security approach', text: 'We identify and address risk before it becomes an incident, building defenses around what could happen, not just what already has.' },
  { icon: Users, title: 'Experienced security professionals', text: 'Our team brings years of hands-on security expertise across industries, so every recommendation is grounded in real-world practice.' },
  { icon: Settings2, title: 'Tailored business solutions', text: 'We take time to understand your business before proposing a single solution, so every strategy fits how you actually operate.' },
  { icon: Handshake, title: 'Long-term security partnership', text: 'Security is never static. We stay engaged well beyond onboarding, adapting alongside your business as new threats emerge.' },
];

const About = () => (
  <Page>
    <PageHero
      title="Building trust through proactive cybersecurity"
      lead="CyberAries exists to help organizations stay ahead of threats, not react to them. We pair deep technical expertise with continuous monitoring and risk-led strategy, so security becomes a foundation your business can grow on."
    >
      <ul className="hm-facts">
        <li><Tick order={0} />Enterprise security</li>
        <li><Tick order={1} />Risk and compliance</li>
        <li><Tick order={2} />Continuous protection</li>
      </ul>
      <div className="hm-cta"><Link className="hm-btn" to="/contact">Contact us</Link></div>
    </PageHero>

    <Reveal as="section" className="hm-sec hm-story">
      <div className="hm-photo">
        <img src="/assets/experience.webp" alt="Cybersecurity expertise" />
        <p><CountUp value={10} suffix="+" />Years of experience</p>
      </div>
      <div className="hm-tell">
        <h2><Words>Driven by trust. Built for security.</Words></h2>
        <p>
          CyberAries was founded on a simple belief: businesses shouldn't have to choose between growth and security.
          Too many organizations only think about cybersecurity after a breach has already happened, so we built our
          company around getting ahead of that moment instead of responding to it.
        </p>
        <p>
          Every engagement is guided by the same principle: understand the real risk first, then build defenses that
          hold up under pressure, not just on paper. That commitment has shaped how we work with every client, and it's
          the same standard we hold ourselves to as threats continue to evolve.
        </p>
        <p>
          CyberAries is ISO/IEC 27001:2022 certified and a registered system auditor for NSE, BSE, MCX, CDSL and NSDL.
        </p>
        <Link className="hm-btn" to="/contact">Start for free</Link>
      </div>
    </Reveal>

    <Reveal as="section" className="hm-sec hm-why hm-why--four">
      <h2><Words>Why organizations trust CyberAries</Words></h2>
      <ul>
        {strengths.map(({ icon: Icon, title, text }, i) => (
          <li key={title} style={{ '--i': i }}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ul>
    </Reveal>

    <Reveal as="section" className="hm-mv hm-dark" aria-label="Mission and vision">
      <div style={{ '--i': 0 }}>
        <Target aria-hidden="true" />
        <h2>Our mission</h2>
        <p>
          To help organizations operate with confidence by making strong security practical, not just theoretical. We
          focus on real risk, clear communication, and defenses that hold up under actual pressure, not just in a report.
        </p>
        <p className="hm-sign">Today: practical security</p>
      </div>
      <div style={{ '--i': 1 }}>
        <Compass aria-hidden="true" />
        <h2>Our vision</h2>
        <p>
          To become the security partner organizations turn to first, not after something goes wrong. We're building
          toward a future where proactive protection is the standard, not the exception.
        </p>
        <p className="hm-sign">Next: future-ready protection</p>
      </div>
    </Reveal>

    <Founders />

    <Reveal as="section" className="hm-sec hm-end hm-end--long hm-dark">
      <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Ready to strengthen your cybersecurity strategy?</Words></h2>
      <p>
        Whether you're looking to strengthen your security posture, improve compliance, or proactively defend your
        business against evolving cyber threats, CyberAries is here to help. Let's build a secure and resilient digital
        future together.
      </p>
      <Link className="hm-btn" to="/appointment">Schedule free consultation</Link>
    </Reveal>
  </Page>
);

export default About;
