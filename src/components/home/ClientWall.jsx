import React, { useState } from 'react';
import { clients } from '../../data/clients';
import { Reveal, Words } from './motion';

const ClientWall = () => {
  const [all, setAll] = useState(false);
  return (
    <Reveal as="section" className="hm-sec hm-cl" amount={12}>
      <div className="hm-head">
        <h2><Words>Leading enterprises trust CyberAries</Words></h2>
        <p>Venture funds, merchant bankers, trustees, wealth managers and fintech companies.</p>
      </div>
      <ul className={`hm-wall${all ? ' all' : ''}`} id="hm-clients">
        {clients.map(({ id, name, logo, background }, i) => (
          <li key={id} style={{ background, '--i': (i % 6) + Math.floor((i % 24) / 6) }}>
            {logo ? <img src={logo} alt={name} loading="lazy" /> : <span>{name}</span>}
          </li>
        ))}
      </ul>
      <button type="button" className="hm-more" aria-expanded={all} aria-controls="hm-clients" onClick={() => setAll(!all)}>
        {all ? 'Show fewer' : `Show all ${clients.length} clients`}
      </button>
    </Reveal>
  );
};

export default ClientWall;
