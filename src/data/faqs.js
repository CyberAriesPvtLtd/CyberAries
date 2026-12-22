// FAQs keyed by page path. The page shows them and the same text is published
// as FAQPage structured data, so what search engines read always matches what
// visitors see.
const exchangeFaqs = (exchange, auditorAnswer, frequencyAnswer, sebiAnswer) => [
  { q: `Is CyberAries a registered auditor for ${exchange}?`, a: auditorAnswer },
  { q: `How long does ${exchange === 'NSE' ? 'an' : 'a'} ${exchange} audit take?`, a: 'Typically 2-3 weeks, depending on the size and complexity of your setup. We work around your schedule to keep disruption low.' },
  { q: "What's included in the audit cost?", a: 'Technical assessment, documentation review, penetration testing, gap analysis, detailed reports and guidance on what to fix first.' },
  { q: 'Do you fix the issues you find?', a: 'No. We explain every finding, recommend what to fix first and check the fixes afterwards. Your own team or another provider makes the changes, so the audit stays independent.' },
  { q: `How often should we conduct ${exchange} audits?`, a: frequencyAnswer },
  { q: 'Can you help with SEBI requirements too?', a: sebiAnswer },
  { q: 'What do we receive at the end?', a: 'An executive summary, a technical report, a compliance matrix, a gap analysis and a prioritised action plan.' },
];

const registered = 'CyberAries is a registered system auditor for NSE, BSE, MCX, CDSL and NSDL, and is ISO/IEC 27001:2022 certified.';

export const faqsByPath = {
  '/services/regulatory/nse-cyber-audit': exchangeFaqs('NSE', `Yes. ${registered}`,
    'It depends on your member category and the NSE and SEBI circulars in force. We confirm which audit cycle applies to you during scoping.',
    'Yes. We cover SEBI cybersecurity requirements, including CSCRF, alongside NSE requirements.'),
  '/services/regulatory/bse-cyber-audit': exchangeFaqs('BSE', `Yes. ${registered}`,
    'It depends on your member category and the BSE and SEBI circulars in force. We confirm which audit cycle applies to you during scoping.',
    'Yes. We cover SEBI cybersecurity requirements, including CSCRF, alongside BSE requirements.'),
  '/services/regulatory/sebi-cyber-audit': [
    { q: 'Which exchanges and depositories is CyberAries registered with?', a: registered },
    ...exchangeFaqs('SEBI', '',
      'It depends on your category under the SEBI Cybersecurity and Cyber Resilience Framework (CSCRF). We confirm which audit cycle applies to you during scoping.',
      '').filter(({ a }) => a),
  ],
};
