import { routes } from '../routes';
import { allPages, getPage, NOT_FOUND } from './pages';
import { buildSchema } from './schema';
import { headTags } from './head';

const staticRoutes = routes.map((r) => r.path).filter((path) => path !== '*' && !path.includes(':'));

test('every route has a metadata entry', () => {
  expect(staticRoutes.filter((path) => getPage(path) === NOT_FOUND)).toEqual([]);
});

test('every metadata entry has a route', () => {
  const patterns = routes.filter((r) => r.path !== '*').map((r) => new RegExp(`^${r.path.replace(/:\w+/g, '[^/]+')}$`));
  expect(allPages.filter((page) => !patterns.some((re) => re.test(page.path))).map((p) => p.path)).toEqual([]);
});

test('titles and descriptions are unique and fit in search results', () => {
  const titles = allPages.map((p) => p.title);
  const descriptions = allPages.map((p) => p.description);
  expect(new Set(titles).size).toBe(titles.length);
  expect(new Set(descriptions).size).toBe(descriptions.length);
  expect(titles.filter((t) => t.length > 65)).toEqual([]);
  expect(descriptions.filter((d) => d.length > 165)).toEqual([]);
});

test('noindex pages have no canonical and no structured data', () => {
  allPages.filter((p) => p.noindex).forEach((page) => {
    expect(buildSchema(page)).toBeNull();
    expect(headTags(page).tags.some(([, attrs]) => attrs.rel === 'canonical')).toBe(false);
  });
});

test('structured data never claims ratings or CERT-In empanelment', () => {
  const text = JSON.stringify(allPages.map(buildSchema));
  expect(text).not.toMatch(/aggregateRating|"Review"/);
  expect(text).not.toMatch(/CyberAries is (a )?CERT-In/i);
});
