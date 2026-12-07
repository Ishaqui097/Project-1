import React, { useState } from 'react';
import {
  EnterpriseHeader,
  EnterpriseFooter,
  ArrowIcon,
  ServiceIcon,
} from './components/EnterpriseUI.jsx';
import { businessServices } from './data/businessServices.js';
import { SpaLink } from './router.jsx';

export function BusinessServicesLanding() {
  return (
    <div className="ent-site ent-page-enter">
      <EnterpriseHeader />

      <main>
        {/* Distinct Business & Professional Division Hero */}
        <section className="ent-biz-hero" aria-labelledby="biz-hero-title">
          <div className="ent-container ent-biz-hero-inner">
            <SpaLink className="ent-back-link" href="/#business-services">
              <span className="ent-back-arrow">
                <ArrowIcon />
              </span>
              Back to Home
            </SpaLink>

            <div className="ent-biz-eyebrow">
              <span className="ent-eyebrow-dot" />
              Division 02 · Business &amp; Professional Services
            </div>
            <h1 id="biz-hero-title">
              Financial clarity, corporate structuring,
              <span>and regulatory readiness.</span>
            </h1>
            <p className="ent-biz-hero-lede">
              Alongside FORZA’s technology engineering practices, our Business &amp; Professional Services division helps startups, SMBs, and growing enterprises manage accounting, tax coordination, incorporation, and compliance workflows—with regulated statutory work delivered through appropriately qualified and authorized professionals.
            </p>
            <div className="ent-hero-actions">
              <SpaLink className="ent-btn ent-btn-biz" href="/#contact">
                Discuss Your Business Needs <ArrowIcon />
              </SpaLink>
              <SpaLink className="ent-btn ent-btn-secondary" href="/services">
                Explore Technology &amp; IT Services <ArrowIcon />
              </SpaLink>
            </div>
          </div>
        </section>

        {/* Six Business & Professional Categories */}
        <section className="ent-section ent-section-surface" aria-labelledby="biz-grid-title">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-biz-eyebrow-light">
                  <span className="ent-eyebrow-dot" />
                  Six Practice Areas
                </div>
                <h2 id="biz-grid-title">
                  Business &amp; Professional
                  <br />
                  Consulting Portfolio.
                </h2>
              </div>
              <p>
                Select any practice below to view its scope, business use cases, expected deliverables, engagement process, and FAQs.
              </p>
            </div>

            <div className="ent-services-grid">
              {businessServices.map((service) => (
                <SpaLink
                  className="ent-service-card ent-biz-card"
                  href={`/business-professional-services/${service.slug}`}
                  key={service.slug}
                >
                  <div className="ent-service-top">
                    <div className="ent-service-icon-wrap ent-biz-icon-wrap">
                      <ServiceIcon type={service.icon} />
                    </div>
                    <span className="ent-service-num">{service.id}</span>
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.summary}</p>
                  <span className="ent-service-link ent-biz-link">
                    View service scope <ArrowIcon diagonal />
                  </span>
                </SpaLink>
              ))}
            </div>
          </div>
        </section>

        {/* Governance & Authorized Delivery Clarity */}
        <section className="ent-section ent-section-white">
          <div className="ent-container">
            <div className="ent-biz-governance-box">
              <div>
                <div className="ent-biz-eyebrow-light">
                  <span className="ent-eyebrow-dot" />
                  Governance &amp; Delivery Model
                </div>
                <h2>Structured advisory backed by authorized execution.</h2>
                <p>
                  FORZA operates as a modern consulting and technology partner. For regulated professional services—including statutory financial audits, tax filings, formal representations, and corporate secretarial certifications—engagements are delivered through appropriately qualified, licensed, and authorized independent professionals in the relevant jurisdiction.
                </p>
              </div>
              <div className="ent-biz-governance-actions">
                <SpaLink className="ent-btn ent-btn-biz" href="/#contact">
                  Request a Consultation <ArrowIcon />
                </SpaLink>
                <SpaLink className="ent-btn ent-btn-outline-light" href="/#services">
                  View IT Services Division <ArrowIcon />
                </SpaLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <EnterpriseFooter />
    </div>
  );
}

