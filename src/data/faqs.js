import { serviceFaqs } from './serviceFaqs';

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

const systemCycle = (exchange) => `For the system audit, ${exchange} goes by the software you use and your size. Algo trading: every six months. Your own or a vendor's software with more than 10 locations or more than 50 terminals: once a year. Smaller than that: once in two years, or once a year if you are also a depository participant or offer other financial services. The SEBI cyber audit is separate, and is yearly or half-yearly depending on your category.`;
const cyberCycle = 'At least twice a year for Qualified entities, and for mid-size and small-size entities that offer internet-based or algo trading. At least once a year for other mid-size and small-size entities. Self-certification entities are exempt from the periodic CERT-In cyber audit but still need a VAPT at least once a year.';
const certInAnswer = 'Our CERT-In empanelled partner. Some rules, including SEBI\u2019s CSCRF, accept only a CERT-In empanelled organisation. We deliver those audits with the partner and tell you before you sign whose name will be on the report.';
const fixAnswer = 'No. We explain every finding, recommend what to fix first and check the fixes afterwards. Your own team or another provider makes the changes, so the audit stays independent.';
const sameAuditor = 'Up to three years in a row. After that the auditor has to step away for two years. The rule is the same for NSE system audits and for SEBI cyber audits.';

const what = { q: 'What does CyberAries do?', a: 'CyberAries is an independent cybersecurity audit firm in Mumbai. We carry out SEBI, RBI and IRDAI cyber audits, system audits for exchange members and depository participants, ISO 27001 and privacy assessments, and penetration testing of web, mobile, API, cloud and network systems.' };
const registrations = { q: 'Which exchanges and depositories is CyberAries registered with?', a: registered };
const whichAudit = { q: 'Which cyber audit does my firm need?', a: 'It depends on your registration, your size and the software you use. A stock broker needs an exchange system audit and a SEBI cyber audit. A fund manager needs a yearly VAPT, and a yearly cyber audit above \u20b93,000 crore. A bank or NBFC follows RBI directions. We confirm the exact list during scoping.' };
const howOften = { q: 'How often is a SEBI cyber audit needed?', a: cyberCycle };
const certInSign = { q: 'Who signs audits that need a CERT-In empanelled auditor?', a: certInAnswer };
const fixes = { q: 'Do you fix the issues you find?', a: fixAnswer };
const outside = { q: 'Do you work outside Mumbai?', a: 'Yes. We work across India, remotely or at your office. Some exchange audits need a visit in person, and we plan those with you.' };

// Shown on /faq in these groups.
export const faqGroups = [
  { title: 'About CyberAries', items: [
    what, registrations,
    { q: 'Is CyberAries ISO 27001 certified?', a: 'Yes. CyberAries holds ISO/IEC 27001:2022 certificate 26MEQXY67, issued by Magnitude Management Services LLC and valid until 12 October 2029. It covers our VAPT, governance, risk and compliance audits, and security awareness programmes.' },
    certInSign,
  ] },
  { title: 'SEBI, exchange and depository audits', items: [
    whichAudit, howOften,
    { q: 'What is the difference between a system audit and a cyber audit?', a: 'A system audit is asked for by the exchange. It checks the trading software, its controls and how it is run. A cyber audit is asked for by SEBI under CSCRF. It checks how the whole firm protects itself against cyber attacks. Many brokers need both.' },
    { q: 'Does CSCRF apply to AIFs and venture capital funds?', a: 'Yes. SEBI sets the category by the total corpus the manager runs. At \u20b93,000 crore or below you self-certify and attach a yearly VAPT report. Above that you also need a yearly cyber audit.' },
    { q: 'How long can the same auditor audit us?', a: sameAuditor },
    { q: 'What happens after a SEBI cyber audit?', a: 'The report goes to your IT committee and is submitted within one month of completing the audit. Findings are to be closed within three months of that, and the fixes checked again within five months of completing the audit.' },
  ] },
  { title: 'Penetration testing', items: [
    { q: 'What is the difference between a vulnerability assessment and a penetration test?', a: 'A vulnerability assessment lists known weaknesses. A penetration test goes further: a tester tries to use them, the way an attacker would, to show what could really happen. VAPT means both together.' },
    { q: 'Will testing disrupt our business?', a: 'We agree the systems, the times and the limits with you in writing before we start, so your team knows what will be tested and when.' },
    { q: 'Do you test again after we fix the findings?', a: 'Yes. We check the fixes and update the report to show what is closed.' },
  ] },
  { title: 'Working with us', items: [
    fixes, outside,
    { q: 'How much does an audit cost?', a: 'It depends on the rules that apply, the number of systems and locations, and how much testing is needed. Book a free 30-minute call and we will scope it and send you a quote.' },
    { q: 'What do we receive at the end?', a: 'The full report, a short summary for your board, a ranked list of findings with proof, and a follow-up report once the fixes are checked.' },
    { q: 'How do you protect the information we share?', a: 'Our own security management system is certified to ISO/IEC 27001:2022. For SEBI cyber audits of exchange members, a non-disclosure agreement between auditor and client is compulsory, and audit data must not leave India.' },
  ] },
];

