// ------------------------------------------------------------------
// PAGE REGISTRY
//
// One entry per real URL. Drives: <title>, meta description, canonical,
// breadcrumbs, structured data, sitemap.xml, llms.txt and prerendering.
// src/seo/pages.test.js fails if a route is added without an entry here.
//
// noindex: true  -> page stays reachable but is kept out of search,
//                   the sitemap and llms.txt.
// ------------------------------------------------------------------
import { insightsData } from '../data/insights';
import { caseStudiesData } from '../data/caseStudies';

const HOME = { name: 'Home', path: '/' };
const SERVICES = { name: 'Services', path: '/services' };
const cat = (slug, name) => ({ name, path: `/services/${slug}` });
const REG = cat('regulatory-audit', 'Regulatory Audit');
const OFF = cat('offensive-security', 'Offensive Security');
const INF = cat('infrastructure-cloud', 'Infrastructure & Cloud');
const COM = cat('compliance', 'Compliance');
const PRI = cat('data-privacy', 'Data Privacy');
const CON = cat('strategic-consulting', 'Strategic Consulting');
const dom = (c, slug, name) => ({ name, path: `${c.path}/${slug}` });
const D = {
  bank: dom(REG, 'banking-finance', 'Banking & Finance'),
  cap: dom(REG, 'capital-markets', 'Capital Markets'),
  gov: dom(REG, 'government-digital', 'Government & Digital'),
  app: dom(OFF, 'application-security', 'Application Security'),
  code: dom(OFF, 'code-security', 'Code Security'),
  adv: dom(OFF, 'advanced-testing', 'Advanced Testing'),
  it: dom(INF, 'it-infrastructure', 'IT Infrastructure'),
  cloud: dom(INF, 'cloud-security', 'Cloud Security'),
  net: dom(INF, 'network-security', 'Network Security'),
  iso: dom(COM, 'iso-standards', 'ISO Standards'),
  att: dom(COM, 'global-attestations', 'Global Attestations'),
  gpl: dom(PRI, 'global-privacy-laws', 'Global Privacy Laws'),
  ipl: dom(PRI, 'indian-privacy-laws', 'Indian Privacy Laws'),
  pf: dom(PRI, 'privacy-frameworks', 'Privacy Frameworks'),
  for: dom(CON, 'forensics-recovery', 'Forensics & Recovery'),
  lead: dom(CON, 'managed-leadership', 'Managed Leadership'),
  fed: dom(CON, 'us-federal-standards', 'US Federal Standards'),
};

const pages = {};
const add = (path, name, title, description, opts = {}) => {
  pages[path] = { path, name, title, description, type: 'page', trail: [HOME], section: 'Company', ...opts };
};
const category = (c, title, description) =>
  add(c.path, c.name, title, description, { type: 'collection', trail: [HOME, SERVICES], section: 'Service categories' });
const domain = (d, c, title, description, opts) =>
  add(d.path, d.name, title, description, { type: 'collection', trail: [HOME, SERVICES, c], section: 'Service categories', ...opts });
const service = (path, name, c, d, title, description, opts) =>
  add(path, name, title, description, { type: 'service', trail: [HOME, SERVICES, c, d], section: c.name, ...opts });

// ---- Company -------------------------------------------------------
add('/', 'Home', 'CyberAries | Cybersecurity Audit & VAPT Company, Mumbai',
  'Independent cybersecurity audit firm. ISO/IEC 27001:2022 certified. Registered system auditor for NSE, BSE, MCX, CDSL and NSDL. SEBI CSCRF, RBI and VAPT.', { type: 'home', trail: [] });
add('/about', 'About Us', 'About CyberAries | Independent Security Audit Firm, Mumbai',
  'CyberAries is an independent cybersecurity audit firm in Mumbai, ISO/IEC 27001:2022 certified and a registered system auditor for NSE, BSE, MCX, CDSL and NSDL.', { type: 'about' });
add('/contact', 'Contact', 'Contact CyberAries | Request a Security Audit Quote',
  'Talk to CyberAries about a SEBI CSCRF audit, RBI audit, system audit or VAPT. Call +91 88284 95202 or email info@cyberaries.com. Office in Powai, Mumbai.', { type: 'contact' });
