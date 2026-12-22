import React, { useRef, useState, useEffect } from "react";
import { Tick } from "./home/AuditSheet";
import { Page, PageHero, Reveal, Words } from "./home/motion";
import {
  MapPin,
  Mail,
  Clock,
  Phone,
} from "lucide-react";

/* ==================================================================
   BUSINESS CONSTANTS
   ------------------------------------------------------------------
   Every publishable business fact lives here, stated ONCE.

   The previous version repeated "response within one business day"
   in four separate places and the office address in three. Anything
   repeated is a fact that has to be updated in four places later —
   and reads to the visitor as padding. Single source of truth.

   >> REVIEW BEFORE SHIPPING: RESPONSE_SLA and CREDENTIALS are the
   only two claims on this page that promise something publicly.
   Confirm you can honour both.
================================================================== */

const PHONE_DISPLAY = "+91 88284 95202";
const PHONE_HREF = "tel:+918828495202";
const EMAIL_SALES = "info@cyberaries.com";

const OFFICE_LINE =
  "6th Floor, Hiranandani Business Park, Powai, Mumbai 400072";
const OFFICE_HOURS = "Monday – Friday, 9:00 AM – 6:00 PM IST";
const MAPS_QUERY = encodeURIComponent(
  "Hiranandani Business Park, Powai, Mumbai 400072"
);
const MAPS_LINK = `https://www.google.com/maps?q=${MAPS_QUERY}`;
const MAPS_EMBED = `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`;
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mreezzyw";

// The single place the response promise is stated on this page.
const RESPONSE_SLA = "one business day";

// Replaces the old "Trusted by enterprises for audits, VAPT & compliance"
// badge. That was an adjective with no evidence anywhere on the page —
// unbacked trust claims read as filler. These are checkable facts.
const CREDENTIALS = [
  "ISO/IEC 27001:2022 certified",
  "Registered system auditor for NSE, BSE, MCX, CDSL & NSDL",
  "VAPT signed off by our CERT-In empanelled partner",
];


/* ------------------------------------------------------------------
   SECTION 3 (aside) — What to include
   Sits where the duplicated map used to sit. A map beside a form is
   an outbound escape hatch at the exact moment of conversion; this
   is the opposite — it raises the quality of what gets submitted.
------------------------------------------------------------------- */
const briefPrompts = [
  "Vulnerability Assessment & Penetration Testing (VAPT)",
  "ISO 27001, SEBI CSCRF & DPDP Compliance",
  "Governance, Risk & Compliance (GRC)",
  "vCISO & Cybersecurity Advisory",
];


/* ------------------------------------------------------------------
   SECTION 3 — Service selector
   Replaces the old free-text "Subject" field, which added friction
   and qualified nothing. Options mirror the service lines in the
   CyberAries MSA so an enquiry maps straight onto a scope of work.
------------------------------------------------------------------- */
const serviceOptions = [
  "SEBI CSCRF implementation",
  "VAPT / penetration testing",
  "ISO 27001 implementation or audit",
  "DPDP Act compliance",
  "vCISO / managed GRC",
  "SOC services",
  "Security awareness training",
  "Not sure yet — need guidance",
];

const timelineOptions = [
  "Immediate — there's a deadline",
  "This quarter",
  "Next six months",
  "Exploring options",
];

/* ------------------------------------------------------------------
   SECTION 4 — What happens after you submit
   NEW. The biggest gap on the previous page: it never said what a
   visitor was committing to. This is a genuine sequence, so the
   numbering carries real information rather than decorating.
------------------------------------------------------------------- */
const processSteps = [
  {
    title: "A CyberAries specialist reviews your request",
    color: "#6d0817",
    body: "Every inquiry is reviewed by a cybersecurity specialist who understands your requirements, business context, and security objectives. You'll receive a thoughtful response—not an automated reply.",
  },
  {
    title: "Scope identification",
    color: "#a10a1f",
    body: "We schedule a consultation to understand your environment, compliance goals, business priorities, and project requirements so we can define the right scope for your organization.",
  },
  {
    title: "Tailored proposal",
    color: "#e0132c",
    body: "Based on our discussion, we prepare a detailed proposal outlining the project scope, deliverables, implementation approach, estimated timeline, and commercial terms for your review.",
  },
  {
    title: "Beginning of engagement",
    color: "#ff6a7a",
    body: "Once the proposal is approved, we finalize the engagement, align the project schedule, and begin delivering the agreed scope of work. If required, an NDA can be executed before project commencement.",
  },
];

