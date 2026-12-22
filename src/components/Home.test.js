import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Home from './Home';
import { categories, services } from './home/homeContent';
import { clients } from '../data/clients';
import { goals, sectors } from '../data/needs';
import { sebiFirms } from '../data/whichAudit';
import { testimonials } from '../data/testimonials';
import { serviceCategories } from '../data/serviceCategories';
import { solutionDomains } from '../data/solutionDomains';
import { routes } from '../routes';

jest.mock('react-router-dom', () => {
  const { createElement } = require('react');
  return { Link: ({ to, children, ...rest }) => createElement('a', { href: to, ...rest }, children) };
}, { virtual: true });

const show = () => render(<Home />);

test('category counts match the services listed on the site', () => {
  categories.forEach(({ slug, count }) => {
    const total = serviceCategories[slug].domains
      .reduce((sum, domain) => sum + solutionDomains[`${slug}/${domain.slug}`].services.length, 0);
    expect([slug, count]).toEqual([slug, total]);
  });
});

test('every link on the page goes to a real route', () => {
  const targets = [...services.map((s) => s.to), ...[...goals, ...sectors, ...sebiFirms].flatMap((f) => f.links.map((l) => l.to)), ...categories.map((c) => `/services/${c.slug}`), '/contact'];
  const paths = routes.map((route) => route.path);
  targets.forEach((to) => expect(paths).toContain(to));
});

test('shows every client and testimonial', () => {
  const { container } = show();
  expect(container.querySelectorAll('.hm-logos img, .hm-wall-names li')).toHaveLength(clients.length);
  expect(new Set(clients.map((c) => c.id)).size).toBe(46);
  expect(container.querySelectorAll('.hm-car figure')).toHaveLength(testimonials.length);
  expect(testimonials).toHaveLength(26);
});

test('choosing a type of firm shows its audit page', () => {
  show();
  fireEvent.click(screen.getByRole('tab', { name: 'Insurer' }));
  expect(screen.getByRole('tab', { name: 'Insurer' })).toHaveAttribute('aria-selected', 'true');
  expect(within(screen.getByRole('tabpanel')).getByText('Agent portal session')).toBeInTheDocument();
});

test('choosing a step opens it', () => {
  show();
  fireEvent.click(screen.getByRole('button', { name: /Fix and retest/ }));
  expect(screen.getByRole('button', { name: /Fix and retest/ })).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Old access removed and checked again')).toBeInTheDocument();
});
