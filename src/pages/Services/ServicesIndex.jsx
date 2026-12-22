import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Crosshair, CloudCog, BadgeCheck, ShieldCheck, Search } from 'lucide-react';
import { serviceCategories } from '../../data/serviceCategories';

// /services: lists every service category. Uses the same markup and styles as
// ServiceCategoryPage so the hub and category pages look identical.
const icons = {
  'regulatory-audit': Landmark,
  'offensive-security': Crosshair,
  'infrastructure-cloud': CloudCog,
  compliance: BadgeCheck,
  'data-privacy': ShieldCheck,
  'strategic-consulting': Search,
};

const ServicesIndex = () => (
  <div className="service-arch-page">
    <section className="service-arch-hero">
      <div className="container service-arch-hero-content">
        <Link to="/" className="service-arch-breadcrumb">
          Home <span>/</span> <span className="current">Services</span>
        </Link>
        <h1 className="service-arch-title">Our Services</h1>
        <p className="service-arch-description">
          Independent cybersecurity audits, penetration testing and compliance assessments for banks, brokers,
          insurers and growing businesses. CyberAries is ISO/IEC 27001:2022 certified and a registered system
          auditor for NSE, BSE, MCX, CDSL and NSDL.
        </p>
      </div>
    </section>

    <section className="services">
      <div className="container">
        <div className="section-header">
          <div className="section-subtitle">Service Categories</div>
          <h2 className="section-title">Choose a Service</h2>
          <p className="section-description">Pick the area you need help with to see the services available.</p>
        </div>
        <div className="services-grid">
          {Object.values(serviceCategories).map((category) => {
            const Icon = icons[category.slug];
            return (
              <div className="service-card" key={category.slug}>
                <div className="service-card-inner">
                  <div className="service-card-header">
                    <div className="service-icon-wrapper">
                      <div className="service-icon"><Icon size={30} strokeWidth={2} /></div>
                    </div>
                    <h3 className="service-title">{category.heading}</h3>
                  </div>
                  <p className="service-description" style={{ marginBottom: 20 }}>{category.domains.map((d) => d.title).join(', ')}.</p>
                  <Link to={`/services/${category.slug}`} className="service-arch-card-btn">
                    View Services
                    <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  </div>
);

export default ServicesIndex;
