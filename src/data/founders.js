// Founder details shown on /about, in structured data and in llms.txt.
// Source: CyberAries Group company profile (October 2026). Add a LinkedIn
// address only once it is confirmed; the link is hidden when it is empty.
export const founders = [
  {
    name: 'Tushar Patil',
    initials: 'TP',
    role: 'Co-Founder & CEO',
    previously: 'Cyber Security Head, Kotak Mahindra Bank',
    bio: 'Leads the security testing and audit practice, and brings bank security experience to work with financial services clients.',
    listLabel: 'Certifications',
    list: ['PNPT', 'CEH Master', 'CAP', 'Multi-Cloud Red Team'],
    linkedin: 'https://www.linkedin.com/in/cyberarmorknight/',
  },
  {
    name: 'Swapnil Bandekar',
    initials: 'SB',
    role: 'Co-Founder & CISO',
    previously: 'External auditor, regulatory audits',
    bio: 'Has led regulatory audits as an external auditor. Responsible for audit method, report quality and evidence standards.',
    listLabel: 'Expertise',
    list: ['Regulatory audits', 'IS audit', 'Governance'],
    linkedin: '',
  },
  {
    name: 'Unnati Shinde',
    initials: 'US',
    role: 'Co-Founder & CEO, Arysec',
    // Arysec is a separate firm. Keep its services out of CyberAries' offer.
    sisterCompany: true,
    previously: 'Internal Audit Lead, Pine Labs',
    bio: 'Runs our sister firms Arysec Consultancy and Arysec Academy, which work separately from CyberAries audits.',
    listLabel: 'Expertise',
    list: ['Internal audit', 'Risk & controls', 'Fintech'],
    linkedin: 'https://www.linkedin.com/in/unnati-shinde-859491219/',
  },
];
