import React from 'react';
import { Link } from 'react-router-dom';
import { Page, PageHero } from '../components/home/motion';

const NotFound = () => (
  <Page>
    <PageHero
      title="Page not found"
      lead="This page does not exist or has moved. You can find everything we do on the services page."
    >
      <div className="hm-cta">
        <Link className="hm-btn" to="/services">See all services</Link>
        <Link className="hm-go" to="/">Back to home</Link>
        <Link className="hm-go" to="/contact">Contact us</Link>
      </div>
    </PageHero>
  </Page>
);

export default NotFound;