const guide = (items) => [...items, certInSign, fixes];

export const faqsByPath = {
  ...serviceFaqs,
  '/': [what, registrations, whichAudit, howOften, certInSign, fixes, outside],
  '/faq': faqGroups.flatMap((group) => group.items),
  '/services/regulatory/mcx-system-audit': guide([
    { q: 'Is CyberAries a registered auditor for MCX?', a: `Yes. ${registered}` },
    { q: 'How often is an MCX system audit needed?', a: 'MCX sets the period in its circulars, based on the type of member and the software used. We confirm the circular and the period that apply to you during scoping.' },
    { q: 'We are members of NSE and MCX. Do we need two audits?', a: 'Each exchange has its own checklist and submission. Much of the evidence is the same, so we collect it once and use it for both.' },
  ]),
  '/services/regulatory/depository-participant-audit': guide([
    { q: 'Is CyberAries a registered auditor for CDSL and NSDL?', a: `Yes. ${registered}` },
    { q: 'How often does a depository participant need a cyber audit?', a: 'At least twice a year if you are not also a stock broker, because SEBI then treats you as a Qualified entity. If you are also a stock broker, it depends on your broker category.' },
    { q: 'We are a bank with a DP licence. Is the whole bank in scope?', a: 'No. SEBI says the controls apply to the systems, networks and applications used for the activity it regulates, not to the bank\u2019s entire IT.' },
  ]),
  '/services/regulatory/cscrf-aif-audit': guide([
    { q: 'Our fund is small. Do we still need anything?', a: 'Yes. At or below \u20b93,000 crore you are in the self-certification category. You need a VAPT at least once a year and a signed self-certification with the VAPT report attached.' },
    { q: 'Is the category decided for each fund?', a: 'No. SEBI adds up all the AIFs and venture capital funds run by the same manager, with their schemes. A manager can move to a higher category even if each fund is small.' },
    { q: 'What if our corpus crosses the limit during the year?', a: 'Your category is fixed at the start of the financial year from the previous year\u2019s figures, and stays the same until the next one.' },
  ]),
  '/services/regulatory/nse-cyber-audit': exchangeFaqs('NSE', `Yes. ${registered}`,
    systemCycle('NSE'),
    'Yes. We cover SEBI cybersecurity requirements, including CSCRF, alongside NSE requirements.'),
  '/services/regulatory/bse-cyber-audit': exchangeFaqs('BSE', `Yes. ${registered}`,
    systemCycle('BSE'),
    'Yes. We cover SEBI cybersecurity requirements, including CSCRF, alongside BSE requirements.'),
  '/services/regulatory/sebi-cyber-audit': [
    { q: 'Which exchanges and depositories is CyberAries registered with?', a: registered },
    ...exchangeFaqs('SEBI', '',
      cyberCycle,
      '').filter(({ a }) => a),
  ],
};
