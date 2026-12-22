import {
  Activity, BadgeCheck, DatabaseBackup, FileLock, KeyRound, LockKeyhole,
  Network, Radar, Scale, ScanSearch, Settings2, UserCheck,
} from 'lucide-react';

// Copy for the Home page. CyberAries audits and tests; it does not build, run
// or implement what it audits, so describe services as checking and testing.

export const reasons = [
  { icon: ScanSearch, title: 'Vulnerability assessment', text: 'Find weaknesses before attackers do, and know which ones to fix first.' },
  { icon: LockKeyhole, title: 'Data protection', text: 'Check that sensitive data is encrypted, limited to the right people and stored safely.' },
  { icon: BadgeCheck, title: 'Brand reputation', text: 'Show customers and investors that you take care of their data.' },
  { icon: Radar, title: 'Threat detection', text: 'Find out whether your tools would notice an attack while it is happening.' },
  { icon: KeyRound, title: 'Zero trust', text: 'See who can reach what, and how far one stolen login could get.' },
  { icon: Scale, title: 'Compliance and governance', text: 'Know where you stand against ISO 27001, RBI guidelines, GDPR and other rules.' },
];

export const teamFacts = [
  { value: 50, suffix: '+', label: 'Security experts' },
  { value: 15, suffix: '+', label: 'Industry certifications' },
  { value: 10, suffix: '+', label: 'Years of experience' },
];

export const results = [
  { value: 100, suffix: '+', label: 'Enterprise clients' },
  { value: 500, suffix: '+', label: 'Projects delivered' },
  { value: 10000, suffix: '+', label: 'Vulnerabilities assessed' },
  { value: 99, suffix: '%', label: 'Client retention' },
];

export const services = [
  { icon: Network, to: '/services/network-security', title: 'Network security', text: 'We test firewalls, intrusion detection and the paths an attacker could take between them.' },
  { icon: FileLock, to: '/services/data-privacy', title: 'Data encryption', text: 'We check that sensitive data is encrypted when stored and when sent, and that keys are safe.' },
  { icon: UserCheck, to: '/services/vulnerability-assessment', title: 'Access management', text: 'We review logins, second-step checks and who holds which rights.' },
  { icon: Activity, to: '/services/red-teaming', title: 'Security monitoring', text: 'We test whether your logs and alerts work day and night, and whether anyone acts on them.' },
  { icon: DatabaseBackup, to: '/services/compliance/iso-22301', title: 'Backup and recovery', text: 'We check that backups run, stay protected and can actually be restored in time.' },
  { icon: Settings2, to: '/services/cloud/config-review', title: 'Security configuration', text: 'We compare servers, cloud accounts and devices with accepted secure settings.' },
];

// Counts are checked against the service data in src/components/Home.test.js.
export const categories = [
  { slug: 'regulatory-audit', name: 'Regulatory audit', count: 12, text: 'SEBI, NSE, BSE, MCX, CDSL, NSDL, RBI, IRDAI and UIDAI audits.' },
  { slug: 'offensive-security', name: 'Offensive security', count: 8, text: 'Web, mobile, API and code testing, and red teaming.' },
  { slug: 'infrastructure-cloud', name: 'Infrastructure and cloud', count: 10, text: 'Cloud, container, network, wireless and firewall reviews.' },
  { slug: 'compliance', name: 'Compliance', count: 9, text: 'ISO, SOC, PCI DSS and SWIFT assessments.' },
  { slug: 'data-privacy', name: 'Data privacy', count: 7, text: 'DPDP Act, GDPR, CCPA and HIPAA assessments.' },
  { slug: 'strategic-consulting', name: 'Strategic consulting', count: 6, text: 'Forensic investigation, ransomware response and NIST assessments.' },
];

