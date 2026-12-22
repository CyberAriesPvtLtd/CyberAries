// Single source of truth for company facts used in metadata, structured
// data, llms.txt and visible credential copy. Change a fact here only.
//
// Wording matters: CyberAries is a REGISTERED SYSTEM AUDITOR for the
// exchanges and depositories below. It is not itself CERT-In empanelled;
// that work is signed off by an empanelled partner.

// cyberaries.com redirects to www, so every canonical URL must use www.
export const SITE_URL = 'https://www.cyberaries.com';

export const company = {
  legalName: 'CyberAries Private Limited',
  name: 'CyberAries',
  phone: '+91-88284-95202',
  email: 'info@cyberaries.com',
  streetAddress: '6th Floor, Hiranandani Business Park, Powai',
  city: 'Mumbai',
  region: 'Maharashtra',
  postalCode: '400072',
  country: 'IN',
  isoCertification: 'ISO/IEC 27001:2022',
  // From the certificate. Expires 12 Oct 2029; surveillance audits are due
  // 13 Sep 2027 and 13 Sep 2028.
  isoCertificate: {
    number: '26MEQXY67',
    issuer: 'Magnitude Management Services LLC',
    validFrom: '2026-10-13',
    expires: '2029-10-12',
    scope: 'Vulnerability assessment and penetration testing (VAPT), governance, risk and compliance (GRC) audits, and employee security awareness programmes',
    verifyUrl: 'https://www.mmscertification.com/activeclients.aspx',
  },
  // listUrl: the body's public list of its auditors. NSE gives this address in
  // circular INSP73850 of 22 April 2026.
  registeredWith: [
    { short: 'NSE', name: 'National Stock Exchange of India', url: 'https://www.nseindia.com', listUrl: 'https://inspection.nseindia.com/empanelment_auditor/auditor/viewEmpanelledAuditors/' },
    { short: 'BSE', name: 'BSE Limited', url: 'https://www.bseindia.com' },
    { short: 'MCX', name: 'Multi Commodity Exchange of India', url: 'https://www.mcxindia.com' },
    { short: 'CDSL', name: 'Central Depository Services (India) Limited', url: 'https://www.cdslindia.com' },
    { short: 'NSDL', name: 'National Securities Depository Limited', url: 'https://nsdl.co.in' },
  ],
  sameAs: [
    'https://www.linkedin.com/company/cyberaries/',
    'https://x.com/Cyberarmorknigt',
    'https://www.instagram.com/cyberarmorknight/',
    'https://medium.com/@cyberaries',
  ],
};

export const summary =
  'CyberAries Private Limited is an independent cybersecurity audit and assurance firm based in Mumbai, India. It is ISO/IEC 27001:2022 certified and a registered system auditor for NSE, BSE, MCX, CDSL and NSDL. It carries out regulatory audits, system audits and penetration testing for regulated and enterprise organisations.';
