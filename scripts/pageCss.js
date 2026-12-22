// Picks the CSS rules one page needs out of the site's stylesheet.
//
// A rule is kept when every class and id it names appears in the page's HTML.
// That keeps a little more than needed, never less, and the order is unchanged.
const postcss = require('postcss');

// Conditions that may be false or hold alternatives are ignored, not required.
const dropFunctions = (selector) => {
  let out = selector;
  let previous;
  do { previous = out; out = out.replace(/:[a-z-]+\([^()]*\)/gi, ''); } while (out !== previous);
  return out.replace(/\[[^\]]*\]/g, '');
};

const unescape = (name) => name.replace(/\\([0-9a-f]{1,6}\s?|.)/gi, (_, c) => (/^[0-9a-f]+\s?$/i.test(c) ? String.fromCodePoint(parseInt(c, 16)) : c));

const names = (selector) => (dropFunctions(selector).match(/[.#](?:\\[0-9a-f]{1,6}\s?|\\.|[\w-]|[^\x00-\x7f])+/gi) || [])
  .map((name) => unescape(name));

const pageCss = (css) => {
  const root = postcss.parse(css);
  // Work out each selector's names once; there are many pages and many rules.
  const needs = new Map();
  root.walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    needs.set(rule, rule.selectors.map((selector) => [selector, names(selector)]));
  });

  return (html) => {
    const found = new Set();
    for (const [, value] of html.matchAll(/\sclass="([^"]*)"/g)) value.split(/\s+/).forEach((name) => found.add(`.${name.replace(/&amp;/g, '&')}`));
    for (const [, value] of html.matchAll(/\sid="([^"]*)"/g)) found.add(`#${value}`);

    const copy = (container) => container.nodes.flatMap((node) => {
      if (node.type === 'rule') {
        const keep = needs.get(node).filter(([, list]) => list.every((name) => found.has(name))).map(([selector]) => selector);
        return keep.length ? [`${keep.join(',')}{${node.nodes.filter((d) => d.type === 'decl').map(String).join(';')}}`] : [];
      }
      if (node.type !== 'atrule') return [];
      if (/keyframes$|^font-face$/.test(node.name)) return [node];
      if (!node.nodes) return [`${node};`];
      const inner = copy(node).join('');
      return inner ? [`@${node.name} ${node.params}{${inner}}`] : [];
    });

    const parts = copy(root);
    const rules = parts.filter((part) => typeof part === 'string').join('');
    const used = (node) => {
      if (node.name === 'font-face') {
        const family = node.nodes.find((d) => d.prop === 'font-family');
        return rules.includes(family.value.replace(/["']/g, ''));
      }
      return rules.includes(node.params.trim());
    };
    return parts.map((part) => (typeof part === 'string' ? part : (used(part) ? String(part) : ''))).join('');
  };
};

module.exports = { pageCss };
