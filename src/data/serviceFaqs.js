// Questions shown at the end of the main testing and assessment pages, keyed
// by path. Answer in the first sentence, then explain. The SEBI VAPT cycle is
// from CSCRF section 4.3 (tables 18 and 19). DPDP dates are from the 2025 Rules.
const retest = { q: 'Do you test again after we fix the findings?', a: 'Yes. We check each fix and update the report to show what is closed and what is still open. Your own team or another provider makes the changes.' };
const cost = (depends) => ({ q: 'How much does it cost?', a: `It depends on ${depends}. Book a free 30-minute call and we will scope it and send you a quote.` });

export const serviceFaqs = {
  '/services/vulnerability-assessment': [
    { q: 'How often should we do a VAPT?', a: 'At least once a year, and again after a big change such as a new app, a cloud move or a new office network. SEBI regulated firms must do one at least once a year under CSCRF, and start it in the first quarter of the financial year.' },
    { q: 'What is the difference between a vulnerability assessment and a penetration test?', a: 'A vulnerability assessment lists known weaknesses. A penetration test goes further: a tester tries to use them, the way an attacker would, to show what could really happen. VAPT means both together.' },
    { q: 'When does SEBI want the VAPT report?', a: 'Within one month of completing the VAPT, after your IT committee approves it. Findings are to be closed within three months of submitting the report, and the fixes checked again within five months of completing the VAPT.' },
    retest,
    cost('the number of servers, applications and locations to be tested'),
  ],
  '/services/web-app-security': [
    { q: 'What does a web application penetration test cover?', a: 'Login and sessions, who can see and do what, input handling, business logic, server settings and exposed data. We use the OWASP guides as the base and test by hand as well as with tools.' },
    { q: 'Do you need our source code?', a: 'No. We can test from the outside with user accounts for each role. If you share the code, we can find some problems faster, and we also offer a separate source code review.' },
    { q: 'Do you test the live site or a test copy?', a: 'Either. A test copy that matches the live site is safer. If only the live site is available, we agree the times and the limits with you in writing first.' },
    retest,
    cost('the number of pages, user roles and connected systems'),
  ],
  '/services/mobile-app-security': [
    { q: 'What does a mobile app security test cover?', a: 'The app itself and how it talks to your servers: login, data stored on the phone, encryption, network traffic, and how easily the app can be taken apart or changed. We follow the OWASP mobile testing guide.' },
    { q: 'Do you test both Android and iOS?', a: 'Yes. Each version is tested on its own, because the two are often built differently and fail in different ways.' },
    { q: 'What do you need from us?', a: 'The app file or a test link, a test account for each type of user, and a contact on your team for questions.' },
    retest,
    cost('the number of apps, platforms and user roles'),
  ],
  '/services/api-security': [
    { q: 'What does an API security test cover?', a: 'Whether one user can reach another user\u2019s data, how logins and tokens work, how bad input is handled, limits on repeated requests, and whether replies give away too much. We cover the OWASP API Security Top 10 for REST, SOAP and GraphQL.' },
    { q: 'Is an API test different from a web application test?', a: 'Yes. A web test works through the screens. An API test calls the endpoints directly, so it finds problems the screens hide. Apps with many integrations usually need both.' },
    { q: 'What do you need from us?', a: 'A list of endpoints or the API documentation, a test environment, and test accounts for each role.' },
    retest,
    cost('the number of endpoints and user roles'),
  ],
  '/services/cloud/penetration-testing': [
    { q: 'What does a cloud penetration test cover?', a: 'Access rights, storage, APIs, network rules and serverless functions in your AWS, Azure or Google Cloud account, tested the way an attacker would try them.' },
    { q: 'Is it the same as a cloud configuration review?', a: 'No. A configuration review checks your settings against good practice. A penetration test tries to break in. The review shows what is set wrong, and the test shows what it could lead to.' },
    { q: 'Does our cloud provider need to approve the test?', a: 'Each provider publishes its own rules on what customers may test. We check the rules in force before we start and keep the test inside them.' },
    retest,
    cost('the number of cloud accounts, services and applications'),
  ],
  '/services/red-teaming': [
    { q: 'What is the difference between red teaming and a penetration test?', a: 'A penetration test looks for as many weaknesses as it can in an agreed set of systems. A red team exercise has one goal, such as reaching customer data, and tests whether your people and tools notice.' },
    { q: 'Who should know about the exercise?', a: 'Only a small group, usually two or three senior people. They can stop the exercise at any time. Everyone else should react as they would to a real attack.' },
    { q: 'Are we ready for a red team exercise?', a: 'You are if you already test your systems regularly and have someone watching for attacks. If not, start with a VAPT. It costs less and tells you more at that stage.' },
    { q: 'What do we receive at the end?', a: 'A timeline of what we did, what was noticed and what was missed, with the weaknesses ranked by how serious they are.' },
  ],
  '/services/compliance/iso-27001': [
    { q: 'Who issues an ISO 27001 certificate?', a: 'An accredited certification body. It audits you in two stages and decides on the certificate. An assessment before that shows you where you stand against the standard.' },
    { q: 'How long is an ISO 27001 certificate valid?', a: 'Three years, as long as you pass a surveillance audit each year in between. After three years you go through a recertification audit.' },
    { q: 'What is the difference between ISO 27001 and SOC 2?', a: 'ISO 27001 is an international standard and ends in a certificate. SOC 2 is a report by a CPA firm on how your controls are designed or how they worked over a period. Buyers in the United States often ask for SOC 2, and buyers elsewhere more often ask for ISO 27001.' },
    { q: 'Is CyberAries itself ISO 27001 certified?', a: 'Yes. We hold ISO/IEC 27001:2022 certificate 26MEQXY67, issued by Magnitude Management Services LLC and valid until 12 October 2029.' },
  ],
  '/services/soc-compliance/soc-2': [
    { q: 'What is the difference between SOC 2 Type I and Type II?', a: 'Type I looks at whether your controls are designed properly on a given date. Type II looks at whether they worked over a period of months. Larger buyers usually ask for Type II.' },
    { q: 'Who signs a SOC 2 report?', a: 'A licensed CPA firm. A readiness assessment before that shows you which controls or evidence are missing.' },
    { q: 'Which SOC 2 criteria do we need?', a: 'Security is always included. Availability, processing integrity, confidentiality and privacy are added when they matter to what you promise your customers.' },
    { q: 'What is the difference between SOC 1 and SOC 2?', a: 'SOC 1 covers controls that affect your customers\u2019 financial reporting, such as payroll processing. SOC 2 covers how you protect systems and data.' },
  ],
  '/services/privacy/dpdp': [
    { q: 'Does the DPDP Act apply to our business?', a: 'Yes, if you handle personal data in digital form in India. It can also apply to a firm outside India that offers goods or services to people in India.' },
    { q: 'When do the DPDP Rules take effect?', a: 'In stages. Consent Manager registration applies from 13 November 2026. The main notice and consent duties apply from 13 May 2027.' },
    { q: 'What is the penalty under the DPDP Act?', a: 'Up to \u20b9250 crore for failing to take reasonable security measures to prevent a personal data breach. Other failures have lower limits.' },
    { q: 'What does a DPDP assessment check?', a: 'What personal data you hold and why, your notices and consent, how you answer requests from people, how you protect the data, which vendors can see it, and what you would do after a breach.' },
  ],
};
