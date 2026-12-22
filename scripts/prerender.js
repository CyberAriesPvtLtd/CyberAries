// Runs after `react-scripts build`. Writes a finished HTML file for every page
// in src/seo/pages.js, plus 404.html, sitemap.xml and llms.txt.
//
// Why: without this every URL returns the same empty page until JavaScript
// runs. Most AI crawlers and link previews never run it, so they saw nothing.
process.env.NODE_ENV = 'production';
process.env.BABEL_ENV = 'production';

const fs = require('fs');
const os = require('os');
const path = require('path');
const webpack = require('webpack');
const paths = require('react-scripts/config/paths');
const createConfig = require('react-scripts/config/webpack.config');

const buildDir = paths.appBuild;
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cyberaries-prerender-'));

// Reuse the app's own webpack config so image URLs and hashes match the build.
const config = createConfig('production');
config.entry = path.resolve(__dirname, '../src/prerender.entry.js');
config.target = 'node';
config.devtool = false;
config.cache = false;
config.output = { ...config.output, path: outDir, filename: 'server.js', library: { type: 'commonjs2' } };
config.optimization = { minimize: false };
const drop = ['HtmlWebpackPlugin', 'InlineChunkHtmlPlugin', 'InterpolateHtmlPlugin', 'WebpackManifestPlugin', 'ESLintWebpackPlugin', 'GenerateSW'];
config.plugins = config.plugins
  .filter((plugin) => plugin && !drop.includes(plugin.constructor.name))
  .concat(new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 1 }));

const compile = () => new Promise((resolve, reject) => {
  webpack(config, (err, stats) => {
    if (err) return reject(err);
    if (stats.hasErrors()) return reject(new Error(stats.toString({ all: false, errors: true })));
    return resolve();
  });
});

const escapeHtml = (value) => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const renderHead = ({ title, tags, schema }) => {
  const lines = tags.map(([name, attrs]) =>
    `<${name} ${Object.entries(attrs).map(([k, v]) => `${k}="${escapeHtml(v)}"`).join(' ')} data-seo="">`);
  // "<" is escaped so page text can never close the script tag.
  if (schema) lines.push(`<script type="application/ld+json" data-seo="">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
  return `<title>${escapeHtml(title)}</title>${lines.join('')}`;
};

const main = async () => {
  await compile();
  const app = require(path.join(outDir, 'server.js'));
  await app.preloadAll();

  const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('build/index.html is missing or already prerendered. Run `npm run build`.');
  }
  // The Home headline is set in this font, so fetch it with the page.
  const homeFont = fs.readdirSync(path.join(buildDir, 'static/media')).find((name) => name.startsWith('archivo-latin-variable'));
  if (!homeFont) throw new Error('The Home page font is missing from the build.');
  const preloadFont = `<link rel="preload" href="/static/media/${homeFont}" as="font" type="font/woff2" crossorigin="">`;

  const fill = (page, routePath) => {
    const html = app.render(routePath);
    if (!page.noindex && !/<h1[\s>]/.test(html)) throw new Error(`No <h1> rendered for ${routePath}`);
    return template
      .replace(/<title>.*?<\/title>/, () => renderHead(app.headTags(page)) + (routePath === '/' ? preloadFont : ''))
      .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  };
  const write = (file, content) => {
    const target = path.join(buildDir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  };

  app.allPages.forEach((page) => write(path.join(page.path, 'index.html'), fill(page, page.path)));
  write('404.html', fill(app.NOT_FOUND, '/page-not-found'));

  const indexed = app.allPages.filter((page) => !page.noindex);
  write('sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexed.map((page) => `  <url><loc>${app.urlFor(page.path)}</loc>${page.datePublished ? `<lastmod>${page.datePublished}</lastmod>` : ''}</url>`),
    '</urlset>', '',
  ].join('\n'));

  const { company, founders } = app;
  const sections = [...new Set(indexed.map((page) => page.section))];
  write('llms.txt', [
    `# ${company.name}`, '',
    `> ${app.summary}`, '',
    '## Key facts', '',
    `- Legal name: ${company.legalName}`,
    `- Certification: ${company.isoCertification}, certificate ${company.isoCertificate.number}, issued by ${company.isoCertificate.issuer}, valid to ${company.isoCertificate.expires}. Scope: ${company.isoCertificate.scope}.`,
    ...founders.map((f) => `- Founder: ${f.name}, ${f.role}`),
    `- Registered system auditor for: ${company.registeredWith.map((r) => `${r.name} (${r.short})`).join(', ')}`,
    '- CERT-In: audits that need CERT-In empanelled sign-off are delivered with a CERT-In empanelled partner. CyberAries does not claim its own CERT-In empanelment.',
    '- Independence: CyberAries audits and tests. It does not implement the controls it audits.',
    `- Office: ${company.streetAddress}, ${company.city} ${company.postalCode}, India`,
    `- Contact: ${company.email}, ${company.phone}`, '',
    ...sections.flatMap((section) => [
      `## ${section}`, '',
      ...indexed.filter((page) => page.section === section).map((page) => `- [${page.name}](${app.urlFor(page.path)}): ${page.description}`), '',
    ]),
  ].join('\n'));

  fs.rmSync(outDir, { recursive: true, force: true });
  console.log(`Prerendered ${app.allPages.length} pages (${indexed.length} in sitemap).`);
};

main().then(() => process.exit(0), (err) => { console.error(err); process.exit(1); });
