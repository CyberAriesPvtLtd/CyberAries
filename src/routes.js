// Route table. Each page is its own chunk so visitors only download the page
// they open. Every path here needs a matching entry in src/seo/pages.js.
import React from 'react';

// Like React.lazy, but renders synchronously once the chunk has loaded.
// That lets index.js load the first page's chunk before mounting (no blank
// flash over the prerendered HTML) and lets the prerenderer use renderToString.
const page = (load) => {
  let Loaded = null;
  let pending = null;
  const preload = () => {
    if (!pending) {
      pending = load().then((mod) => { Loaded = mod.default; return mod; });
      pending.catch(() => { pending = null; });
    }
    return pending;
  };
  const Lazy = React.lazy(preload);
  const Page = (props) => (Loaded ? <Loaded {...props} /> : <Lazy {...props} />);
  Page.preload = preload;
  return Page;
};

const HROnboarding = page(() => import('./pages/HROnboarding'));
const Home = page(() => import('./components/Home'));
const Careers = page(() => import('./components/Careers'));
const About = page(() => import('./components/about'));
const Contact = page(() => import('./components/contact'));
const Appointment = page(() => import('./components/appointment'));
const TermsConditions = page(() => import('./components/TermsConditions'));
const PrivacyPolicy = page(() => import('./components/PrivacyPolicy'));
const AprilFool = page(() => import('./pages/AprilFool.jsx'));
const NewsAndInsights = page(() => import('./pages/NewsAndInsights'));
const NewsArticleDetail = page(() => import('./pages/NewsArticleDetail'));
const CaseStudies = page(() => import('./pages/CaseStudies'));
const CaseStudyDetail = page(() => import('./pages/CaseStudyDetail'));
const GRC = page(() => import('./components/GRC'));
const DPDPA = page(() => import('./components/DPDPA'));
const TPRM = page(() => import('./components/TPRM.jsx'));
const BFSI = page(() => import('./pages/industries/BFSI'));
const Government = page(() => import('./pages/industries/Government'));
const Technology = page(() => import('./pages/industries/Technology'));
const Education = page(() => import('./pages/industries/Education'));
const Healthcare = page(() => import('./pages/industries/Healthcare'));
const Manufacturing = page(() => import('./pages/industries/Manufacturing'));
const ServiceCategoryPage = page(() => import('./pages/Services/ServiceCategoryPage'));
const SolutionDomainPage = page(() => import('./pages/Services/SolutionDomainPage'));
const RBICyberFramework = page(() => import('./pages/Services/regulatory audit/Banking & Finance/RBICyberFramework'));
const RBINBFCGuidelines = page(() => import('./pages/Services/regulatory audit/Banking & Finance/RBINBFCGuidelines'));
const RBIPaymentSystems = page(() => import('./pages/Services/regulatory audit/Banking & Finance/RBIPaymentSystems'));
const BSECyberAudit = page(() => import('./pages/Services/regulatory audit/Capital Markets/BSECyberAudit'));
const NSECyberAudit = page(() => import('./pages/Services/regulatory audit/Capital Markets/NSECyberAudit'));
const SEBICyberAudit = page(() => import('./pages/Services/regulatory audit/Capital Markets/SEBICyberAudit'));
const DataLocalizationAudit = page(() => import('./pages/Services/regulatory audit/Government & Digital/DataLocalizationAudit'));
const IRDAIISNPAudit = page(() => import('./pages/Services/regulatory audit/Government & Digital/IRDAIISNPAudit'));
const UIDAICompliance = page(() => import('./pages/Services/regulatory audit/Government & Digital/UIDAICompliance'));
const WebAppSecurity = page(() => import('./pages/Services/offensiveSecurity/ApplicationSecurity/WebAppSecurity'));
const MobileAppSecurity = page(() => import('./pages/Services/offensiveSecurity/ApplicationSecurity/MobileAppSecurity'));
const APISecurityTesting = page(() => import('./pages/Services/offensiveSecurity/ApplicationSecurity/APISecurityTesting'));
const ThickClientSecurity = page(() => import('./pages/Services/offensiveSecurity/ApplicationSecurity/ThickClientSecurity'));
const SASTandDAST = page(() => import('./pages/Services/offensiveSecurity/CodeSecurity/SASTandDAST'));
const SourceCodeReview = page(() => import('./pages/Services/offensiveSecurity/CodeSecurity/SourceCodeReview'));
const RedTeaming = page(() => import('./pages/Services/offensiveSecurity/AdvancedTesting/RedTeaming'));
const VulnerabilityAssessment = page(() => import('./pages/Services/offensiveSecurity/AdvancedTesting/VulnerabilityAssessment'));
const CloudConfigReview = page(() => import('./pages/Services/infrastructure and cloud/CloudSecurity/CloudConfigReview'));
const CloudPenetrationTesting = page(() => import('./pages/Services/infrastructure and cloud/CloudSecurity/CloudPenetrationTesting'));
const ContainerK8sSecurity = page(() => import('./pages/Services/infrastructure and cloud/CloudSecurity/ContainerK8sSecurity'));
const NetworkArchitectureDesign = page(() => import('./pages/Services/infrastructure and cloud/ITInfrastructure/NetworkArchitectureDesign'));
const ServerStorageSetup = page(() => import('./pages/Services/infrastructure and cloud/ITInfrastructure/ServerStorageSetup'));
const VisualizationSetup = page(() => import('./pages/Services/infrastructure and cloud/ITInfrastructure/VisualizationSetup'));
const EndpointManagement = page(() => import('./pages/Services/infrastructure and cloud/ITInfrastructure/EndpointManagement'));
const NetworkSecurity = page(() => import('./pages/Services/infrastructure and cloud/NetworkSecurity/NetworkSecurity'));
const WirelessSecurity = page(() => import('./pages/Services/infrastructure and cloud/NetworkSecurity/WirelessSecurity'));
const FirewallRuleReview = page(() => import('./pages/Services/infrastructure and cloud/NetworkSecurity/FirewallRuleReview'));
const ISO27018 = page(() => import('./pages/Services/dataPrivacy/PrivacyFrameworks/ISO27018'));
const ISO27701 = page(() => import('./pages/Services/dataPrivacy/PrivacyFrameworks/ISO27701'));
const GDPRCompliance = page(() => import('./pages/Services/dataPrivacy/Global Privacy Laws/GDPRCompliance'));
const CCPACompliance = page(() => import('./pages/Services/dataPrivacy/Global Privacy Laws/CCPACompliance'));
const HIPAACompliance = page(() => import('./pages/Services/dataPrivacy/Global Privacy Laws/HIPAACompliance'));
const DPDPActCompliance = page(() => import('./pages/Services/dataPrivacy/Indian Privacy Laws/DPDPActCompliance'));
const DPIAServices = page(() => import('./pages/Services/dataPrivacy/Indian Privacy Laws/DPIAServices'));
const ForensicAudit = page(() => import('./pages/Services/strategicConsulting/Forensics and Recovery/ForensicAudit'));
const RansomwareRecovery = page(() => import('./pages/Services/strategicConsulting/Forensics and Recovery/RansomwareRecovery'));
const VirtualCISO = page(() => import('./pages/Services/strategicConsulting/Managed Leadership/VirtualCISO'));
const DPOAsAService = page(() => import('./pages/Services/strategicConsulting/Managed Leadership/DPOAsAService'));
const NIST80053 = page(() => import('./pages/Services/strategicConsulting/US Federal Standards/NIST80053'));
const NIST800171 = page(() => import('./pages/Services/strategicConsulting/US Federal Standards/NIST800171'));
const ISO27001 = page(() => import('./pages/Services/compliance/ISO Standards/ISO27001'));
const ISO22301 = page(() => import('./pages/Services/compliance/ISO Standards/ISO22301'));
const ISO20000 = page(() => import('./pages/Services/compliance/ISO Standards/ISO20000'));
const ISO42001 = page(() => import('./pages/Services/compliance/ISO Standards/ISO42001'));
const SOC1 = page(() => import('./pages/Services/compliance/Global Attestations/SOC1'));
const SOC2 = page(() => import('./pages/Services/compliance/Global Attestations/SOC2'));
const PCIDSS = page(() => import('./pages/Services/compliance/Global Attestations/PCIDSS'));
const SWIFTAssessment = page(() => import('./pages/Services/compliance/Global Attestations/SWIFTAssessment'));
const FedRAMPAssessment = page(() => import('./pages/Services/compliance/Global Attestations/FedRAMPAssessment'));
const ServicesIndex = page(() => import('./pages/Services/ServicesIndex'));
const AuditGuide = page(() => import('./pages/AuditGuide'));
const WhichAudit = page(() => import('./pages/WhichAudit'));
const SebiGuide = page(() => import('./pages/SebiGuide'));
const Credentials = page(() => import('./pages/Credentials'));
const FaqPage = page(() => import('./pages/FaqPage'));
const NotFound = page(() => import('./pages/NotFound'));

