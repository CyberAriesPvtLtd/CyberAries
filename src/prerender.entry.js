// Node entry used only by scripts/prerender.js. Never shipped to the browser.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { routes } from './routes';
import { allPages, NOT_FOUND } from './seo/pages';
import { headTags } from './seo/head';
import { reviewedOn, urlFor } from './seo/schema';
import { company, summary } from './seo/company';
import { founders } from './data/founders';
import { faqGroups, faqsByPath } from './data/faqs';
import * as audits from './data/whichAudit';
import * as needs from './data/needs';

export { allPages, NOT_FOUND, headTags, urlFor, reviewedOn, company, summary, founders, faqGroups, faqsByPath, audits, needs };

export const preloadAll = () => Promise.all(routes.map(({ Page }) => Page.preload()));

export const render = (path) => renderToString(
  <StaticRouter location={path}>
    <AppShell />
  </StaticRouter>
);
