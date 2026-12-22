// SEBI and exchange audit rules, used on /sebi-cscrf-guide and in the audit
// guides. Every figure below was read in the circular named in `sources`
// (December 2026). Recheck before changing one.

export const sources = {
  cscrf: { label: 'SEBI, Cybersecurity and Cyber Resilience Framework, 20 August 2024', url: 'https://nsearchives.nseindia.com/content/circulars/INSP63502.pdf' },
  clarifications: { label: 'SEBI, Clarifications to CSCRF, 30 April 2025', url: 'https://nsearchives.nseindia.com/content/circulars/INSP67808.pdf' },
  faq: { label: 'SEBI, Frequently asked questions on CSCRF, 11 June 2025', url: 'https://www.sebi.gov.in/sebi_data/faqfiles/jun-2025/1749647139924.pdf' },
  nseSystem: { label: 'NSE, System audit of trading members, 22 April 2026', url: 'https://nsearchives.nseindia.com/content/circulars/INSP73850.pdf' },
  nseCyber: { label: 'NSE, Cyber audit of trading members, 7 October 2026', url: 'https://nsearchives.nseindia.com/content/circulars/INSP76768.pdf' },
  bseMaster: { label: 'BSE, Master circular on member oversight, 2026', url: 'https://www.bseindia.com/downloads1/MasterCircular_Memberoversight_2026.pdf' },
};

const reg = (slug) => `/services/regulatory/${slug}`;

export const sebiFirms = [
  {
    id: 'stock-broker', title: 'Stock broker or trading member', by: 'SEBI CSCRF, NSE, BSE and MCX circulars',
    need: 'A system audit every six months if you offer algo trading. Otherwise yearly, or once in two years for smaller members. A yearly or half-yearly cyber audit, depending on your SEBI category.',
    links: [{ to: reg('nse-cyber-audit'), label: 'NSE audit' }, { to: reg('bse-cyber-audit'), label: 'BSE audit' }, { to: reg('mcx-system-audit'), label: 'MCX audit' }],
  },
  {
    id: 'depository-participant', title: 'Depository participant', by: 'SEBI CSCRF, CDSL and NSDL circulars',
    need: 'If you are not also a stock broker, SEBI places you in its Qualified category: a cyber audit at least twice a year. If you are, the broker limits decide.',
    links: [{ to: reg('depository-participant-audit'), label: 'CDSL and NSDL audit' }],
  },
  {
    id: 'fund-manager', title: 'AIF or venture fund manager', by: 'SEBI CSCRF',
    need: 'Vulnerability assessment and penetration testing (VAPT) at least once a year for every size. A yearly cyber audit as well, once the funds you manage pass \u20b93,000 crore.',
    links: [{ to: reg('cscrf-aif-audit'), label: 'CSCRF for funds' }],
  },
  {
    id: 'merchant-banker', title: 'Merchant banker', by: 'SEBI CSCRF',
    need: 'A cyber audit and VAPT at least once a year. Issue management work such as IPOs puts you in the mid-size category; other merchant bankers are small-size.',
    links: [{ to: reg('sebi-cyber-audit'), label: 'SEBI cyber audit' }],
  },
  {
    id: 'portfolio-manager', title: 'Portfolio manager', by: 'SEBI CSCRF',
    need: 'VAPT at least once a year. A yearly cyber audit as well if you manage more than \u20b93,000 crore.',
    links: [{ to: reg('sebi-cyber-audit'), label: 'SEBI cyber audit' }],
  },
];

export const brokerSystemAudit = {
  title: 'System audit: how often for stock brokers',
  intro: 'NSE and BSE sort members by the trading software they use and how many locations and terminals they have.',
  head: ['How you trade', 'Broker only', 'Broker that is also a depository participant or offers other financial services'],
  rows: [
    ['Only the exchange\u2019s own terminal software', 'Not required', 'Once a year'],
    ['Your own or a vendor\u2019s software, up to 10 locations and up to 50 terminals', 'Once in two years', 'Once a year'],
    ['Your own or a vendor\u2019s software, more than 10 locations or more than 50 terminals', 'Once a year', 'Once a year'],
    ['Algo trading, any size', 'Every six months', 'Every six months'],
  ],
  note: 'From NSE\u2019s circular of 22 April 2026. BSE uses the same limits for software and algo users in its 2026 master circular. MCX sets its own dates and forms by circular.',
};

