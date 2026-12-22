import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { solutionDomains } from '../../data/solutionDomains';
import { Page, PageHero, Reveal, Words } from '../../components/home/motion';

// Solution domain page, for example /services/offensive-security/code-security.
// All copy comes from src/data/solutionDomains.js; each row links to the
// existing page for that service.
const SolutionDomainPage = ({ categorySlug: categorySlugProp, domainSlug: domainSlugProp }) => {
  const params = useParams();
  const categorySlug = categorySlugProp || params.categorySlug;
  const domainSlug = domainSlugProp || params.domainSlug;
  const domain = solutionDomains[`${categorySlug}/${domainSlug}`];

  if (!domain) {
    return <Navigate to={`/services/${categorySlug}`} replace />;
  }

  return (
    <Page key={`${categorySlug}/${domainSlug}`}>
      <PageHero
        trail={[
          { to: '/services', label: 'Services' },
          { to: `/services/${domain.categorySlug}`, label: domain.categoryLabel },
          { label: domain.heading },
        ]}
        title={domain.heading}
        lead={domain.intro}
      />

      <section className="hm-sec">
        <Reveal className="hm-head">
          <h2><Words>{`${domain.heading} services`}</Words></h2>
          <p>
            Explore our {domain.heading.toLowerCase()} audit services and find the one that fits your regulatory obligations.
          </p>
        </Reveal>
        <Reveal as="ul" className="hm-list" amount={8}>
          {domain.services.map((service, i) => (
            <li key={service.title} style={{ '--i': i }}>
              <Link to={service.link}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="hm-go">Know more</span>
              </Link>
            </li>
          ))}
        </Reveal>
      </section>
    </Page>
  );
};

export default SolutionDomainPage;
