import React from 'react';
import { founders } from '../data/founders';
import { Reveal, Words } from './home/motion';

const Founders = () => (
  <Reveal as="section" className="hm-sec hm-founders" amount={10} aria-labelledby="founders-title">
    <h2 id="founders-title"><Words>Meet the founders</Words></h2>
    <div className="hm-people">
      {founders.map((person, i) => (
        <article key={person.name} style={{ '--i': i }}>
          <span className="hm-initials" aria-hidden="true">{person.initials}</span>
          <h3>{person.name}</h3>
          <p className="hm-role">{person.role}</p>
          <p>{person.bio}</p>
          <dl>
            <div><dt>Previously</dt><dd>{person.previously}</dd></div>
            <div><dt>{person.listLabel}</dt><dd>{person.list.join(', ')}</dd></div>
          </dl>
          {person.linkedin && (
            <a className="hm-go" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>
              LinkedIn
            </a>
          )}
        </article>
      ))}
    </div>
  </Reveal>
);

export default Founders;