export const brokerCategory = {
  title: 'Your SEBI category: stock brokers',
  intro: 'Two numbers from the last financial year decide it. If they point to different categories, the higher one applies.',
  head: ['Category', 'Registered clients', 'Client trading volume in the year'],
  rows: [
    ['Qualified', 'More than 10 lakh', 'More than \u20b910,00,000 crore'],
    ['Mid-size', 'More than 1 lakh, up to 10 lakh', 'More than \u20b91,00,000 crore, up to \u20b910,00,000 crore'],
    ['Small-size', 'More than 10,000, up to 1 lakh', 'More than \u20b910,000 crore, up to \u20b91,00,000 crore'],
    ['Self-certification', 'More than 1,000, up to 10,000', 'More than \u20b91,000 crore, up to \u20b910,000 crore'],
  ],
  note: 'Brokers below both of the lowest limits are exempt from the framework. Firms that SEBI has named Qualified Stock Brokers are audited half-yearly whatever these numbers say. Brokers that trade only their own money have separate limits.',
};

export const fundCategory = {
  title: 'Your SEBI category: AIF and venture fund managers',
  intro: 'SEBI looks at the manager, not at each fund. Add up the corpus of every AIF and venture capital fund you manage, with their schemes.',
  head: ['Total corpus managed', 'Category', 'Cyber audit', 'VAPT'],
  rows: [
    ['\u20b910,000 crore and above', 'Mid-size', 'At least once a year', 'At least once a year'],
    ['More than \u20b93,000 crore, below \u20b910,000 crore', 'Small-size', 'At least once a year', 'At least once a year'],
    ['\u20b93,000 crore and below', 'Self-certification', 'Exempt from the periodic CERT-In cyber audit', 'At least once a year'],
  ],
  note: 'If you hold more than one SEBI registration, the highest category among them applies.',
};

export const otherCategories = {
  title: 'Your SEBI category: other registrations',
  intro: 'These are the ones we are asked about most.',
  head: ['Registration', 'Category'],
  rows: [
    ['Depository participant that is not a stock broker', 'Qualified'],
    ['Depository participant that is also a stock broker', 'Same as its broker category, or the highest that applies'],
    ['Merchant banker that manages issues, buy-backs, delistings or open offers', 'Mid-size'],
    ['Any other merchant banker', 'Small-size'],
    ['Portfolio manager with more than \u20b93,000 crore', 'Mid-size'],
    ['Portfolio manager with \u20b93,000 crore or less', 'Self-certification'],
    ['Investment adviser or research analyst with no other SEBI registration', 'Exempt from the framework'],
  ],
};

export const cyberAuditCycle = {
  title: 'Cyber audit: how often by category',
  intro: 'SEBI fixes the category at the start of the financial year, using the previous year\u2019s numbers. It then stays the same all year.',
  head: ['Category', 'Cyber audit under CSCRF'],
  rows: [
    ['Qualified', 'At least twice a year'],
    ['Mid-size or small-size, with internet-based or algo trading', 'At least twice a year'],
    ['Mid-size or small-size, without them', 'At least once a year'],
    ['Self-certification', 'Exempt from the periodic CERT-In cyber audit. You file a signed self-certification with your VAPT report.'],
  ],
};

export const afterAudit = {
  title: 'Deadlines once the audit is done',
  intro: 'The clock starts when the audit work is complete.',
  head: ['What has to happen', 'Cyber audit', 'VAPT'],
  rows: [
    ['Report approved by your IT committee and submitted', 'Within 1 month', 'Within 1 month'],
    ['Findings closed', 'Within 3 months of submitting the report', 'Within 3 months of submitting the report'],
    ['Fixes checked again', 'Within 5 months of completing the audit', 'Within 5 months of completing the VAPT'],
  ],
};

export const dates = [
  ['31 December 2026', 'NSE trading members on a half-yearly cycle submit the cyber audit report for the period ended 30 September 2026.'],
  ['31 March 2027', 'The same members submit the follow-up report showing which findings are closed.'],
  ['13 May 2027', 'The main notice and consent duties under the DPDP Rules, 2025 begin.'],
];
