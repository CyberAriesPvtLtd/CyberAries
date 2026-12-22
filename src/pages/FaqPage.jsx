import React from 'react';
import { Link } from 'react-router-dom';
import { faqGroups } from '../data/faqs';
import { Faqs } from '../components/home/Blocks';
import { Crescent, Page, PageHero, Reveal, Words } from '../components/home/motion';

const FaqPage = () => (
  <Page>
    <PageHero
      trail={[{ label: 'Questions' }]}
      title="Straight answers about cyber audits"
      lead="What applies to you, how often, who signs the report and what happens after it."
    />
    {faqGroups.map(({ title, items }, i) => (
      <section key={title} className={`hm-sec hm-ask-faq${i % 2 ? '' : ' hm-ask-faq--plain'}`}>
        <div><h2>{title}</h2></div>
        <Faqs items={items} />
      </section>
    ))}
    <Reveal as="section" className="hm-sec hm-end hm-end--long hm-dark">
      <Crescent id="hm-moon-end" from="#ff2b43" via="#b80c23" to="#4a0611" />
      <h2><Words>Ask us the one that is not here</Words></h2>
      <p>Send us your question and we will reply by email or phone.</p>
      <Link className="hm-btn" to="/contact">Contact us</Link>
    </Reveal>
  </Page>
);

export default FaqPage;