add('/appointment', 'Book a Consultation', 'Book a Free 30-Minute Security Consultation | CyberAries',
  'Pick a time for a free 30-minute call with a CyberAries security auditor. Discuss your audit scope, regulatory deadline or penetration testing needs.');
add('/credentials', 'Credentials', 'Our Credentials: NSE, BSE, MCX, CDSL, NSDL & ISO | CyberAries',
  'CyberAries is a registered system auditor for NSE, BSE, MCX, CDSL and NSDL and ISO/IEC 27001:2022 certified. See the certificate and how we stay independent.');
add('/which-audit', 'Which test or audit do I need?', 'Which Security Test or Audit Do You Need? | CyberAries',
  'Find the right VAPT, red team, code review, ISO 27001, SOC 2, privacy, forensic or regulatory audit for your goal and type of business.');
add('/sebi-cscrf-guide', 'SEBI CSCRF guide', 'SEBI CSCRF Guide: Categories, Audit Frequency, Dates | CyberAries',
  'Find your SEBI CSCRF category, how often you need a cyber audit, system audit and VAPT, and the deadlines. For brokers, DPs, AIFs and portfolio managers.');
add('/faq', 'Questions and answers', 'Cyber Audit FAQs: SEBI CSCRF, NSE, BSE & VAPT | CyberAries',
  'Clear answers on SEBI CSCRF audits, exchange system audits, VAPT, CERT-In sign-off, audit frequency, deadlines and cost.');
add('/careers', 'Careers', 'Cybersecurity Careers in Mumbai | CyberAries',
  'Join the CyberAries audit and penetration testing team in Mumbai. See what we look for and how to apply.');
add('/privacy-policy', 'Privacy Policy', 'Privacy Policy | CyberAries',
  'How CyberAries collects, uses, stores and protects personal data, and how to exercise your rights under the DPDP Act, 2023.');
add('/terms-conditions', 'Terms & Conditions', 'Terms & Conditions | CyberAries',
  'The terms that apply when you use the CyberAries website and the material published on it.');

// ---- Service hub ---------------------------------------------------
add('/services', 'Services', 'Cybersecurity Audit & Testing Services | CyberAries',
  'All CyberAries services in one place: regulatory audits, penetration testing, cloud and network security reviews, ISO and SOC assessments, and privacy audits.', { type: 'collection', section: 'Service categories' });

category(REG, 'Regulatory Cybersecurity Audits in India | CyberAries',
  'Cybersecurity audits for RBI, SEBI, NSE, BSE, IRDAI and UIDAI regulated entities, carried out by an independent registered system auditor.');
domain(D.bank, REG, 'RBI Cybersecurity Audits for Banks & NBFCs | CyberAries',
  'Independent audits against RBI cybersecurity requirements for banks, NBFCs and payment system operators, with clear findings and evidence.');
domain(D.cap, REG, 'SEBI, NSE & BSE Cyber Audits for Brokers | CyberAries',
  'Cyber and system audits for stock brokers, depository participants and other SEBI regulated entities by a registered auditor for NSE, BSE, MCX, CDSL and NSDL.');
domain(D.gov, REG, 'IRDAI, UIDAI & Data Localisation Audits | CyberAries',
  'Audit services for insurers, Aadhaar user agencies and payment firms covering IRDAI ISNP, UIDAI AUA/KUA and data localisation requirements.');
category(OFF, 'Penetration Testing & Offensive Security | CyberAries',
  'Web, mobile, API and thick client penetration testing, secure code review, red teaming and vulnerability assessment for organisations in India.');
domain(D.app, OFF, 'Application Penetration Testing Services | CyberAries',
  'Manual and automated security testing for web, mobile, API and thick client applications, with proof of each finding and a retest after fixes.');
domain(D.code, OFF, 'Secure Code Review, SAST & DAST Services | CyberAries',
  'Find insecure code before release with source code review plus static and dynamic application security testing.');
domain(D.adv, OFF, 'Red Teaming & Vulnerability Assessment | CyberAries',
  'Test how your people, processes and systems hold up against a real attacker with red team exercises and vulnerability assessments.');
