import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import { Reveal, Words, prefersReducedMotion } from './motion';

const initials = (name) => name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

const Testimonials = () => {
  const track = useRef(null);

  // Moves by as many cards as fit, and wraps round at either end.
  const move = (direction) => {
    const node = track.current;
    const card = node.children[1].offsetLeft - node.children[0].offsetLeft;
    const end = node.scrollWidth - node.clientWidth;
    let left = node.scrollLeft + direction * Math.max(1, Math.floor(node.clientWidth / card)) * card;
    if (direction > 0 && node.scrollLeft >= end - 4) left = 0;
    if (direction < 0 && node.scrollLeft <= 4) left = end;
    node.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <Reveal as="section" className="hm-sec hm-tst">
      <div className="hm-head">
        <h2><Words>Hear it from our clients</Words></h2>
        <div>
          <p>From funds, advisers and fintech companies we have audited and tested.</p>
          <div className="hm-arr">
            <button type="button" aria-label="Previous testimonials" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
            <button type="button" aria-label="Next testimonials" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      {/* Focusable so keyboard users can scroll it with the arrow keys. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="hm-car" ref={track} tabIndex={0} role="group" aria-label="Client testimonials">
        {testimonials.map(({ name, role, company, date, rating, text }, i) => (
          <figure key={`${name}-${date}`} style={{ '--i': Math.min(i, 4) }}>
            <blockquote>{text}</blockquote>
            <figcaption>
              <span className="hm-av" aria-hidden="true">{initials(name)}</span>
              <span><b>{name}</b>{role}{company && `, ${company}`}</span>
              <span className="hm-rt">{rating.toFixed(1)}/5<small>{date}</small></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Reveal>
  );
};

export default Testimonials;
