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

// Type of firm, the rules, what they ask for and where to read more.
export const FirmTable = ({ firms }) => (
  <table className="hm-firms">
    <thead><tr><th scope="col">If you are a</th><th scope="col">Rules</th><th scope="col">What you usually need</th></tr></thead>
    <tbody>
      {firms.map(({ id, firm, rules, need, links }) => (
        <tr key={id} id={id}>
          <th scope="row">{firm}</th>
          <td data-label="Rules">{rules}</td>
          <td data-label="What you usually need">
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