category(INF, 'Cloud & Network Security Assessments | CyberAries',
  'Security reviews and penetration tests for cloud platforms, containers, networks, wireless and firewalls.');
domain(D.it, INF, 'IT Infrastructure Services | CyberAries',
  'IT infrastructure services covering networks, servers, storage, virtualisation and endpoints.', { noindex: true });
domain(D.cloud, INF, 'Cloud Security Assessment Services | CyberAries',
  'Configuration reviews and penetration testing for AWS, Azure and Google Cloud, plus container and Kubernetes security assessments.');
domain(D.net, INF, 'Network Security Testing Services | CyberAries',
  'Internal and external network penetration testing, wireless security testing and firewall rule reviews.');
category(COM, 'ISO, SOC & PCI DSS Compliance Assessments | CyberAries',
  'Audits and readiness assessments for ISO 27001, ISO 22301, ISO 20000, ISO 42001, SOC 1, SOC 2, PCI DSS and SWIFT CSP.');
domain(D.iso, COM, 'ISO 27001, 22301, 20000 & 42001 Audits | CyberAries',
  'Gap assessments and audits against ISO standards for information security, business continuity, IT service management and AI governance.');
domain(D.att, COM, 'SOC 1, SOC 2, PCI DSS & SWIFT Assessments | CyberAries',
  'Readiness and gap assessments for SOC 1, SOC 2, PCI DSS, SWIFT CSP and FedRAMP requirements.');
category(PRI, 'Data Privacy Audits: DPDP Act, GDPR & More | CyberAries',
  'Privacy audits and assessments covering the DPDP Act, GDPR, CCPA, HIPAA, ISO 27701 and ISO 27018.');
domain(D.gpl, PRI, 'GDPR, CCPA & HIPAA Privacy Assessments | CyberAries',
  'Check where you stand against GDPR, CCPA/CPRA and HIPAA with an independent privacy assessment.');
domain(D.ipl, PRI, 'DPDP Act Audit & DPIA Services in India | CyberAries',
  'Assessments against the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025, including Data Protection Impact Assessments.');
domain(D.pf, PRI, 'ISO 27701 & ISO 27018 Privacy Audits | CyberAries',
  'Assessments against ISO 27701 for privacy information management and ISO 27018 for personal data in public clouds.');
category(CON, 'Forensic Audit, Incident Response & NIST | CyberAries',
  'Digital forensic audits, ransomware investigation and assessments against NIST SP 800-53 and NIST SP 800-171.');
domain(D.for, CON, 'Digital Forensics & Ransomware Response | CyberAries',
  'Digital forensic investigation and ransomware incident response for organisations dealing with a breach, fraud or data loss.');
domain(D.lead, CON, 'Managed Security Leadership | CyberAries',
  'Information about managed security and privacy leadership services.', { noindex: true });
domain(D.fed, CON, 'NIST SP 800-53 & 800-171 Assessments | CyberAries',
  'Gap assessments against NIST SP 800-53, NIST SP 800-171 and CMMC for organisations working with US federal data.');

// ---- Regulatory audit ----------------------------------------------
service('/services/regulatory/rbi-cyber-framework', 'RBI Cyber Security Framework Audit', REG, D.bank, 'RBI Cyber Security Framework Audit for Banks | CyberAries',
  'Independent audit against the RBI Cyber Security Framework for commercial and urban co-operative banks, covering governance, baseline controls and response.');
service('/services/regulatory/rbi-nbfc-guidelines', 'RBI NBFC Cyber Security Audit', REG, D.bank, 'RBI NBFC Cyber Security & IT Audit | CyberAries',
  'Cybersecurity and IT audits for NBFCs against RBI requirements, matched to your scale, operations and digital lending footprint.');
service('/services/regulatory/rbi-payment-systems', 'RBI Payment Systems Audit', REG, D.bank, 'RBI Payment System Audit Services | CyberAries',
  'Security audits for payment system operators covering cards, UPI, wallets and settlement systems against RBI requirements.');
service('/services/regulatory/sebi-cyber-audit', 'SEBI Cyber Security Audit (CSCRF)', REG, D.cap, 'SEBI CSCRF Cyber Audit Services in India | CyberAries',
  'SEBI cyber audits under the Cybersecurity and Cyber Resilience Framework (CSCRF) for brokers, AIFs, AMCs and other SEBI regulated entities.');