export function BusinessServiceDetail({ service }) {
  const [openFaq, setOpenFaq] = useState(0);

  if (!service) {
    return (
      <div className="ent-site ent-page-enter">
        <EnterpriseHeader />
        <main>
          <section className="ent-biz-hero" style={{ minHeight: '55vh', display: 'flex', alignItems: 'center' }}>
            <div className="ent-container">
              <div className="ent-biz-eyebrow">
                <span className="ent-eyebrow-dot" />
                Service Not Found
              </div>
              <h1 style={{ margin: '16px 0 24px' }}>Explore Business &amp; Professional Services.</h1>
              <SpaLink className="ent-btn ent-btn-biz" href="/business-professional-services">
                View All Business Services <ArrowIcon />
              </SpaLink>
            </div>
          </section>
        </main>
        <EnterpriseFooter />
      </div>
    );
  }

  const related = businessServices.filter((item) => item.slug !== service.slug).slice(0, 3);
  const contactHref = `/#contact?service=${encodeURIComponent(service.name)}`;

  return (
    <div className="ent-site ent-page-enter" key={service.slug}>
      <EnterpriseHeader />

      <main>
        {/* Hero */}
        <section className="ent-biz-hero">
          <div className="ent-container ent-biz-hero-inner">
            <SpaLink className="ent-back-link" href="/business-professional-services">
              <span className="ent-back-arrow">
                <ArrowIcon />
              </span>
              All Business &amp; Professional Services
            </SpaLink>
            <div className="ent-biz-eyebrow">
              <span className="ent-eyebrow-dot" />
              Practice {service.id} · Business &amp; Professional Services
            </div>
            <h1>{service.name}</h1>
            <p className="ent-biz-hero-lede">{service.summary}</p>
            <div className="ent-hero-actions">
              <SpaLink className="ent-btn ent-btn-biz" href={contactHref}>
                Request Consultation <ArrowIcon />
              </SpaLink>
              <SpaLink className="ent-btn ent-btn-secondary" href="/business-professional-services">
                Explore All 6 Categories <ArrowIcon />
              </SpaLink>
            </div>
          </div>
        </section>

        {/* Description & Scope */}
        <section className="ent-section ent-section-white">
          <div className="ent-container ent-positioning-grid">
            <div className="ent-positioning-copy">
              <div className="ent-biz-eyebrow-light">
                <span className="ent-eyebrow-dot" />
                Overview &amp; Governance
              </div>
              <h2>Structured execution for growing organizations.</h2>
              <p className="ent-positioning-lead">{service.intro}</p>
              <div className="ent-biz-reg-note">
                <strong>Delivery &amp; Authorization Note:</strong> {service.regulatoryNote}
              </div>
            </div>

            <div className="ent-consulting-box">
              <div className="ent-consulting-box-head">
                <h3>Service Scope</h3>
                <span className="ent-biz-tag">{service.shortName}</span>
              </div>
              <div className="ent-consulting-list">
                {service.scope.map((item, idx) => (
                  <div className="ent-consulting-item" key={item}>
                    <div className="ent-consulting-num ent-biz-num">{String(idx + 1).padStart(2, '0')}</div>
                    <div>
                      <h4>{item}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases & Expected Deliverables */}
        <section className="ent-section ent-section-surface">
          <div className="ent-container ent-biz-two-col">
            <div className="ent-biz-panel">
              <div className="ent-biz-eyebrow-light">
                <span className="ent-eyebrow-dot" />
                Relevant Business Use Cases
              </div>
              <h3>When organizations engage this practice</h3>
              <ul className="ent-biz-list">
                {service.useCases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ent-biz-panel">
              <div className="ent-biz-eyebrow-light">
                <span className="ent-eyebrow-dot" />
                Expected Deliverables
              </div>
              <h3>What your team receives</h3>
              <ul className="ent-biz-list">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Engagement Process */}
        <section className="ent-section ent-section-dark">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-biz-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Engagement Process
                </div>
                <h2>Clear steps from intake<br />to completion.</h2>
              </div>
              <p>A transparent workflow designed for clarity, accurate documentation, and timely execution.</p>
            </div>

            <div className="ent-models-grid">
              {service.process.map((stage) => (
                <article className="ent-model-card" key={stage.step}>
                  <div className="ent-model-top">
                    <span className="ent-model-code">{stage.step}</span>
                    <span className="ent-model-cadence">Stage {stage.step}</span>
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Service FAQs + Consultation CTA */}
        <section className="ent-section ent-section-white">
          <div className="ent-container">
            <div className="ent-faq-wrap" style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}>
              <div className="ent-faq-intro">
                <div className="ent-biz-eyebrow-light">
                  <span className="ent-eyebrow-dot" />
                  Practice FAQs
                </div>
                <h3>Common questions about {service.shortName}</h3>
                <p>Need help scoping your requirements? Start a consultation and our team will respond with next steps.</p>
                <div style={{ marginTop: '22px' }}>
                  <SpaLink className="ent-btn ent-btn-biz" href={contactHref}>
                    Discuss {service.shortName} <ArrowIcon />
                  </SpaLink>
                </div>
              </div>

              <div className="ent-faq-list" role="region" aria-label="Service FAQs">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  const panelId = `biz-faq-${service.slug}-${idx}`;
                  return (
                    <div className={`ent-faq-item ${isOpen ? 'is-open' : ''}`} key={faq.question}>
                      <button
                        type="button"
                        className="ent-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{faq.question}</span>
                        <i className="ent-faq-plus" aria-hidden="true" />
                      </button>
                      <div id={panelId} className="ent-faq-panel" aria-hidden={!isOpen}>
                        <div className="ent-faq-panel-inner">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Related Business Services */}
        <section className="ent-section ent-section-surface">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-biz-eyebrow-light">
                  <span className="ent-eyebrow-dot" />
                  Related Services
                </div>
                <h2>Explore other Business &amp; Professional capabilities.</h2>
              </div>
              <SpaLink className="ent-btn ent-btn-outline-light" href="/business-professional-services">
                All 6 Business Services <ArrowIcon />
              </SpaLink>
            </div>

            <div className="ent-services-grid">
              {related.map((item) => (
                <SpaLink
                  className="ent-service-card ent-biz-card"
                  href={`/business-professional-services/${item.slug}`}
                  key={item.slug}
                >
                  <div className="ent-service-top">
                    <div className="ent-service-icon-wrap ent-biz-icon-wrap">
                      <ServiceIcon type={item.icon} />
                    </div>
                    <span className="ent-service-num">{item.id}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <span className="ent-service-link ent-biz-link">
                    View service scope <ArrowIcon diagonal />
                  </span>
                </SpaLink>
              ))}
            </div>
          </div>
        </section>
      </main>

      <EnterpriseFooter />
    </div>
  );
}
