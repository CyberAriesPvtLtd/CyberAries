// Anonymised engagements shown on /resources/case-studies.
export const caseStudiesData = [
  {
    id: "iso-27001-readiness",
    category: "GRC & Compliance",
    title: "ISO 27001 Readiness for a Growing Technology Business",
    subtitle: "Developing a structured, auditable security framework to satisfy enterprise constraints and improve overall information security governance.",
    challenge: "The organization needed a structured information security management framework to support enterprise requirements and improve its overall security posture. Fragmented policies, incomplete risk records, and lack of consistent evidence management created barriers during customer security questionnaires.",
    engagement: [
      "ISMS Gap Assessment & Scope Definition",
      "Asset Identification and Risk Assessment / Treatment Planning",
      "Policy, Procedure, and Security Controls Development",
      "Control Mapping (Annex A Controls Framework)",
      "Evidence Management & Preparation Support",
      "Internal Auditing and Dry Run Assessment Readiness",
      "External Certification Support & Audit Preparation"
    ],
    outcome: "A structured, certified, and auditable security framework aligned fully with ISO 27001 requirements. The business achieved certification readiness, establishing repeatable governance policies and resolving vendor security review bottlenecks.",
    relatedServices: [
      { name: "GRC & Compliance", link: "/services/regulatory-audit" },
      { name: "ISO 27001", link: "/services/compliance/iso-27001" },
      { name: "IT Risk Assessment", link: "/services" }
    ]
  },
  {
    id: "privacy-healthcare",
    category: "Privacy & Data Protection",
    title: "Privacy Readiness for a Healthcare & Diagnostics Organization",
    subtitle: "Conducting data privacy maturity mapping and establishing a data-flow governance model to protect sensitive patient records.",
    challenge: "The organization handled sensitive personal and healthcare-related information across multiple applications, operational centers, and partner networks. Challenges included lack of data-flow transparency, consent tracking inconsistencies, and unclear data principal request handling policies.",
    engagement: [
      "Data Inventory Mapping & Flow Analysis",
      "Privacy Impact Assessment (PIA) on Patient Records",
      "Consent & Notice Policy Review",
      "Retention & De-identification Assessment",
      "Privacy Governance Documentation & Procedures",
      "Regulatory Readiness Gap Assessment (including DPDP Act context)"
    ],
    outcome: "A robust privacy governance framework with clear ownership, documented personal data flows, and active consent controls. The organization resolved compliance concerns and aligned operational practices with international data protection requirements.",
    relatedServices: [
      { name: "Global Privacy Laws", link: "/services/data-privacy/global-privacy-laws" },
      { name: "Indian Privacy Laws", link: "/services/data-privacy/indian-privacy-laws" },
      { name: "Privacy Frameworks", link: "/services/compliance/iso-27701" }
    ]
  },
  {
    id: "risk-based-it-audit",
    category: "IT Audit & Risk",
    title: "Building a Risk-Based IT Audit Program for a Financial Services Organization",
    subtitle: "Establishing critical control reviews and evidence matrices to ensure continuous compliance and satisfy regulatory expectations.",
    challenge: "A leading financial services provider required a structured, repeatable IT audit methodology to systematically review access controls, change management workflows, and third-party risk management parameters.",
    engagement: [
      "IT Risk Assessment & Universe Definition",
      "Audit Charter and Risk-based Scheduling Plans",
      "Control Effectiveness Testing (Design & Operating)",
      "Evidence Collection Framework & Validation",
      "Findings Classification and Remediation Matrices",
      "Executive Dashboard Reporting & Management Reviews"
    ],
    outcome: "A fully functional risk-based IT audit program providing executive visibility into control compliance, auditable change tracks, and structured findings remediation systems to address regulatory scrutiny.",
    relatedServices: [
      { name: "RBI Compliance", link: "/services/regulatory-audit" },
      { name: "SOC 2 Attestation Readiness", link: "/services/soc-compliance/soc-2" },
      { name: "IT Risk Management", link: "/services" }
    ]
  },
  {
    id: "vapt-app-security",
    category: "VAPT & Security Testing",
    title: "Strengthening an Enterprise Application Security Posture",
    subtitle: "Executing deep penetration testing and code review to protect core business platforms from exploitation.",
    challenge: "The client needed deep, human-led validation of their production application and API ecosystems, going beyond basic automated vulnerability scanners to identify logical flaws and access control bypasses.",
    engagement: [
      "Web Application Penetration Testing (OWASP Top 10)",
      "RESTful API & Endpoint Security Verification",
      "Authentication and Business Logic Attack Scenarios",
      "Manual Exploit Validation & False-Positive Elimination",
      "Prioritized Risk Reporting & Severity Classification",
      "Developer Remediation Walkthroughs & Retesting"
    ],
    outcome: "Elimination of high-severity application risks, secure API authentication controls, and a developer roadmap to maintain security health across the application lifecycle.",
    relatedServices: [
      { name: "Web App Security", link: "/services/web-app-security" },
      { name: "API Security Testing", link: "/services/api-security" },
      { name: "VAPT Services", link: "/services/vulnerability-assessment" }
    ]
  },
  {
    id: "infrastructure-network-security",
    category: "Network & Infrastructure Security",
    title: "Securing a Distributed Enterprise Infrastructure",
    subtitle: "Reviewing network architecture, firewall rule policies, and configuration baselines to enforce network segmentation.",
    challenge: "A geographically distributed infrastructure suffered from inconsistent configuration management, over-permissive firewall configurations, and lack of granular segmentation between business units.",
    engagement: [
      "Network Architecture & Topology Assessment",
      "Firewall Rule-Base Analysis & Optimization",
      "Internal Segmentation & Access Control Review",
      "Server & Active Directory Hardening Reviews",
      "Secure Baseline Audits against CIS Benchmarks",
      "Infrastructure Risk Remediation Priority Mapping"
    ],
    outcome: "Optimized firewall configurations, a defined segmentation matrix to contain threats, and a robust baseline hardening guide implemented across distributed locations.",
    relatedServices: [
      { name: "Network Security Review", link: "/services/network-security" },
      { name: "Firewall Rule Review", link: "/services/firewall-rule-review" },
      { name: "Cloud Config Review", link: "/services/cloud/config-review" }
    ]
  },
  {
    id: "security-governance",
    category: "Security Governance",
    title: "Establishing a Practical Cybersecurity Governance Framework",
    subtitle: "Transitioning an organization from ad-hoc security actions to a formalized, metric-driven security governance model.",
    challenge: "The organization needed to consolidate fragmented security tasks into a structured, unified governance approach aligned with business strategies and compliance requirements.",
    engagement: [
      "Governance Maturity Mapping & Gap Analysis",
      "Security Policy Framework & Standards Authoring",
      "Control Ownership and RACI Matrix Assignment",
      "IT Security Risk Register Implementation",
      "KPI & Security Metric Dashboard Definitions",
      "Management Reporting & Incident Response Frameworks"
    ],
    outcome: "An operational cybersecurity governance model with defined roles, standard policies, measurable metrics, and a regular cadence of risk reviews for management decision-making.",
    relatedServices: [
      { name: "Consulting Services", link: "/services/strategic-consulting" },
      { name: "Compliance Mapping", link: "/services/compliance/iso-27001" },
      { name: "Risk Management", link: "/services" }
    ]
  }
];
