// What people come to us for, used on Home and /which-audit. Keep the whole
// range in view: testing first, regulator audits as one row among several.
// CyberAries tests and assesses; it does not build or run what it checks.
const s = (path, label) => ({ to: `/services/${path}`, label });

export const goalHead = ['If you want to', 'You need', 'What we do'];
export const goals = [
  {
    id: 'find-weaknesses', title: 'Find your weak points before an attacker does', by: 'Vulnerability assessment and penetration testing (VAPT)',
    need: 'We test your apps, APIs, networks and cloud the way an attacker would, show what can really be broken into, and test again once it is fixed.',
    links: [s('web-app-security', 'Web apps'), s('mobile-app-security', 'Mobile apps'), s('api-security', 'APIs'), s('network-security', 'Networks'), s('cloud/penetration-testing', 'Cloud'), s('wireless-security', 'Wi-Fi'), s('thick-client-security', 'Desktop software')],
  },
  {
    id: 'real-attack', title: 'See if your team would notice a real attack', by: 'Red team exercise',
    need: 'We go after one agreed goal, such as customer data, and record what your people and tools caught and what they missed.',
    links: [s('red-teaming', 'Red teaming')],
  },
  {
    id: 'release', title: 'Release software safely', by: 'Code review and application scanning',
    need: 'We look for security flaws in the code and in the running application, so they are found before your customers use it.',
    links: [s('source-code-review', 'Source code review'), s('sast-dast', 'SAST and DAST')],
  },
  {
    id: 'setup', title: 'Know your cloud and network are set up securely', by: 'Configuration review',
    need: 'We compare your cloud accounts, containers and firewall rules with accepted secure settings and list what to change first.',
    links: [s('cloud/config-review', 'Cloud settings'), s('cloud/container-k8s-security', 'Containers and Kubernetes'), s('firewall-rule-review', 'Firewall rules')],
  },
  {
    id: 'customer-proof', title: 'Show customers they can trust you', by: 'Assessment against a security standard',
    need: 'We check where you stand against the standard your customers ask for, and what is missing before the certificate or report.',
    links: [s('compliance/iso-27001', 'ISO 27001'), s('soc-compliance/soc-2', 'SOC 2'), s('compliance/pci-dss', 'PCI DSS'), s('compliance/iso-42001', 'ISO 42001 for AI'), s('compliance', 'All standards')],
  },
  {
    id: 'regulator', title: 'Meet a regulator\u2019s audit', by: 'Regulatory or system audit',
    need: 'We audit banks, NBFCs, insurers, payment firms, brokers and funds against the rules that apply to them.',
    links: [s('regulatory-audit/banking-finance', 'RBI'), s('regulatory-audit/capital-markets', 'SEBI and exchanges'), s('regulatory/irdai-isnp', 'IRDAI'), s('regulatory/uidai-compliance', 'UIDAI')],
  },
  {
    id: 'privacy', title: 'Handle personal data correctly', by: 'Privacy assessment',
    need: 'We check what personal data you hold, how you ask for consent, who can see it and how you would respond to a breach.',
    links: [s('privacy/dpdp', 'DPDP Act'), s('privacy/gdpr', 'GDPR'), s('privacy/hipaa', 'HIPAA'), s('privacy/dpia', 'Impact assessment')],
  },
  {
    id: 'incident', title: 'Find out what happened after an incident', by: 'Forensic investigation',
    need: 'We trace how the attacker got in and what they reached, and keep the evidence in order for your board, insurer or lawyers.',
    links: [s('consulting/forensic-audit', 'Forensic audit'), s('consulting/ransomware-recovery', 'Ransomware')],
  },
];

