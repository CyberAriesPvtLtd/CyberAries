import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Crosshair, CloudCog, BadgeCheck, ShieldCheck, Search } from 'lucide-react';
import { serviceCategories } from '../../data/serviceCategories';
import { Page, PageHero, Reveal, Words } from '../../components/home/motion';

// /services: lists every service category.
const icons = {
  'regulatory-audit': Landmark,
  'offensive-security': Crosshair,
  'infrastructure-cloud': CloudCog,
  compliance: BadgeCheck,
  'data-privacy': ShieldCheck,
  'strategic-consulting': Search,
};
const tones = ['b', 'r', '', '', 'o', 'r'];

const ServicesIndex = () => (
  <Page>
    <PageHero
      trail={[{ to: '/', label: 'Home' }, { label: 'Services' }]}
      title="Our services"
      lead="Independent cybersecurity audits, penetration testing and compliance assessments for banks, brokers, insurers and growing businesses. CyberAries is ISO/IEC 27001:2022 certified and a registered system auditor for NSE, BSE, MCX, CDSL and NSDL."
    />

    <section className="hm-sec hm-svc hm-flush">
      <Reveal className="hm-head">
        <h2><Words>Choose a service</Words></h2>
        <p>Pick the area you need help with to see the services available.</p>
      </Reveal>
      <Reveal className="hm-mos" amount={8}>
        {Object.values(serviceCategories).map((category, i) => {
          const Icon = icons[category.slug];
          return (
            <Link key={category.slug} to={`/services/${category.slug}`} className={tones[i]} style={{ '--i': (i % 3) + Math.floor(i / 3) }}>
              <Icon aria-hidden="true" />
              <h3>{category.heading}</h3>
              <p>{category.domains.map((d) => d.title).join(', ')}.</p>
              <span className="hm-go">View services</span>
            </Link>
          );
        })}
      </Reveal>
    </section>
  </Page>
);

export default ServicesIndex;
