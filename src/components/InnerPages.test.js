import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import About from './about';
import Contact from './contact';
import ServicesIndex from '../pages/Services/ServicesIndex';
import SolutionDomainPage from '../pages/Services/SolutionDomainPage';
import { founders } from '../data/founders';
import { serviceCategories } from '../data/serviceCategories';
import { solutionDomains } from '../data/solutionDomains';

jest.mock('react-router-dom', () => {
  const { createElement } = require('react');
  return {
    Link: ({ to, children, ...rest }) => createElement('a', { href: to, ...rest }, children),
    Navigate: () => null,
    useParams: () => ({}),
  };
}, { virtual: true });

const hrefs = (container) => [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
const send = () => fireEvent.submit(document.querySelector('.hm-form'));

afterEach(() => { delete global.fetch; });

test('About shows both founders', () => {
  render(<About />);
  founders.forEach(({ name }) => expect(screen.getByRole('heading', { name })).toBeTruthy());
});

test('Services links to every category', () => {
  const { container } = render(<ServicesIndex />);
  Object.keys(serviceCategories).forEach((slug) => expect(hrefs(container)).toContain(`/services/${slug}`));
});

test('every service area page links to all its services', () => {
  Object.entries(solutionDomains).forEach(([key, { services }]) => {
    const [categorySlug, domainSlug] = key.split('/');
    const { container, unmount } = render(<SolutionDomainPage categorySlug={categorySlug} domainSlug={domainSlug} />);
    services.forEach(({ link }) => expect(hrefs(container)).toContain(link));
    unmount();
  });
});

test('the contact form confirms once the enquiry is sent', async () => {
  global.fetch = jest.fn(() => Promise.resolve({ ok: true }));
  render(<Contact />);
  send();
  const heading = await screen.findByRole('heading', { name: 'Request received' });
  expect(document.activeElement).toBe(heading);
  expect([...global.fetch.mock.calls[0][1].body.keys()]).toEqual(
    expect.arrayContaining(['name', 'email', 'company', 'phone', 'service', 'timeline', 'message']),
  );
});

test('the contact form stays open and says so when sending fails', async () => {
  global.fetch = jest.fn(() => Promise.reject(new Error('offline')));
  render(<Contact />);
  send();
  expect((await screen.findByRole('alert')).textContent).toMatch(/That didn't send/);
  expect(document.querySelector('.hm-form')).toBeTruthy();
});
