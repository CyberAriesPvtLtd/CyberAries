import React from 'react';
import { founders } from '../data/founders';

const Founders = () => (
  <section className="founders" aria-labelledby="founders-title">
    <div className="founders-header">
      <span className="founders-tag">LEADERSHIP</span>
      <h2 id="founders-title">Meet the Founders</h2>
    </div>

    <div className="founders-grid">
      {founders.map((person) => (
        <article className="founder-card" key={person.name}>
          <div className="founder-top">
            <span className="founder-avatar" aria-hidden="true">{person.initials}</span>
            <div>
              <h3>{person.name}</h3>
              <p className="founder-role">{person.role}</p>
            </div>
          </div>
          <p className="founder-previous"><span>Previously</span>{person.previously}</p>
          <p className="founder-bio">{person.bio}</p>
          <p className="founder-list-label">{person.listLabel}</p>
          <ul className="founder-list">
            {person.list.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="founder-link-row">
            {person.linkedin && (
              <a className="founder-link" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`}>
                <i className="fab fa-linkedin" aria-hidden="true"></i> LinkedIn
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Founders;
