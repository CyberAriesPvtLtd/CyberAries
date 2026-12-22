import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { serviceCategories } from '../../data/serviceCategories';
import { Page, PageHero, Reveal, Words } from '../../components/home/motion';

// Service category page, for example /services/offensive-security.
// All copy comes from src/data/serviceCategories.js, so adding a category or a
// solution domain there needs no change here.
const tones = ['b', 'r', 'o'];

const ServiceCategoryPage = ({ categorySlug: categorySlugProp }) => {
  const params = useParams();
  const category = serviceCategories[categorySlugProp || params.categorySlug];

  if (!category) {
    return <Navigate to="/services" replace />;
  }

  return (
    <Page key={category.slug}>
      <PageHero
        trail={[{ to: '/', label: 'Home' }, { to: '/services', label: 'Services' }, { label: category.heading }]}
        title={category.heading}
        lead={category.intro}
      />

      <section className="hm-sec hm-svc hm-flush">
        <Reveal className="hm-head">
          <h2><Words>Choose your domain</Words></h2>
          <p>
            Select the domain relevant to your organization to explore the {category.heading.toLowerCase()} services available.
          </p>
        </Reveal>
        <Reveal className={`hm-mos hm-mos--${category.domains.length}`} amount={8}>
          {category.domains.map((domain, i) => (
            <Link key={domain.slug} to={`/services/${category.slug}/${domain.slug}`} className={tones[i % 3]} style={{ '--i': i }}>
              <domain.icon aria-hidden="true" />
              <h3>{domain.title}</h3>
              <p>{domain.description}</p>
              <span className="hm-go">View services</span>
            </Link>
          ))}
        </Reveal>
      </section>
    </Page>
  );
};

export default ServiceCategoryPage;