function Contact() {
  /* ---------------- state ---------------- */
  const [status, setStatus] = useState("idle"); // idle | sending | error | success

  /* ---------------- refs ---------------- */
  const successHeadingRef = useRef(null);

  /* ------------------------------------------------------------------
     FORM SUBMIT
     Error state now lives in React rather than being written straight
     onto the DOM via a ref. The previous version mutated
     errorRef.current.style.display, which bypassed React entirely and
     meant the message was never announced to assistive tech.
  ------------------------------------------------------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  // Send focus to the confirmation heading so keyboard and screen
  // reader users land on the outcome instead of being stranded.
  useEffect(() => {
    if (status === "success") successHeadingRef.current?.focus();
  }, [status]);

  return (
    <Page>
      <PageHero
        title="Start the conversation"
        lead="Most of the work we do starts with a short, unpriced conversation about what a regulator, an auditor, or a client is asking of you. Tell us where you are and we'll tell you what's actually required."
      >
        <ul className="hm-facts">
          {CREDENTIALS.map((item, i) => <li key={item}><Tick order={i} />{item}</li>)}
        </ul>
      </PageHero>

      {/* The form. Nothing competes beside it: only guidance that improves
          what gets submitted. */}
      <section className="hm-sec hm-ask-us" id="consultation-form">
        <div>
          <h2>Tell us what you're solving</h2>
          <p className="hm-in">
            Whether you're evaluating your security posture, planning a compliance initiative, or seeking expert
            guidance, our team will help you understand the right next steps.
          </p>
          <h3>What we can help you with</h3>
          <ul className="hm-facts">
            {briefPrompts.map((prompt, i) => <li key={prompt}><Tick order={i} />{prompt}</li>)}
          </ul>
        </div>

        <div className="hm-panel">
          {status === "success" ? (
            <div className="hm-sent" role="status">
              <Tick />
              <h3 tabIndex={-1} ref={successHeadingRef}>Request received</h3>
              <p>
                A CyberAries specialist has it and will respond within {RESPONSE_SLA}. Everything in the four steps
                below applies from here, starting with the NDA, if you'd like that first.
              </p>
              <p>
                Working to a deadline? Call <a href={PHONE_HREF}>{PHONE_DISPLAY}</a> and mention your request.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="hm-form">
              {/* Gives the inbox a usable subject line. */}
              <input type="hidden" name="_subject" value="New consultation request — cyberaries.com" />
              {/* Honeypot. Bots fill it, people never see it. */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hm-sr" aria-hidden="true" />

              <label>
                <span>Full name</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label>
                <span>Work email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
              <label>
                <span>Organisation</span>
                <input type="text" name="company" autoComplete="organization" required />
              </label>
              <label>
                <span>Phone (optional)</span>
                <input type="tel" name="phone" autoComplete="tel" inputMode="tel" />
              </label>
              <label>
                <span>What do you need</span>
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  {serviceOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label>
                <span>Timeline</span>
                <select name="timeline" defaultValue="">
                  <option value="">Not sure yet</option>
                  {timelineOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label className="hm-wide">
                <span>What are you working on</span>
                <textarea name="message" rows={5} required />
              </label>

              <div className="hm-wide">
                <button type="submit" className="hm-btn" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Request a consultation"}
                </button>
                <p className="hm-small">
                  No obligation, and no sales sequence. Your details aren't shared outside CyberAries.
                </p>
              </div>

              {/* role="alert" so a screen reader hears the failure. */}
              {status === "error" && (
                <p className="hm-wide hm-error" role="alert">
                  That didn't send. Try again, or email us directly at{" "}
                  <a href={`mailto:${EMAIL_SALES}`}>{EMAIL_SALES}</a>.
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      <Reveal as="section" className="hm-sec hm-four hm-next hm-dark">
        <div className="hm-head">
          <h2><Words>What happens next</Words></h2>
          <p>Four steps, in this order. Nothing is billed and nothing is committed until the fourth one.</p>
        </div>
        <ol>
          {processSteps.map((step, i) => (
            <li key={step.title} style={{ "--n": i, "--c": step.color }}>
              <span>Step {i + 1}</span><h3>{step.title}</h3><p>{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <section className="hm-office">
        <Reveal>
          <h2><Words>Powai, Mumbai</Words></h2>
          <p>
            We're happy to meet in person. Arrange it in advance so the specialist you need is in the building rather
            than at a client site.
          </p>
          <ul>
            <li><MapPin aria-hidden="true" /><span>{OFFICE_LINE}</span></li>
            <li><Clock aria-hidden="true" /><span>{OFFICE_HOURS}</span></li>
            <li><Mail aria-hidden="true" /><a href={`mailto:${EMAIL_SALES}`}>{EMAIL_SALES}</a></li>
            <li><Phone aria-hidden="true" /><a href={PHONE_HREF}>{PHONE_DISPLAY}</a></li>
          </ul>
          <a className="hm-btn" href={MAPS_LINK} target="_blank" rel="noopener noreferrer">Get directions</a>
        </Reveal>
        <iframe
          title="CyberAries office location on Google Maps"
          src={MAPS_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </Page>
  );
}

export default Contact;