service('/services/regulatory/nse-cyber-audit', 'NSE Cyber Security & System Audit', REG, D.cap, 'NSE System Audit & Cyber Audit for Brokers | CyberAries',
  'NSE system audits and cyber audits for trading members by CyberAries, a registered system auditor for NSE, BSE, MCX, CDSL and NSDL.');
service('/services/regulatory/bse-cyber-audit', 'BSE Cyber Security & System Audit', REG, D.cap, 'BSE System Audit & Cyber Audit for Brokers | CyberAries',
  'BSE system audits and cyber audits for trading members by CyberAries, a registered system auditor for BSE, NSE, MCX, CDSL and NSDL.');
service('/services/regulatory/mcx-system-audit', 'MCX System Audit', REG, D.cap, 'MCX System Audit for Commodity Members | CyberAries',
  'System audit for Multi Commodity Exchange members by a registered system auditor: order flow, risk limits, algo controls, access, logs and disaster recovery.');
service('/services/regulatory/depository-participant-audit', 'CDSL and NSDL Depository Participant Audit', REG, D.cap, 'CDSL & NSDL Depository Participant Audit | CyberAries',
  'System and SEBI CSCRF cyber audits for depository participants by a registered auditor for CDSL and NSDL. See your category, audit frequency and deadlines.');
service('/services/regulatory/cscrf-aif-audit', 'SEBI CSCRF Audit for AIFs and Venture Funds', REG, D.cap, 'SEBI CSCRF Audit for AIFs & Venture Funds | CyberAries',
  'What SEBI CSCRF asks of AIF and venture fund managers: category by corpus, yearly VAPT, cyber audit above Rs 3,000 crore, and self-certification below it.');
service('/services/regulatory/data-localization', 'Data Localisation Audit', REG, D.gov, 'RBI Data Localisation Audit Services | CyberAries',
  'Audit of where payment and personal data is stored and processed, mapped to the RBI payment data storage circular.');
service('/services/regulatory/irdai-isnp', 'IRDAI ISNP Security Audit', REG, D.gov, 'IRDAI ISNP Security Audit for Insurers | CyberAries',
  'Security audits for Insurance Self Network Platforms against IRDAI requirements, delivered with our CERT-In empanelled partner.');
service('/services/regulatory/uidai-compliance', 'UIDAI AUA/KUA Compliance Audit', REG, D.gov, 'UIDAI AUA/KUA Aadhaar Compliance Audit | CyberAries',
  'Aadhaar security audits for Authentication and KYC User Agencies against UIDAI requirements, delivered with our CERT-In empanelled partner.');

// ---- Offensive security --------------------------------------------
service('/services/web-app-security', 'Web Application Security Testing', OFF, D.app, 'Web Application Penetration Testing (VAPT) | CyberAries',
  'Web application VAPT aligned to OWASP. Manual business logic testing, controlled exploitation, a clear report and a retest after fixes.');
service('/services/mobile-app-security', 'Mobile Application Security Testing', OFF, D.app, 'Mobile App Penetration Testing: Android & iOS | CyberAries',
  'Android and iOS app security testing with OWASP MASTG aligned checks, reverse engineering and API testing.');
service('/services/api-security', 'API Security Testing', OFF, D.app, 'API Penetration Testing: REST, SOAP, GraphQL | CyberAries',
  'API security testing against the OWASP API Security Top 10, covering authorisation, data exposure and business logic flaws.');
service('/services/thick-client-security', 'Thick Client Security Testing', OFF, D.app, 'Thick Client Application Security Testing | CyberAries',
  'Security testing for desktop and thick client software such as trading, ERP and enterprise applications.');
service('/services/sast-dast', 'SAST & DAST', OFF, D.code, 'SAST & DAST Application Security Testing | CyberAries',
  'Static and dynamic application security testing to find vulnerabilities in code and in running applications.');
service('/services/source-code-review', 'Source Code Review', OFF, D.code, 'Secure Source Code Review Services | CyberAries',
  'Manual and tool-assisted source code review to find security flaws and logic errors before they reach production.');
