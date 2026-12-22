import React, { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Page shell and motion helpers for the black and red pages. The prerendered HTML shows every section
// in its finished state; nothing is hidden until this code is running, so the
// page reads correctly without JavaScript.

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// On a direct visit the prerendered hero is already on screen with its entrance
// under way when React replaces it. This finds when that entrance began, so the
// new copy can carry on from the same point instead of starting again. Later
// pages in the same visit play their entrance from the beginning.
let firstPage = true;
const introStart = () => {
  if (!firstPage || typeof document === 'undefined') return null;
  return document.querySelector('.hm-hero .hm-moon svg')?.getAnimations?.()[0]?.startTime ?? null;
};

export const Page = ({ children }) => {
  const [start] = useState(introStart);
  const [animated, setAnimated] = useState(false);
  const main = useRef(null);

  useLayoutEffect(() => {
    firstPage = false;
    if (start !== null) main.current.style.setProperty('--intro', `${Math.round(start - document.timeline.currentTime)}ms`);
    setAnimated(true);
  }, [start]);

  return <main className={`hm${animated ? ' hm-animated' : ''}`} ref={main}>{children}</main>;
};

const InViewContext = createContext(true);

// True from the first time the element scrolls into view.
const useSeen = (ref, amount) => {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect(); }
    }, { rootMargin: `0px 0px -${amount}% 0px` });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, amount]);
  return seen;
};

// A block whose entrance plays once, when it scrolls into view. Its CSS
// animates between the plain class and the class plus "is-in".
export const Reveal = ({ as: Tag = 'div', className = '', amount = 18, children, ...rest }) => {
  const ref = useRef(null);
  const seen = useSeen(ref, amount);
  return (
    <Tag ref={ref} className={`${className} hm-reveal${seen ? ' is-in' : ''}`} {...rest}>
      <InViewContext.Provider value={seen}>{children}</InViewContext.Provider>
    </Tag>
  );
};

// Splits a line into words that rise into place one after another.
export const Words = ({ children }) => children.split(' ').map((word, i) => (
  <React.Fragment key={`${word}-${i}`}>
    {i > 0 && ' '}
    <span className="hm-word"><span style={{ '--i': i }}>{word}</span></span>
  </React.Fragment>
));

// Counts up to `value` when its section comes into view. The final figure
// stays in the page for search engines and screen readers and holds the width.
export const CountUp = ({ value, suffix = '' }) => {
  const seen = useContext(InViewContext);
  const [count, setCount] = useState(null);

  useLayoutEffect(() => { if (!prefersReducedMotion()) setCount(0); }, []);
  useEffect(() => {
    if (!seen || prefersReducedMotion()) return undefined;
    const duration = 1800;
    let start; let frame;
    const tick = (now) => {
      start = start ?? now;
      const t = Math.min((now - start) / duration, 1);
      setCount(t < 1 ? Math.round(value * (1 - (1 - t) ** 4)) : null);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, value]);

  const running = count !== null;
  return (
    <b className="hm-count">
      <span className={running ? 'hm-count-hold' : undefined}>{value.toLocaleString('en-IN')}{suffix}</span>
      {running && <span className="hm-count-run" aria-hidden="true">{count.toLocaleString('en-IN')}{suffix}</span>}
    </b>
  );
};

// The crescent from the logo. It swings in, then turns gently with the scroll.
export const Crescent = ({ id, from, via, to }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const node = ref.current;
    let frame = 0; let angle = null; let visible = false;
    const target = () => {
      const box = node.parentElement.getBoundingClientRect();
      return ((box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight) * -16;
    };
    // Ease towards the target each frame so wheel steps look smooth.
    const step = () => {
      const goal = target();
      angle = angle === null ? goal : angle + (goal - angle) * 0.09;
      node.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      frame = visible && Math.abs(goal - angle) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (visible && !frame) frame = requestAnimationFrame(step); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    observer.observe(node.parentElement);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    };
  }, []);

  return (
    <div className="hm-moon" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 600 600">
        <defs>
          <linearGradient id={id} x1=".1" y1="0" x2=".7" y2="1">
            <stop offset="0" stopColor={from} /><stop offset=".55" stopColor={via} /><stop offset="1" stopColor={to} />
          </linearGradient>
        </defs>
        <path fill={`url(#${id})`} d="M470 60A290 290 0 1 0 540 470 250 250 0 1 1 470 60Z" />
        <path fill={`url(#${id})`} opacity=".55" d="M452 132A212 212 0 1 0 508 428 188 188 0 1 1 452 132Z" />
      </svg>
    </div>
  );
};

// Opening section of every page except Home.
export const PageHero = ({ trail = [], title, lead, children }) => (
  <section className="hm-hero hm-page-hero">
    <Crescent id="hm-moon-page" from="#ff2b43" via="#b80c23" to="#4a0611" />
    <div>
      {trail.length > 0 && (
        <nav className="hm-trail" aria-label="Breadcrumb">
          <ol>
            {trail.map(({ to, label }) => <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}
          </ol>
        </nav>
      )}
      <h1><Words>{title}</Words></h1>
      <p className="hm-lead">{lead}</p>
      {children}
    </div>
  </section>
);
