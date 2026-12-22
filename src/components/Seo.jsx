import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPage } from '../seo/pages';
import { headTags } from '../seo/head';

// Keeps <head> in step with the current route. Every managed tag carries
// data-seo; the prerendered HTML uses the same marker, so tags are replaced
// rather than duplicated.
const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, tags, schema } = headTags(getPage(pathname));
    document.title = title;
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());

    const append = (name, attrs, text) => {
      const el = document.createElement(name);
      Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
      el.setAttribute('data-seo', '');
      if (text) el.textContent = text;
      document.head.appendChild(el);
    };
    tags.forEach(([name, attrs]) => append(name, attrs));
    if (schema) append('script', { type: 'application/ld+json' }, JSON.stringify(schema));
  }, [pathname]);

  return null;
};

export default Seo;