export const fourD = [
  { title: 'Deconstruct', color: '#6d0817', text: 'We study the incident, how the attacker got in and what they reached, to find the root cause.' },
  { title: 'Decipher', color: '#a10a1f', text: 'We use forensic analysis to find the weak points and security gaps behind it.' },
  { title: 'Develop', color: '#e0132c', text: 'We set out the controls you need and what good looks like, for your team to put in place.' },
  { title: 'Disseminate', color: '#ff6a7a', text: 'We share what was learned with the people who need it, so it does not happen again.' },
];

export const steps = [
  { title: 'Security assessment', text: 'We test your systems and look at how they are run, to find weak points and likely threats.', status: '14 admin accounts, 11 staff', detail: 'Three people have left and can still log in' },
  { title: 'Risk analysis', text: 'We rank each finding by how likely it is and how much harm it could do, so you know what to fix first.', status: 'High risk', detail: 'Anyone with an old login could reach the trading server' },
  { title: 'Fix and retest', text: 'Your team makes the change. We answer their questions, then test it again.', status: '11 admin accounts, 11 staff', detail: 'Old access removed and checked again' },
  { title: 'Audit and report', text: 'You get a clear report with the evidence, ready to share with your board or regulator.', status: 'Closed', detail: 'Recorded in the final report with proof' },
];

// Sample working papers. Invented examples, never taken from a client audit.
// `finding` is the row that gets circled.
export const samplePages = [
  {
    name: 'Broking firm', rules: 'SEBI CSCRF, exchange system audit', finding: 3,
    note: 'High risk. Three people have left and can still log in.',
    rows: [['Order logs', 'Complete for all 30 days sampled'], ['Client login', 'Second step enforced on web and app'], ['Backup drill', 'Restored in 2 hours 10 minutes'], ['Admin accounts, trading server', '14 active, 11 staff'], ['Vendor access', 'Reviewed last quarter']],
  },
  {
    name: 'Depository participant', rules: 'SEBI CSCRF, CDSL and NSDL system audit', finding: 1,
    note: 'High risk. Two people must handle every demat transfer.',
    rows: [['Client master changes', 'Signed request on file for all 25 sampled'], ['Transfer approval', 'One person can enter and approve'], ['Login lockout', 'Locks after five attempts'], ['Backup drill', 'Restored within target time'], ['Statement delivery', 'Sent to registered address only']],
  },
  {
    name: 'Fund manager', rules: 'SEBI CSCRF, DPDP Act', finding: 2,
    note: 'High risk. Only the operations team needs these files.',
    rows: [['Investor portal login', 'Second step enforced'], ['Deal room access', 'Matches the approved list'], ['Investor KYC folder', 'Open to all staff'], ['Laptop encryption', 'On for all devices sampled'], ['Email spoofing checks', 'In place on the main domain']],
  },
  {
    name: 'Bank or NBFC', rules: 'RBI directions', finding: 4,
    note: 'Critical. Change one digit in the request and you see someone else\u2019s loan.',
    rows: [['Core system patches', 'Current to last month'], ['Outsourcing contracts', 'Audit rights included'], ['Payment alerts', 'Reviewed daily'], ['Incident drill', 'Run in the last six months'], ['Loan status API', 'Shows any borrower\u2019s record']],
  },
  {
    name: 'Insurer', rules: 'IRDAI information and cyber security guidelines', finding: 2,
    note: 'Medium risk. A shared computer would expose customer data.',
    rows: [['Policy admin access', 'Matches the HR list'], ['Claims file uploads', 'Scanned before storage'], ['Agent portal session', 'Stays open for 24 hours'], ['Data centre visits', 'Logged and signed'], ['Backup drill', 'Restored within target time']],
  },
  {
    name: 'Software company', rules: 'ISO 27001, web, API and cloud testing', finding: 1,
    note: 'Critical. Customer files must not be public.',
    rows: [['Code review before release', 'Done for all 20 changes sampled'], ['Customer upload storage', 'Readable by anyone with the link'], ['Production access', 'Limited to four engineers'], ['Dependency updates', 'Checked weekly'], ['Security log retention', 'Kept for one year']],
  },
];