// Pages built with the "hm-" components, or with a layout of their own. Every
// other page gets the shared black and red theme (src/styles/theme.css).
const ownDesign = new Set([
  Home, About, Contact, ServicesIndex, ServiceCategoryPage, SolutionDomainPage,
  AuditGuide, WhichAudit, SebiGuide, Credentials, FaqPage, NotFound, GRC, DPDPA, TPRM, AprilFool, HROnboarding,
]);

export const routes = [
  { path: '/services', Page: ServicesIndex },
  { path: '/', Page: Home },
  { path: '/about', Page: About },
  { path: '/contact', Page: Contact },
  // Its calendar depends on today's date, so the prerendered copy is redrawn.
  { path: '/appointment', Page: Appointment, redraw: true },
  { path: '/careers', Page: Careers },
  { path: '/credentials', Page: Credentials },
  { path: '/which-audit', Page: WhichAudit },
  { path: '/sebi-cscrf-guide', Page: SebiGuide },
  { path: '/faq', Page: FaqPage },
  { path: '/terms-conditions', Page: TermsConditions },
  { path: '/privacy-policy', Page: PrivacyPolicy },
  { path: '/industries/bfsi', Page: BFSI },
  { path: '/industries/government', Page: Government },
  { path: '/industries/technology', Page: Technology },
  { path: '/industries/education', Page: Education },
  { path: '/industries/healthcare', Page: Healthcare },
  { path: '/industries/manufacturing', Page: Manufacturing },
  { path: '/services/regulatory-audit', Page: ServiceCategoryPage, props: { categorySlug: 'regulatory-audit' } },
  { path: '/services/regulatory-audit/banking-finance', Page: SolutionDomainPage, props: { categorySlug: 'regulatory-audit', domainSlug: 'banking-finance' } },
  { path: '/services/regulatory-audit/capital-markets', Page: SolutionDomainPage, props: { categorySlug: 'regulatory-audit', domainSlug: 'capital-markets' } },
  { path: '/services/regulatory-audit/government-digital', Page: SolutionDomainPage, props: { categorySlug: 'regulatory-audit', domainSlug: 'government-digital' } },
  { path: '/services/offensive-security', Page: ServiceCategoryPage, props: { categorySlug: 'offensive-security' } },
  { path: '/services/offensive-security/application-security', Page: SolutionDomainPage, props: { categorySlug: 'offensive-security', domainSlug: 'application-security' } },
  { path: '/services/offensive-security/code-security', Page: SolutionDomainPage, props: { categorySlug: 'offensive-security', domainSlug: 'code-security' } },
  { path: '/services/offensive-security/advanced-testing', Page: SolutionDomainPage, props: { categorySlug: 'offensive-security', domainSlug: 'advanced-testing' } },
  { path: '/services/infrastructure-cloud', Page: ServiceCategoryPage, props: { categorySlug: 'infrastructure-cloud' } },
  { path: '/services/infrastructure-cloud/it-infrastructure', Page: SolutionDomainPage, props: { categorySlug: 'infrastructure-cloud', domainSlug: 'it-infrastructure' } },
  { path: '/services/infrastructure-cloud/cloud-security', Page: SolutionDomainPage, props: { categorySlug: 'infrastructure-cloud', domainSlug: 'cloud-security' } },
  { path: '/services/infrastructure-cloud/network-security', Page: SolutionDomainPage, props: { categorySlug: 'infrastructure-cloud', domainSlug: 'network-security' } },
  { path: '/services/compliance', Page: ServiceCategoryPage, props: { categorySlug: 'compliance' } },
  { path: '/services/compliance/iso-standards', Page: SolutionDomainPage, props: { categorySlug: 'compliance', domainSlug: 'iso-standards' } },
  { path: '/services/compliance/global-attestations', Page: SolutionDomainPage, props: { categorySlug: 'compliance', domainSlug: 'global-attestations' } },
  { path: '/services/data-privacy', Page: ServiceCategoryPage, props: { categorySlug: 'data-privacy' } },
  { path: '/services/data-privacy/global-privacy-laws', Page: SolutionDomainPage, props: { categorySlug: 'data-privacy', domainSlug: 'global-privacy-laws' } },
  { path: '/services/data-privacy/indian-privacy-laws', Page: SolutionDomainPage, props: { categorySlug: 'data-privacy', domainSlug: 'indian-privacy-laws' } },
  { path: '/services/data-privacy/privacy-frameworks', Page: SolutionDomainPage, props: { categorySlug: 'data-privacy', domainSlug: 'privacy-frameworks' } },
  { path: '/services/strategic-consulting', Page: ServiceCategoryPage, props: { categorySlug: 'strategic-consulting' } },
  { path: '/services/strategic-consulting/forensics-recovery', Page: SolutionDomainPage, props: { categorySlug: 'strategic-consulting', domainSlug: 'forensics-recovery' } },
  { path: '/services/strategic-consulting/managed-leadership', Page: SolutionDomainPage, props: { categorySlug: 'strategic-consulting', domainSlug: 'managed-leadership' } },
  { path: '/services/strategic-consulting/us-federal-standards', Page: SolutionDomainPage, props: { categorySlug: 'strategic-consulting', domainSlug: 'us-federal-standards' } },
  { path: '/services/regulatory/rbi-cyber-framework', Page: RBICyberFramework },
  { path: '/services/regulatory/rbi-nbfc-guidelines', Page: RBINBFCGuidelines },
  { path: '/services/regulatory/rbi-payment-systems', Page: RBIPaymentSystems },
  { path: '/services/regulatory/bse-cyber-audit', Page: BSECyberAudit },
  { path: '/services/regulatory/nse-cyber-audit', Page: NSECyberAudit },
  { path: '/services/regulatory/sebi-cyber-audit', Page: SEBICyberAudit },
  ...['mcx-system-audit', 'depository-participant-audit', 'cscrf-aif-audit'].map((slug) => {
    const path = `/services/regulatory/${slug}`;
    return { path, Page: AuditGuide, props: { path } };
  }),
  { path: '/services/regulatory/data-localization', Page: DataLocalizationAudit },
  { path: '/services/regulatory/irdai-isnp', Page: IRDAIISNPAudit },
  { path: '/services/regulatory/uidai-compliance', Page: UIDAICompliance },
  { path: '/services/web-app-security', Page: WebAppSecurity },
  { path: '/services/mobile-app-security', Page: MobileAppSecurity },
  { path: '/services/thick-client-security', Page: ThickClientSecurity },
  { path: '/services/api-security', Page: APISecurityTesting },
  { path: '/services/sast-dast', Page: SASTandDAST },
  { path: '/services/source-code-review', Page: SourceCodeReview },
  { path: '/services/red-teaming', Page: RedTeaming },
  { path: '/services/vulnerability-assessment', Page: VulnerabilityAssessment },
  { path: '/services/cloud/config-review', Page: CloudConfigReview },
  { path: '/services/cloud/penetration-testing', Page: CloudPenetrationTesting },
  { path: '/services/cloud/container-k8s-security', Page: ContainerK8sSecurity },
  { path: '/services/infrastructure/network-architecture', Page: NetworkArchitectureDesign },
  { path: '/services/infrastructure/server-storage', Page: ServerStorageSetup },
  { path: '/services/infrastructure/virtualization', Page: VisualizationSetup },
  { path: '/services/infrastructure/endpoint-management', Page: EndpointManagement },
  { path: '/services/network-security', Page: NetworkSecurity },
  { path: '/services/wireless-security', Page: WirelessSecurity },
  { path: '/services/firewall-rule-review', Page: FirewallRuleReview },
  { path: '/services/compliance/iso-27018', Page: ISO27018 },
  { path: '/services/compliance/iso-27701', Page: ISO27701 },
  { path: '/services/privacy/gdpr', Page: GDPRCompliance },
  { path: '/services/privacy/ccpa', Page: CCPACompliance },
  { path: '/services/privacy/hipaa', Page: HIPAACompliance },
  { path: '/services/privacy/dpdp', Page: DPDPActCompliance },
  { path: '/services/privacy/dpia', Page: DPIAServices },
  { path: '/services/consulting/forensic-audit', Page: ForensicAudit },
  { path: '/services/consulting/ransomware-recovery', Page: RansomwareRecovery },
  { path: '/services/consulting/virtual-ciso', Page: VirtualCISO },
  { path: '/services/consulting/dpo-service', Page: DPOAsAService },
  { path: '/services/consulting/nist-800-53', Page: NIST80053 },
  { path: '/services/consulting/nist-800-171', Page: NIST800171 },
  { path: '/services/compliance/iso-27001', Page: ISO27001 },
  { path: '/services/compliance/iso-22301', Page: ISO22301 },
  { path: '/services/compliance/iso-20000', Page: ISO20000 },
  { path: '/services/compliance/iso-42001', Page: ISO42001 },
  { path: '/services/soc-compliance/soc-1', Page: SOC1 },
  { path: '/services/soc-compliance/soc-2', Page: SOC2 },
  { path: '/services/compliance/pci-dss', Page: PCIDSS },
  { path: '/services/compliance/swift', Page: SWIFTAssessment },
  { path: '/services/compliance/fedramp', Page: FedRAMPAssessment },
  { path: '/resources/survey/grc', Page: GRC },
  { path: '/resources/survey/dpdpa', Page: DPDPA },
  { path: '/resources/survey/tprm', Page: TPRM },
  { path: '/resources/case-studies', Page: CaseStudies },
  { path: '/resources/case-studies/:id', Page: CaseStudyDetail },
  { path: '/resources/news', Page: NewsAndInsights },
  { path: '/resources/news/:id', Page: NewsArticleDetail },
  { path: '/sentinelAI', Page: AprilFool },
  { path: '/internal-hr-onboarding-7x9k2', Page: HROnboarding },
  { path: '*', Page: NotFound },
].map((route) => ({ ...route, themed: !ownDesign.has(route.Page) }));
