// Node entry used only by scripts/prerender.js. Never shipped to the browser.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { routes } from './routes';
import { allPages, NOT_FOUND } from './seo/pages';
import { headTags } from './seo/head';
import { urlFor } from './seo/schema';
import { company, summary } from './seo/company';
import { founders } from './data/founders';

export { allPages, NOT_FOUND, headTags, urlFor, company, summary, founders };

export const preloadAll = () => Promise.all(routes.map(({ Page }) => Page.preload()));

export const render = (path) => renderToString(
  <StaticRouter location={path}>
    <AppShell />
  </StaticRouter>
);
