// Builds the JSON-LD graph for a page. Only state things that are true and
// visible on the site. Do not add ratings or reviews here.
import { SITE_URL, company, summary } from './company';
import { faqsByPath } from '../data/faqs';
import { founders } from '../data/founders';
import { sources } from '../data/whichAudit';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
export const urlFor = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// The services we want to be found for. Leave out anything kept out of search.
const offered = [
  ['SEBI CSCRF cyber audit', '/services/regulatory/sebi-cyber-audit'],
  ['CSCRF audit for AIFs and venture funds', '/services/regulatory/cscrf-aif-audit'],
  ['NSE system and cyber audit', '/services/regulatory/nse-cyber-audit'],
  ['BSE system and cyber audit', '/services/regulatory/bse-cyber-audit'],
  ['MCX system audit', '/services/regulatory/mcx-system-audit'],
  ['CDSL and NSDL depository participant audit', '/services/regulatory/depository-participant-audit'],
  ['RBI cyber security framework audit', '/services/regulatory/rbi-cyber-framework'],
  ['Vulnerability assessment', '/services/vulnerability-assessment'],
  ['Web application penetration testing', '/services/web-app-security'],
  ['ISO 27001 assessment', '/services/compliance/iso-27001'],
  ['DPDP Act assessment', '/services/privacy/dpdp'],
];

const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: company.name,
  legalName: company.legalName,
  url: urlFor('/'),
  description: summary,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/cyberaries-logo.png`, width: 868, height: 287 },
  image: `${SITE_URL}/og-image.png`,
  telephone: company.phone,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.streetAddress,
    addressLocality: company.city,
    addressRegion: company.region,
    postalCode: company.postalCode,
    addressCountry: company.country,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: {
    '@type': 'ContactPoint', contactType: 'sales', telephone: company.phone, email: company.email, areaServed: 'IN',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Cybersecurity audit and testing services',
    itemListElement: offered.map(([name, path]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, url: urlFor(path) } })),
  },
  founder: founders.map((f) => ({
    '@type': 'Person',
    name: f.name,
    jobTitle: f.role,
    ...(f.linkedin && { sameAs: [f.linkedin] }),
  })),
  hasCertification: {
    '@type': 'Certification',
    name: company.isoCertification,
    about: 'Information security management system',
    certificationIdentification: company.isoCertificate.number,
    issuedBy: { '@type': 'Organization', name: company.isoCertificate.issuer },
    validFrom: company.isoCertificate.validFrom,
    expires: company.isoCertificate.expires,
    url: company.isoCertificate.verifyUrl,
  },
  hasCredential: company.registeredWith.map((body) => ({
    '@type': 'EducationalOccupationalCredential',
    name: `Registered system auditor, ${body.short}`,
    credentialCategory: 'Registration',
    recognizedBy: { '@type': 'Organization', name: body.name, url: body.url },
    ...(body.listUrl && { url: body.listUrl }),
  })),
  knowsAbout: [
    'SEBI CSCRF', 'Stock broker system audit', 'Depository participant audit', 'Alternative investment fund cyber compliance', 'RBI Cyber Security Framework', 'Vulnerability assessment and penetration testing',
    'ISO/IEC 27001', 'Digital Personal Data Protection Act, 2023', 'SOC 2', 'Red teaming', 'Cloud security assessment',
  ],
  sameAs: company.sameAs,
};

// Pages that explain a rule: the circulars they were written from, and the day
// we last read them. Change `reviewed` only after reading them again.
const cited = (reviewed, ...keys) => ({ reviewed, citation: keys.map((key) => ({ '@type': 'CreativeWork', name: sources[key].label, url: sources[key].url })) });
const ruled = {
  '/sebi-cscrf-guide': cited('2026-12-22', 'cscrf', 'clarifications', 'faq', 'nseSystem', 'nseCyber', 'bseMaster'),
  '/credentials': cited('2026-12-22', 'nseSystem', 'nseCyber', 'cscrf'),
  '/services/regulatory/cscrf-aif-audit': cited('2026-12-22', 'cscrf', 'clarifications', 'faq'),
};
export const reviewedOn = (path) => ruled[path]?.reviewed;

const website = {
  '@type': 'WebSite', '@id': SITE_ID, url: urlFor('/'), name: company.name, inLanguage: 'en-IN', publisher: { '@id': ORG_ID },
};

const webPageTypes = { about: 'AboutPage', contact: 'ContactPage', collection: 'CollectionPage' };

export const buildSchema = (page) => {
  if (page.noindex) return null;
  const url = urlFor(page.path);
  const graph = [organization, website, {
    '@type': webPageTypes[page.type] || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
    ...(ruled[page.path] && { lastReviewed: ruled[page.path].reviewed, reviewedBy: { '@id': ORG_ID }, citation: ruled[page.path].citation }),
  }];

  if (page.trail.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [...page.trail, page].map((item, i) => ({
        '@type': 'ListItem', position: i + 1, name: item.name, item: urlFor(item.path),
      })),
    });
  }
  if (page.type === 'service') {
    graph.push({
      '@type': 'Service', '@id': `${url}#service`, name: page.name, serviceType: page.name, description: page.description, url,
      provider: { '@id': ORG_ID }, areaServed: { '@type': 'Country', name: 'India' },
    });
  }
  if (page.type === 'article') {
    graph.push({
      '@type': 'Article', headline: page.name, description: page.description, datePublished: page.datePublished,
      mainEntityOfPage: { '@id': `${url}#webpage` }, image: `${SITE_URL}/og-image.png`,
      author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID },
    });
  }
  const faqs = faqsByPath[page.path];
  if (faqs) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};
