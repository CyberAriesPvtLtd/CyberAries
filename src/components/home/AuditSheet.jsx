import React, { Fragment, useEffect, useRef, useState } from 'react';
import { samplePages } from './homeContent';

export const Tick = ({ order = 0 }) => (
  <svg className="hm-tick" width="30" height="24" viewBox="0 0 30 24" style={{ '--i': order }} aria-hidden="true">
    <path className="hm-pen hm-draw" pathLength="1" d="M3 13c3 2 5 5 6 8C13 13 19 6 27 2" />
  </svg>
);

const Page = ({ page, leaving }) => (
  <div className={`hm-sheet ${leaving ? 'is-leaving' : 'is-current'}`} aria-hidden={leaving || undefined}>
    <div className="hm-shead"><b>{page.name}</b><span>{page.rules}</span></div>
    <table>
      <thead><tr><th scope="col">What we checked</th><th scope="col">What we saw</th><th scope="col">Pass</th></tr></thead>
      <tbody>
        {page.rows.map(([check, result], i) => (i !== page.finding ? (
          <tr key={check}>
            <td>{check}</td><td>{result}</td>
            <td><span className="hm-sr">Yes</span><Tick order={i} /></td>
          </tr>
        ) : (
          <Fragment key={check}>
            <tr className="hm-found">
              <td>{check}</td>
              <td>
                <span className="hm-hit">
                  {result}
                  <svg className="hm-ring" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
                    <path className="hm-pen hm-draw" pathLength="1" d="M158 7C110-3 34 0 11 18c-20 17 6 34 62 38 60 4 116-4 122-24C200 13 150 3 84 5 62 6 44 8 32 12" />
                  </svg>
                </span>
              </td>
              <td><span className="hm-sr">No</span></td>
            </tr>
            <tr className="hm-note">
              <td colSpan="3">
                <p>
                  <svg viewBox="0 0 36 30" aria-hidden="true"><path className="hm-pen hm-draw" pathLength="1" d="M4 2c0 14 8 20 27 19M23 13l9 8-9 7" /></svg>
                  <span>{page.note}</span>
                </p>
              </td>
            </tr>
          </Fragment>
        )))}
      </tbody>
    </table>
    <p className="hm-foot">Sample page, not from a client audit.</p>
  </div>
);

// The hero's audit page. Choosing another kind of firm turns the page and the
// new one is marked up in red pen.
const AuditSheet = () => {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [turned, setTurned] = useState(false);
  const tabs = useRef([]);

  const show = (next) => {
    if (next === current) return;
    setPrevious(current);
    setTurned(true);
    setCurrent(next);
  };

  useEffect(() => {
    if (previous === null) return undefined;
    const timer = setTimeout(() => setPrevious(null), 620);
    return () => clearTimeout(timer);
  }, [previous, current]);

  const onKeyDown = (event) => {
    const last = samplePages.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    show(next);
    tabs.current[next].focus();
  };

  return (
    <div className="hm-desk">
      <p className="hm-ask" id="hm-ask">See a page from an audit like yours</p>
      <div className="hm-pick" role="tablist" aria-labelledby="hm-ask" onKeyDown={onKeyDown}>
        {samplePages.map(({ name }, i) => (
          <button
            key={name} type="button" role="tab" id={`hm-tab-${i}`} aria-controls="hm-page"
            aria-selected={i === current} tabIndex={i === current ? 0 : -1}
            ref={(node) => { tabs.current[i] = node; }} onClick={() => show(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className={`hm-stack${turned ? ' is-turned' : ''}`}>
        <div className="hm-papers" id="hm-page" role="tabpanel" aria-labelledby={`hm-tab-${current}`}>
          <Page key={current} page={samplePages[current]} />
          {previous !== null && <Page key={`leaving-${previous}`} page={samplePages[previous]} leaving />}
        </div>
      </div>
    </div>
  );
};

export default AuditSheet;