export const sectorHead = ['If you are a', 'Often asked for by', 'What you usually need'];
export const sectors = [
  {
    id: 'software', title: 'Software or SaaS company', by: 'Customers, investors, ISO 27001, SOC 2',
    need: 'Web, mobile, API and cloud penetration testing before a big release or a customer review, and an ISO 27001 or SOC 2 assessment when buyers ask for one.',
    links: [s('web-app-security', 'Web testing'), s('api-security', 'API testing'), s('soc-compliance/soc-2', 'SOC 2'), { to: '/industries/technology', label: 'Technology' }],
  },
  {
    id: 'bank-nbfc', title: 'Bank, NBFC or payment company', by: 'RBI, card networks, SWIFT',
    need: 'Checks against the RBI rules for your licence, regular penetration testing, and for payment firms an audit of where payment data is stored.',
    links: [s('regulatory/rbi-cyber-framework', 'Banks'), s('regulatory/rbi-nbfc-guidelines', 'NBFCs'), s('regulatory/rbi-payment-systems', 'Payment systems'), s('regulatory/data-localization', 'Data localisation')],
  },
  {
    id: 'capital-markets', title: 'Broker, depository participant or fund manager', by: 'SEBI, NSE, BSE, MCX, CDSL, NSDL',
    need: 'VAPT every year, and usually a system audit or a cyber audit as well. Which ones, and how often, depends on your registration and size.',
    links: [s('regulatory-audit/capital-markets', 'Capital market audits'), { to: '/sebi-cscrf-guide', label: 'Check your SEBI category' }],
  },
  {
    id: 'insurer', title: 'Insurer or online insurance platform', by: 'IRDAI',
    need: 'An audit of your self-network platform and the controls around policyholder data, with penetration testing of the platform itself.',
    links: [s('regulatory/irdai-isnp', 'IRDAI audit'), s('web-app-security', 'Web testing')],
  },
  {
    id: 'healthcare', title: 'Hospital, lab or healthtech company', by: 'DPDP Act, partners, HIPAA for US patient data',
    need: 'Testing of patient apps, portals and hospital networks, and a check of how patient records are protected.',
    links: [{ to: '/industries/healthcare', label: 'Healthcare' }, s('privacy/hipaa', 'HIPAA'), s('network-security', 'Network testing')],
  },
  {
    id: 'online-store', title: 'Online store or any business that takes cards', by: 'PCI DSS, DPDP Act',
    need: 'Testing of your website, app and checkout, and a PCI DSS gap assessment if you store, process or send card data.',
    links: [s('compliance/pci-dss', 'PCI DSS'), s('web-app-security', 'Web testing'), s('mobile-app-security', 'Mobile testing')],
  },
  {
    id: 'manufacturer', title: 'Manufacturer', by: 'Customers, ISO 27001',
    need: 'Testing of office and plant networks, a firewall review, and a check of supplier access and design data.',
    links: [{ to: '/industries/manufacturing', label: 'Manufacturing' }, s('network-security', 'Network testing'), s('firewall-rule-review', 'Firewall review')],
  },
  {
    id: 'education', title: 'School, university or edtech company', by: 'DPDP Act, parents and partners',
    need: 'Testing of student portals and learning apps, and a check of how student records are stored and shared.',
    links: [{ to: '/industries/education', label: 'Education' }, s('web-app-security', 'Web testing'), s('privacy/dpdp', 'DPDP assessment')],
  },
  {
    id: 'government', title: 'Government department or public sector body', by: 'Government security requirements, UIDAI',
    need: 'Security audits of websites, applications and Aadhaar systems. Where CERT-In sign-off is needed, we deliver with our CERT-In empanelled partner.',
    links: [{ to: '/industries/government', label: 'Government' }, s('regulatory/uidai-compliance', 'UIDAI audit')],
  },
  {
    id: 'any-business', title: 'Any other business', by: 'DPDP Act, customers, cyber insurers',
    need: 'A VAPT once a year and after big changes, and a check of how you handle personal data before the main DPDP duties begin on 13 May 2027.',
    links: [s('vulnerability-assessment', 'VAPT'), s('privacy/dpdp', 'DPDP assessment')],
  },
];
