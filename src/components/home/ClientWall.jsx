import React from 'react';
import { clients } from '../../data/clients';
import { Reveal, Words } from './motion';

const withLogo = clients.filter(({ logo }) => logo);
const nameOnly = clients.filter(({ logo }) => !logo);

// The last cell fills whatever is left of the final row at 6, 5 or 3 columns.
const lastCell = Object.fromEntries([6, 5, 3].map((cols) => [`--from-${cols}`, (withLogo.length % cols) + 1]));

const ClientWall = () => (
  <Reveal as="section" className="hm-sec hm-cl" amount={12}>
    <div className="hm-head">
      <h2><Words>Leading enterprises trust CyberAries</Words></h2>
      <p>Venture funds, merchant bankers, trustees, wealth managers and fintech companies.</p>
    </div>
    <div className="hm-wall">
      <ul className="hm-logos">
        {withLogo.map(({ id, name, logo, background }, i) => (
          <li key={id} style={{ background, '--i': (i % 6) + Math.floor(i / 6) }}><img src={logo} alt={name} loading="lazy" /></li>
        ))}
        <li className="hm-logos-end" style={lastCell}><b>100+</b><span>clients in all, including the names below</span></li>
      </ul>
      <ul className="hm-wall-names" aria-label="More clients">
        {nameOnly.map(({ id, name }) => <li key={id}>{name}</li>)}
      </ul>
    </div>
  </Reveal>
);

export default ClientWall;
