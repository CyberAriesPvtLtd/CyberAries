import React from 'react';
import ReactDOM from 'react-dom/client';
import { matchRoutes } from 'react-router-dom';
import './styles/all';
import App from './App';
import { routes } from './routes';
import reportWebVitals from './reportWebVitals';

const render = () => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  reportWebVitals();
};

// Load the current page's chunk first so the prerendered HTML stays on screen
// until the app is ready to replace it.
const match = matchRoutes(routes, window.location.pathname);
Promise.resolve(match && match[0].route.Page.preload()).then(render, render);
