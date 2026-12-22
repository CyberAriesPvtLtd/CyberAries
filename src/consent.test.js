import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';

jest.mock('react-router-dom', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}));

const trackers = () => [...document.querySelectorAll('script[src]')]
  .map((s) => new URL(s.src).hostname)
  .filter((host) => /googletagmanager|clarity|licdn/.test(host));

// consent.js remembers whether it has loaded the tools, so each test needs a
// fresh copy of it and of the component that uses it.
const mount = () => {
  let CookieConsent;
  let consent;
  jest.isolateModules(() => {
    jest.doMock('react', () => React);
    consent = require('./consent');
    CookieConsent = require('./components/CookieConsent').default;
  });
  render(<CookieConsent />);
  return consent;
};

beforeEach(() => {
  window.localStorage.clear();
  document.head.innerHTML = '';
});

test('asks first and loads nothing until accepted', () => {
  mount();
  expect(screen.getByRole('button', { name: 'Accept' })).toBeInTheDocument();
  expect(trackers()).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'Accept' }));
  expect(trackers().sort()).toEqual(['snap.licdn.com', 'www.clarity.ms', 'www.googletagmanager.com']);
  expect(screen.queryByRole('button', { name: 'Accept' })).toBeNull();
});

test('rejecting loads nothing and is remembered', () => {
  const consent = mount();
  fireEvent.click(screen.getByRole('button', { name: 'Reject' }));
  expect(trackers()).toEqual([]);
  expect(consent.getChoice()).toBe('rejected');
});

test('a returning visitor is not asked again but can reopen the notice', () => {
  window.localStorage.setItem('cyberaries-cookie-choice', 'rejected');
  const consent = mount();
  expect(screen.queryByRole('button', { name: 'Accept' })).toBeNull();
  act(() => consent.openCookieSettings());
  expect(screen.getByRole('button', { name: 'Accept' })).toBeInTheDocument();
  expect(trackers()).toEqual([]);
});
