import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Award, Target, Layers, FileText, ArrowRight } from 'lucide-react';
import './CaseStudies.css';
import ctaBg from '../images/cta/cta-background.webp';
import heroBg from '../images/news-insights/news-insights-hero.webp';
import { caseStudiesData } from '../data/caseStudies';

const CaseStudies = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="case-studies-page">
      {/* 1. DARK HERO SECTION */}
      <section className="case-hero bg-dark-cyber-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="tech-bg-effects">
          <div className="hero-cyber-grid-cases"></div>
          <div className="hero-radial-glow"></div>
        </div>
        <div className="container case-hero-content">
          <div className="breadcrumb-nav-cases">
            <Link to="/" className="breadcrumb-link-cases">Home</Link>
            <span className="breadcrumb-separator-cases">/</span>
            <span className="breadcrumb-active-cases">Case Studies</span>
          </div>
          <h1 className="case-hero-title">Security in Practice</h1>
          <p className="case-hero-subtitle">
            Real-world cybersecurity, GRC, compliance, and privacy engagements designed around business outcomes.
          </p>
        </div>
      </section>

      {/* 2. OFF-WHITE INTRO SECTION */}
      <section className="case-intro-section bg-light-cases">
        <div className="container">
          <div className="section-header-minimal-cases text-center">
            <span className="accent-label-red">Selected engagements</span>
            <h2 className="section-title-editorial-cases">Real-World Security Challenges. Practical Outcomes.</h2>
            <p className="case-intro-lead">
              CyberAries delivers custom-fit consulting, audits, assessments, and technical validations. 
              Our engagements bridge the gap between technical requirements and strategic compliance across 
              cybersecurity, GRC, privacy, risk management, and security testing.
            </p>
            <span className="confidentiality-notice">* Client details withheld for confidentiality.</span>
          </div>
        </div>
      </section>

      {/* 3. WHITE + SUBTLE GRID SECTION (FEATURED + GRID) */}
      <section className="case-list-section bg-white-grid-cases">
        <div className="container">
          {/* Featured Case Study */}
          <div className="featured-case-container">
            <div className="featured-case-card">
              <div className="featured-case-left">
                <span className="case-card-cat">{caseStudiesData[0].category}</span>
                <h3 className="featured-case-title">{caseStudiesData[0].title}</h3>
                <p className="featured-case-challenge">
                  <strong>Challenge:</strong> {caseStudiesData[0].challenge.slice(0, 200)}...
                </p>
                <div className="featured-case-areas">
                  {caseStudiesData[0].engagement.slice(0, 3).map((area, idx) => (
                    <span key={idx} className="badge-area">{area}</span>
                  ))}
                </div>
                <Link to={`/resources/case-studies/${caseStudiesData[0].id}`} className="view-case-link">
                  View case study <ArrowRight size={16} />
                </Link>
              </div>
              <div className="featured-case-right">
                {/* Abstract Geometric Cybersecurity Shield Graphic */}
                <div className="network-abstract-graphic">
                  <svg width="220" height="220" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="glowing-svg-shield">
                    <circle cx="120" cy="120" r="100" stroke="rgba(224, 19, 44, 0.15)" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="120" cy="120" r="85" stroke="rgba(224, 19, 44, 0.25)" strokeWidth="1.5" />
                    <line x1="120" y1="20" x2="120" y2="220" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                    <line x1="20" y1="120" x2="220" y2="120" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                    <path d="M120 45 L175 65 V125 C175 165 145 188 120 195 C95 188 65 165 65 125 V65 L120 45 Z" 
                          fill="rgba(224, 19, 44, 0.05)" 
                          stroke="#e0132c" 
                          strokeWidth="2.5" 
                          strokeLinejoin="round"
                          className="shield-path-glow" />
                    <path d="M120 60 L160 75 V120 C160 150 140 170 120 176 C100 170 80 150 80 120 V75 L120 60 Z" 
                          stroke="rgba(255, 255, 255, 0.25)" 
                          strokeWidth="1.5" 
                          strokeDasharray="3 3" />
                    <path d="M112 120 H128 M120 112 V128" stroke="#e0132c" strokeWidth="2" />
                    <circle cx="120" cy="120" r="115" stroke="rgba(224, 19, 44, 0.85)" strokeWidth="2.5" strokeDasharray="15 35" className="radar-sweep" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="cases-grid-wrapper">
            {caseStudiesData.slice(1).map((item) => (
              <div key={item.id} className="case-item-card">
                <div className="case-card-border-top"></div>
                <span className="case-card-cat">{item.category}</span>
                <h3 className="case-card-title">{item.title}</h3>
                <p className="case-card-challenge-preview">
                  {item.subtitle}
                </p>
                <div className="case-card-focus-list">
                  {item.engagement.slice(0, 2).map((pt, i) => (
                    <div key={i} className="focus-list-item">
                      <span className="focus-dot"></span>
                      <span className="focus-text">{pt}</span>
                    </div>
                  ))}
                </div>
                <div className="case-card-footer">
                  <Link to={`/resources/case-studies/${item.id}`} className="case-card-arrow-link">
                    View case study <ArrowRight size={14} className="card-arrow" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OFF-WHITE METHODOLOGY SECTION */}
      <section className="case-methodology-section bg-light-cases">
        <div className="container">
          <div className="section-header-minimal-cases text-center">
            <span className="accent-label-red">Methodology</span>
            <h2 className="section-title-editorial-cases">How We Approach Security Challenges</h2>
          </div>
          <div className="methodology-grid">
            <div className="method-step-card">
              <div className="method-step-num">01</div>
              <h3 className="method-step-title">Assess</h3>
              <p className="method-step-desc">Understand the operational environment, critical assets, threat vector exposures, and strategic business requirements.</p>
            </div>
            <div className="method-step-card">
              <div className="method-step-num">02</div>
              <h3 className="method-step-title">Analyze</h3>
              <p className="method-step-desc">Identify control gaps, configurations, and vulnerabilities. Map exposures directly to compliance and risk objectives.</p>
            </div>
            <div className="method-step-card">
              <div className="method-step-num">03</div>
              <h3 className="method-step-title">Implement</h3>
              <p className="method-step-desc">Design and roll out practical policies, technical segmentation baselines, and custom security controls.</p>
            </div>
            <div className="method-step-card">
              <div className="method-step-num">04</div>
              <h3 className="method-step-title">Validate</h3>
              <p className="method-step-desc">Perform security audits, vulnerability validation, and continuous testing to ensure frameworks adapt to compliance changes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHITE + SUBTLE GRID OUTCOMES SECTION */}
      <section className="case-outcomes-section bg-white-grid-cases">
        <div className="container">
          <div className="section-header-minimal-cases text-center">
            <span className="accent-label-red">Impact</span>
            <h2 className="section-title-editorial-cases">What Our Engagements Deliver</h2>
          </div>
          <div className="outcomes-grid">
            <div className="outcome-block">
              <div className="outcome-icon-box">
                <Target size={20} />
              </div>
              <h3 className="outcome-block-title">Security Visibility</h3>
              <p className="outcome-block-desc">Clear mapping of assets, networks, application endpoints, and risk metrics across business units.</p>
            </div>
            <div className="outcome-block">
              <div className="outcome-icon-box">
                <Layers size={20} />
              </div>
              <h3 className="outcome-block-title">Risk Prioritization</h3>
              <p className="outcome-block-desc">Remediation roadmaps classified by vulnerability severity, operational cost, and compliance criticality.</p>
            </div>
            <div className="outcome-block">
              <div className="outcome-icon-box">
                <Award size={20} />
              </div>
              <h3 className="outcome-block-title">Compliance Readiness</h3>
              <p className="outcome-block-desc">Systematic alignment of organizational security management systems with international standards.</p>
            </div>
            <div className="outcome-block">
              <div className="outcome-icon-box">
                <Shield size={20} />
              </div>
              <h3 className="outcome-block-title">Stronger Controls</h3>
              <p className="outcome-block-desc">Hardened network perimeters, API authorization logic, and baseline configuration rules.</p>
            </div>
            <div className="outcome-block">
              <div className="outcome-icon-box">
                <FileText size={20} />
              </div>
              <h3 className="outcome-block-title">Audit Readiness</h3>
              <p className="outcome-block-desc">Formalized security evidence binders, audit trails, and control matrices to simplify reviews.</p>
            </div>
            <div className="outcome-block">
              <div className="outcome-icon-box">
                <CheckCircle size={20} />
              </div>
              <h3 className="outcome-block-title">Continuous Improvement</h3>
              <p className="outcome-block-desc">Defined metric systems and continuous validation plans to monitor security health over time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DARK CTA SECTION */}
      <section className="case-cta bg-dark-cyber-cases-cta" style={{ backgroundImage: `url(${ctaBg})` }}>
        <div className="container text-center">
          <span className="accent-label-red">Contact us</span>
          <h2 className="cta-title">Security challenge? let's talk.</h2>
          <p className="cta-description">
            Whether you're preparing for certification, strengthening security controls, assessing risk, 
            or improving compliance readiness, CyberAries can help you build a practical roadmap.
          </p>
          <div className="cta-buttons-container">
            <Link to="/contact" className="btn-rbi btn-primary-rbi">
              Talk to a Security Expert
            </Link>
            <Link to="/appointment" className="btn-rbi btn-secondary-rbi">
              Schedule Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