service('/services/red-teaming', 'Red Teaming', OFF, D.adv, 'Red Team Assessment Services in India | CyberAries',
  'Goal-based red team exercises that test how well your organisation detects and responds to a realistic attack.');
service('/services/vulnerability-assessment', 'Vulnerability Assessment', OFF, D.adv, 'Vulnerability Assessment Services in India | CyberAries',
  'Find, rank and track security weaknesses across networks, servers and applications with a structured vulnerability assessment.');

// ---- Infrastructure & cloud ----------------------------------------
service('/services/cloud/config-review', 'Cloud Configuration Review', INF, D.cloud, 'Cloud Configuration Review: AWS, Azure, GCP | CyberAries',
  'Review of AWS, Azure and Google Cloud settings to find misconfigurations, excess access and compliance gaps.');
service('/services/cloud/penetration-testing', 'Cloud Penetration Testing', INF, D.cloud, 'Cloud Penetration Testing: AWS, Azure, GCP | CyberAries',
  'Controlled attacks against AWS, Azure and Google Cloud environments to show which weaknesses can really be exploited.');
service('/services/cloud/container-k8s-security', 'Container & Kubernetes Security', INF, D.cloud, 'Container & Kubernetes Security Assessment | CyberAries',
  'Security assessment for Docker containers, images and Kubernetes clusters, covering configuration, access and runtime risks.');
service('/services/network-security', 'Network Security Testing', INF, D.net, 'Network Penetration Testing (VAPT) Services | CyberAries',
  'Internal and external network penetration testing to find misconfigurations and weaknesses before an attacker does.');
service('/services/wireless-security', 'Wireless Security Testing', INF, D.net, 'Wireless (Wi-Fi) Penetration Testing Services | CyberAries',
  'Wi-Fi security testing for weak encryption, rogue access points and poor segmentation across your offices.');
service('/services/firewall-rule-review', 'Firewall Rule Review', INF, D.net, 'Firewall Rule Review & Audit Services | CyberAries',
  'Independent firewall rule review to find redundant, conflicting and overly permissive rules, with practical recommendations.');
service('/services/infrastructure/network-architecture', 'Network Architecture Design', INF, D.it, 'Network Architecture Design | CyberAries',
  'Information about network architecture design services.', { noindex: true });
service('/services/infrastructure/server-storage', 'Server & Storage Setup', INF, D.it, 'Server & Storage Setup | CyberAries',
  'Information about server and storage setup services.', { noindex: true });
service('/services/infrastructure/virtualization', 'Virtualization Setup', INF, D.it, 'Virtualization & Platform Setup | CyberAries',
  'Information about virtualization and platform setup services.', { noindex: true });
service('/services/infrastructure/endpoint-management', 'Endpoint Management', INF, D.it, 'Endpoint Management | CyberAries',
  'Information about endpoint management services.', { noindex: true });

// ---- Compliance ----------------------------------------------------
service('/services/compliance/iso-27001', 'ISO 27001', COM, D.iso, 'ISO 27001:2022 Audit & Assessment Services | CyberAries',
  'ISO/IEC 27001:2022 gap assessments and audits from a firm that is itself ISO/IEC 27001:2022 certified.');
service('/services/compliance/iso-22301', 'ISO 22301', COM, D.iso, 'ISO 22301 Business Continuity Audit | CyberAries',
  'Assessment of your business continuity management system against ISO 22301:2019, from impact analysis to recovery testing.');
service('/services/compliance/iso-20000', 'ISO 20000', COM, D.iso, 'ISO 20000-1 IT Service Management Audit | CyberAries',
  'Assessment of your IT service management system against ISO/IEC 20000-1:2018.');
service('/services/compliance/iso-42001', 'ISO 42001', COM, D.iso, 'ISO 42001 AI Management System Audit | CyberAries',
  'Assessment of how you govern AI against ISO/IEC 42001:2023, the international standard for AI management systems.');
service('/services/soc-compliance/soc-1', 'SOC 1', COM, D.att, 'SOC 1 Readiness Assessment Services | CyberAries',
  'Prepare for a SOC 1 report with an independent readiness assessment of controls that affect customer financial reporting.');
