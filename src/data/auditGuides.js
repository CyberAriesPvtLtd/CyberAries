// Content for the audit guide pages (src/pages/AuditGuide.jsx), keyed by path.
// Say what we check and what the rule asks for. Do not promise a pass, and do
// not offer to build or run controls: CyberAries only audits and tests.
import { afterAudit, brokerCategory, brokerSystemAudit, cyberAuditCycle, fundCategory, sources } from './whichAudit';

const certIn = 'SEBI accepts cyber audits only from CERT-In empanelled organisations. We deliver those with our CERT-In empanelled partner, and we tell you before you sign whose name will be on the report.';

export const auditGuides = {
  '/services/regulatory/mcx-system-audit': {
    label: 'MCX system audit',
    title: 'MCX system audit for commodity members',
    lead: 'An independent check of the systems you use to trade on the Multi Commodity Exchange, by a registered system auditor.',
    question: 'What is an MCX system audit?',
    answer: [
      'It is a check, by an outside auditor, that the software, network and people behind your MCX trading are secure and work the way the exchange requires. You submit the auditor\u2019s report to MCX.',
      'MCX sets the audit period, the checklist and the due date in its circulars. We work from the circular in force on the day we scope your audit, and we tell you which one it is.',
    ],
    who: ['MCX members who trade through their own or a vendor\u2019s software', 'Members who offer internet, mobile or algo trading to clients', 'Brokers registered with MCX as well as NSE or BSE, who want the evidence collected once'],
    checks: [
      ['Order flow and risk limits', 'Orders pass through the checks you say they do, and limits cannot be skipped.'],
      ['Algo controls', 'Each approved algo matches what is running, and it can be stopped quickly.'],
      ['Who can log in', 'Dealers, admins and vendors have only the access they need, and people who left have none.'],
      ['Logs', 'Orders, trades and changes are recorded in full and cannot be edited.'],
      ['Changes to software', 'New versions are tested and approved before they go live.'],
      ['Backup and recovery', 'You can move to your backup site and keep trading, and you have proof from a real drill.'],
      ['Network and outside links', 'Exchange, branch and vendor connections are separated and watched.'],
      ['Clients\u2019 data', 'Client records are stored, shared and removed safely.'],
    ],
    tables: [cyberAuditCycle],
    sourceKeys: ['cscrf', 'clarifications'],
    extra: { label: 'MCX circulars', url: 'https://www.mcxindia.com' },
    related: [
      { to: '/services/regulatory/nse-cyber-audit', label: 'NSE audit' }, { to: '/services/regulatory/bse-cyber-audit', label: 'BSE audit' },
      { to: '/services/regulatory/depository-participant-audit', label: 'Depository participant audit' }, { to: '/sebi-cscrf-guide', label: 'SEBI categories and dates' },
    ],
  },

  '/services/regulatory/depository-participant-audit': {
    label: 'Depository participant audit',
    title: 'CDSL and NSDL depository participant audit',
    lead: 'System and cyber audits for firms that open and run demat accounts, by a registered auditor for both depositories.',
    question: 'What audit does a depository participant need?',
    answer: [
      'A depository participant (DP) needs a cyber audit under SEBI\u2019s Cybersecurity and Cyber Resilience Framework (CSCRF), and has to meet the audit circulars of CDSL or NSDL.',
      'If you are a DP and not a stock broker, SEBI places you in its Qualified category, whatever your size. That means a cyber audit at least twice a year. If you are also a stock broker, your broker category decides, and the highest category that fits you applies.',
    ],
    who: ['Depository participants of CDSL, NSDL or both', 'Stock brokers who also run demat accounts', 'Banks and custodians with a DP licence. SEBI\u2019s rules then cover only the systems used for the DP business'],
    checks: [
      ['Demat transfers', 'Two people are needed to enter and approve, and the signed request is on file.'],
      ['Client account changes', 'Changes to address, bank or signature follow a request from the client.'],
      ['Access to the depository system', 'Logins match current staff, with a second step where it is required.'],
      ['Pledge and unpledge', 'Requests are matched, approved and recorded.'],
      ['Logs and alerts', 'Unusual activity is spotted, and someone acts on it.'],
      ['Backup and recovery', 'Account data can be restored in time, proved by a drill.'],
      ['Branches and vendors', 'The same controls apply outside your head office.'],
      ['Critical systems', 'All of your critical systems are covered, with a sample of at least 25% of the rest.'],
    ],
    tables: [cyberAuditCycle, afterAudit],
    sourceKeys: ['cscrf', 'clarifications', 'faq'],
    related: [
      { to: '/services/regulatory/sebi-cyber-audit', label: 'SEBI cyber audit' }, { to: '/services/regulatory/nse-cyber-audit', label: 'NSE audit' },
      { to: '/services/regulatory/mcx-system-audit', label: 'MCX audit' }, { to: '/sebi-cscrf-guide', label: 'SEBI categories and dates' },
    ],
  },

  '/services/regulatory/cscrf-aif-audit': {
    label: 'CSCRF audit for AIFs and venture funds',
    title: 'SEBI CSCRF audit for AIFs and venture funds',
    lead: 'What SEBI\u2019s cyber rules ask of fund managers, and how we check it, without asking a lean team for paperwork that does not apply to it.',
    question: 'Does CSCRF apply to AIFs and venture capital funds?',
    answer: [
      'Yes. SEBI\u2019s Cybersecurity and Cyber Resilience Framework (CSCRF) covers alternative investment funds and venture capital funds. SEBI decides the category at the level of the manager, by adding up everything that manager runs.',
      'Every category needs a vulnerability assessment and penetration test (VAPT) at least once a year. Managers above \u20b93,000 crore also need a yearly cyber audit. At or below \u20b93,000 crore you are exempt from that periodic audit, but you still sign a self-certification and attach the VAPT report.',
    ],
    who: ['Managers of Category I, II and III AIFs', 'Managers of venture capital funds', 'Fund houses that also hold a portfolio manager, merchant banker or broker registration'],
    checks: [
      ['Your category', 'We check the corpus figures and other registrations that decide it.'],
      ['Investor data', 'KYC files, bank details and capital call records are open only to people who need them.'],
      ['Email and payments', 'A fake email cannot easily change a bank account or trigger a transfer.'],
      ['Deal rooms and shared drives', 'Access matches the approved list, and it ends when a deal ends.'],
      ['Laptops and phones', 'Devices are encrypted, updated and can be wiped if lost.'],
      ['Investor portal and website', 'We test them the way an attacker would.'],
      ['Outside providers', 'Fund accountants, registrars and IT vendors protect your data as their contract says.'],
      ['Incident readiness', 'You know whom to tell, and by when, if something goes wrong.'],
    ],
    tables: [fundCategory, afterAudit],
    sourceKeys: ['cscrf', 'clarifications', 'faq'],
    related: [
      { to: '/services/regulatory/sebi-cyber-audit', label: 'SEBI cyber audit' }, { to: '/services/vulnerability-assessment', label: 'Vulnerability assessment' },
      { to: '/services/privacy/dpdp', label: 'DPDP assessment' }, { to: '/sebi-cscrf-guide', label: 'SEBI categories and dates' },
    ],
  },
};

export const auditSteps = [
  ['Scope', 'We confirm which rules and category apply, which systems are in, and who signs the report.'],
  ['Collect and test', 'We gather evidence, interview your team and test the systems, remotely or at your office.'],
  ['Share the findings', 'You see each finding in plain English with proof and how serious it is, before the report is final.'],
  ['Your team fixes', 'We answer questions. We do not make the changes, so the audit stays independent.'],
  ['Check again and close', 'We test the fixes and record what is closed and what is still open.'],
];

export const deliverables = [
  'The audit report in the format the regulator or exchange asks for',
  'A short summary your board or IT committee can approve',
  'A list of findings, ranked by how serious they are, each with its evidence',
  'A follow-up report showing which findings are closed',
];

export { brokerCategory, brokerSystemAudit, certIn, sources };
