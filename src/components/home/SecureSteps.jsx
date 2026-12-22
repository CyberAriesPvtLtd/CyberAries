import React, { useEffect, useRef, useState } from 'react';
import { Reveal, Words } from './motion';
import { steps } from './homeContent';

const arcs = [
  'M206 24A176 176 0 0 1 376 194',
  'M376 206A176 176 0 0 1 206 376',
  'M194 376A176 176 0 0 1 24 206',
  'M24 194A176 176 0 0 1 194 24',
];

// Four steps around a ring. The ring fills as the section scrolls past, until
// the visitor picks a step; from then on it stays where they put it.
const SecureSteps = () => {
  const [active, setActive] = useState(0);
  const picked = useRef(false);
  const wheel = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = wheel.current.getBoundingClientRect();
      const middle = (box.top + box.height / 2) / window.innerHeight;
      // Runs from step 1 with the ring low on the screen to step 4 near the top.
      const progress = (0.72 - middle) / 0.42;
      setActive(Math.max(0, Math.min(steps.length - 1, Math.floor(progress * steps.length))));
    };
    const onScroll = () => { if (!picked.current && !frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  const pick = (i) => { picked.current = true; setActive(i); };

  return (
    <Reveal as="section" className="hm-sec hm-how">
      <div className="hm-wheel" ref={wheel}>
        <svg viewBox="0 0 400 400" aria-hidden="true">
          {arcs.map((d) => <path key={d} d={d} />)}
          {arcs.map((d, i) => <path key={`${d}-fill`} className={`hm-fill${i <= active ? ' on' : ''}`} pathLength="1" d={d} />)}
        </svg>
        <div className="hm-mid">
          <div className="hm-mid-text" key={active}><b>{steps[active].status}</b>{steps[active].detail}</div>
        </div>
      </div>
      <div>
        <h2><Words>How we secure your business</Words></h2>
        <p className="hm-in">Follow one finding through all four steps, from first look to final report.</p>
        <ol className="hm-steps">
          {steps.map((step, i) => (
            <li key={step.title} className={i === active ? 'on' : undefined}>
              <h3><button type="button" aria-expanded={i === active} aria-controls={`hm-step-${i}`} onClick={() => pick(i)}><i>{i + 1}</i>{step.title}</button></h3>
              <div className="hm-step-body" id={`hm-step-${i}`}><p>{step.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
};

export default SecureSteps;
