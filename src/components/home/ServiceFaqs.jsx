import React from 'react';
import { serviceFaqs } from '../../data/serviceFaqs';
import { Faqs } from './Blocks';

// Added after the page content by App.js on the paths in serviceFaqs.
const ServiceFaqs = ({ path }) => (
  <div className="hm">
    <section className="hm-sec hm-ask-faq">
      <div><h2>Common questions</h2></div>
      <Faqs items={serviceFaqs[path]} />
    </section>
  </div>
);

export default ServiceFaqs;