service('/services/soc-compliance/soc-2', 'SOC 2', COM, D.att, 'SOC 2 Type I & II Readiness Assessment | CyberAries',
  'SOC 2 readiness assessment against the Trust Services Criteria for SaaS, cloud and technology service companies.');
service('/services/compliance/pci-dss', 'PCI DSS', COM, D.att, 'PCI DSS v4 Gap Assessment Services | CyberAries',
  'PCI DSS gap assessment for organisations that store, process or transmit card data, with scoping and testing support.');
service('/services/compliance/swift', 'SWIFT CSP', COM, D.att, 'SWIFT CSP Independent Assessment | CyberAries',
  'Independent assessment against the SWIFT Customer Security Controls Framework for banks and financial institutions.');
service('/services/compliance/fedramp', 'FedRAMP', COM, D.att, 'FedRAMP Readiness Assessment | CyberAries',
  'FedRAMP gap and readiness assessment for cloud service providers planning to work with US federal agencies.');

// ---- Privacy -------------------------------------------------------
service('/services/compliance/iso-27701', 'ISO 27701', PRI, D.pf, 'ISO 27701 Privacy Management Audit | CyberAries',
  'Assessment of your privacy information management system against ISO/IEC 27701.');
service('/services/compliance/iso-27018', 'ISO 27018', PRI, D.pf, 'ISO 27018 Cloud Privacy Assessment | CyberAries',
  'Assessment of how personal data is protected in public cloud services against ISO/IEC 27018.');
service('/services/privacy/dpdp', 'DPDP Act Compliance', PRI, D.ipl, 'DPDP Act Compliance Audit & Assessment | CyberAries',
  'Find out where you stand against the DPDP Act, 2023 and DPDP Rules, 2025. Gap assessment covering consent, notices, security and data principal rights.');
service('/services/privacy/dpia', 'Data Protection Impact Assessment', PRI, D.ipl, 'Data Protection Impact Assessment (DPIA) | CyberAries',
  'Data Protection Impact Assessments for high-risk processing under GDPR and the DPDP Act, from screening to a documented result.');
service('/services/privacy/gdpr', 'GDPR Compliance', PRI, D.gpl, 'GDPR Compliance Assessment for Companies in India | CyberAries',
  'GDPR gap assessment for companies in India that handle EU personal data, covering data flows, rights requests and transfers.');
service('/services/privacy/ccpa', 'CCPA/CPRA Compliance', PRI, D.gpl, 'CCPA & CPRA Compliance Assessment | CyberAries',
  'Assessment against California privacy law covering data inventory, opt-out rights and consumer requests.');
service('/services/privacy/hipaa', 'HIPAA Compliance', PRI, D.gpl, 'HIPAA Security Risk Assessment Services | CyberAries',
  'HIPAA security risk analysis for healthcare providers and business associates that handle US patient data.');

// ---- Strategic consulting ------------------------------------------
service('/services/consulting/forensic-audit', 'Forensic Audit & Investigation', CON, D.for, 'Digital Forensic Audit & Investigation | CyberAries',
  'Digital forensic investigation after a cyber incident, data breach or fraud, with evidence preserved and documented.');
service('/services/consulting/ransomware-recovery', 'Ransomware Recovery', CON, D.for, 'Ransomware Response & Recovery Services | CyberAries',
  'Help containing a ransomware attack, checking backups, removing the attacker and restoring systems safely.');
service('/services/consulting/nist-800-53', 'NIST SP 800-53', CON, D.fed, 'NIST SP 800-53 Assessment Services | CyberAries',
  'Gap assessment against NIST SP 800-53 security and privacy controls for contractors and cloud providers.');
service('/services/consulting/nist-800-171', 'NIST SP 800-171 & CMMC', CON, D.fed, 'NIST SP 800-171 & CMMC Readiness Assessment | CyberAries',
  'Readiness assessment against NIST SP 800-171 and CMMC for suppliers that handle Controlled Unclassified Information.');
service('/services/consulting/virtual-ciso', 'Virtual CISO', CON, D.lead, 'Virtual CISO | CyberAries',
  'Information about virtual CISO services.', { noindex: true });
