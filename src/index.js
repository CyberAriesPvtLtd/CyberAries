import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { matchRoutes } from 'react-router-dom';
import './styles/all';
import App from './App';
import { routes } from './routes';
import reportWebVitals from './reportWebVitals';

// Load the current page's chunk first so the prerendered HTML stays on screen
// until the app is ready to take it over.
const match = matchRoutes(routes, window.location.pathname);
const route = match && match[0].route;

// React takes over the prerendered HTML as it stands. It draws the page itself
// when there is none (npm start) or when the page asks for a redraw.
const render = () => {
  const root = document.getElementById('root');
  const app = <React.StrictMode><App /></React.StrictMode>;
  if (root.firstElementChild && !(route && route.redraw)) hydrateRoot(root, app);
  else createRoot(root).render(app);
  reportWebVitals();
};

// Prerendered pages carry only the CSS they need and preload the rest. Apply the
// whole stylesheet first, because menus, notices and other pages rely on it.
const siteCss = () => new Promise((resolve) => {
  const preload = document.querySelector('link[data-site-css]');
  if (!preload) { resolve(); return; }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = preload.href;
  link.onload = resolve;
  link.onerror = resolve;
  document.head.appendChild(link);
});

// Let the browser show the prerendered page before starting the app. The timer
// covers background tabs, where animation frames do not run.
const firstPaint = () => new Promise((resolve) => {
  requestAnimationFrame(() => setTimeout(resolve, 0));
  setTimeout(resolve, 300);
});

Promise.all([route && route.Page.preload(), siteCss(), firstPaint()]).then(render, render);
