import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

// Blocks shared by Home and the audit guide pages.

export const Faqs = ({ items }) => (
  <div className="hm-faqs">
    {items.map(({ q, a }) => (
      <details key={q}>
        <summary><h3>{q}</h3><Plus aria-hidden="true" /></summary>
        <p>{a}</p>
      </details>
    ))}
  </div>
);

// A goal or type of firm, what applies, and where to read more.
export const NeedTable = ({ head, rows }) => (
  <table className="hm-firms">
    <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
    <tbody>
      {rows.map(({ id, title, by, need, links }) => (
        <tr key={id} id={id}>
          <th scope="row">{title}</th>
          <td data-label={head[1]}>{by}</td>
          <td data-label={head[2]}>
            {need}
            <span className="hm-firm-links">{links.map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}</span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export const RuleTable = ({ title, intro, head, rows, note }) => (
  <section className="hm-rule">
    <div><h3>{title}</h3><p>{intro}</p></div>
    <div>
      <table>
        <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}><th scope="row">{first}</th>{rest.map((cell, i) => <td key={head[i + 1]} data-label={head[i + 1]}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
      {note && <p className="hm-rule-note">{note}</p>}
    </div>
  </section>
);

export const Sources = ({ items, children }) => (
  <aside className="hm-sources" aria-label="Sources">
    <h3>Where this comes from</h3>
    <ul>{items.map(({ label, url }) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
    <p>{children || 'Read in December 2026. Rules change, so we confirm what applies to you when we scope the audit.'}</p>
  </aside>
);