service('/services/consulting/dpo-service', 'DPO as a Service', CON, D.lead, 'DPO as a Service | CyberAries',
  'Information about Data Protection Officer services.', { noindex: true });

// ---- Industries ----------------------------------------------------
const industry = (slug, name, title, description) => add(`/industries/${slug}`, name, title, description, { section: 'Industries' });
industry('bfsi', 'BFSI', 'Cybersecurity Audits for Banks & Financial Firms | CyberAries',
  'Cybersecurity audits and penetration testing for banks, NBFCs, brokers, insurers and fintechs, mapped to RBI, SEBI and IRDAI requirements.');
industry('government', 'Government', 'Cybersecurity Audits for Government Bodies | CyberAries',
  'Security audits and testing for government departments and public sector bodies, delivered with our CERT-In empanelled partner.');
industry('technology', 'Technology', 'Security Testing for SaaS & Technology Firms | CyberAries',
  'Application, API and cloud security testing plus SOC 2 and ISO 27001 assessments for software and SaaS companies.');
industry('education', 'Education', 'Cybersecurity for Schools & Universities | CyberAries',
  'Security assessments that help schools, universities and edtech firms protect student records and online learning platforms.');
industry('healthcare', 'Healthcare', 'Healthcare Cybersecurity Audits & VAPT | CyberAries',
  'Security audits and testing for hospitals, diagnostics and healthtech firms that hold sensitive patient data.');
industry('manufacturing', 'Manufacturing', 'Manufacturing & OT Cybersecurity Audits | CyberAries',
  'Security assessments for manufacturers covering plant networks, operational technology, suppliers and intellectual property.');

// ---- Resources -----------------------------------------------------
const RES_CASES = { name: 'Case Studies', path: '/resources/case-studies' };
const RES_NEWS = { name: 'News & Insights', path: '/resources/news' };
add(RES_CASES.path, RES_CASES.name, 'Cybersecurity Case Studies | CyberAries',
  'Anonymised examples of CyberAries audit, privacy and penetration testing engagements and what changed as a result.', { type: 'collection', section: 'Resources' });
add(RES_NEWS.path, RES_NEWS.name, 'Cybersecurity News & Insights | CyberAries',
  'Plain-English articles on security testing, ISO 27001, API security and regulation from the CyberAries team.', { type: 'collection', section: 'Resources' });
add('/resources/survey/grc', 'GRC Survey', 'GRC Readiness Survey | CyberAries', 'Governance, risk and compliance readiness survey.', { noindex: true });
add('/resources/survey/dpdpa', 'DPDPA Survey', 'DPDPA Readiness Survey | CyberAries', 'DPDP Act readiness survey.', { noindex: true });
add('/resources/survey/tprm', 'TPRM Survey', 'Third-Party Risk Survey | CyberAries', 'Third-party risk management survey.', { noindex: true });

const clip = (text, max = 155) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;.]$/, '')}…`);
const brand = (t) => (t.length + 13 <= 65 ? `${t} | CyberAries` : clip(t, 65));
insightsData.forEach((a) => add(`/resources/news/${a.id}`, a.title, brand(a.title), clip(a.subtitle),
  { type: 'article', trail: [HOME, RES_NEWS], section: 'Resources', datePublished: new Date(`${a.date} UTC`).toISOString().slice(0, 10) }));
caseStudiesData.forEach((c) => add(`/resources/case-studies/${c.id}`, c.title, brand(c.title), clip(c.subtitle),
  { trail: [HOME, RES_CASES], section: 'Resources' }));

// ---- Unlisted ------------------------------------------------------
add('/internal-hr-onboarding-7x9k2', 'HR Onboarding', 'HR Onboarding | CyberAries', 'Internal form.', { noindex: true, nofollow: true });
add('/sentinelAI', 'SentinelAI', 'SentinelAI | CyberAries', 'SentinelAI.', { noindex: true });

export const NOT_FOUND = {
  path: null, name: 'Page not found', title: 'Page Not Found | CyberAries',
  description: 'This page does not exist or has moved.', type: 'page', trail: [HOME], noindex: true,
};

export const allPages = Object.values(pages);

export const getPage = (pathname) => {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return pages[clean] || NOT_FOUND;
};
