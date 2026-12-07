import React from 'react';
import {
  EnterpriseHeader,
  EnterpriseFooter,
  ArrowIcon,
  ServiceIcon,
} from './components/EnterpriseUI.jsx';
import { coreServices, consultingPillars } from './data/services.js';
import { SpaLink } from './router.jsx';

export default function TechnologyServicesPage() {
  return (
    <div className="ent-site ent-page-enter">
      <EnterpriseHeader />

      <main>
        {/* Dedicated Technology & IT Services Hero */}
        <section className="ent-hero ent-arch-page-hero" aria-labelledby="tech-landing-title">
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-hero-glow" aria-hidden="true" />
          <div className="ent-container ent-arch-hero-inner">
            <SpaLink className="ent-back-link" href="/#services">
              <span className="ent-back-arrow">
                <ArrowIcon />
              </span>
              Back to Home
            </SpaLink>
            <div className="ent-eyebrow ent-eyebrow-dark">
              <span className="ent-eyebrow-dot" />
              Technology &amp; IT Services
            </div>
            <h1 id="tech-landing-title">
              Engineering platforms, AI, cloud,
              <span>and security built for scale.</span>
            </h1>
            <p className="ent-hero-lede">
              FORZA’s Technology &amp; IT Services division brings together six specialized engineering practices—guided by overarching IT consulting—to help organizations build, modernize, and operate dependable software systems.
            </p>
            <div className="ent-hero-actions">
              <SpaLink
                className="ent-btn ent-btn-primary"
                href="/#contact?service=IT%20Consulting%20%26%20Architecture%20Advisory"
              >
                Discuss Your Project <ArrowIcon />
              </SpaLink>
              <SpaLink className="ent-btn ent-btn-secondary" href="/services">
                View Service Architecture <ArrowIcon />
              </SpaLink>
            </div>
          </div>
        </section>

        {/* Six Core Technology Services Only */}
        <section className="ent-section ent-section-surface" aria-labelledby="tech-grid-title">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Six Core Technology Practices
                </div>
                <h2 id="tech-grid-title">
                  Focused engineering depth.<br />End-to-end accountability.
                </h2>
              </div>
              <p>
                Select any practice below to explore its technical scope, delivery rhythm, target outcomes, and related capabilities.
              </p>
            </div>

            <div className="ent-services-grid">
              {coreServices.map((service) => (
                <SpaLink
                  className="ent-service-card"
                  href={`/technology-services/${service.slug}`}
                  key={service.slug}
                >
                  <div className="ent-service-top">
                    <div className="ent-service-icon-wrap">
                      <ServiceIcon type={service.icon} />
                    </div>
                    <span className="ent-service-num">{service.id}</span>
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.summary}</p>
                  <div className="ent-service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="ent-service-link">
                    Explore practice <ArrowIcon diagonal />
                  </span>
                </SpaLink>
              ))}
            </div>

            <div className="ent-services-footer">
              <p>
                <strong>Need help sequencing multiple technology practices?</strong> Explore how all six capabilities interconnect.
              </p>
              <SpaLink className="ent-btn ent-btn-outline-light" href="/services">
                View Service Architecture <ArrowIcon />
              </SpaLink>
            </div>
          </div>
        </section>

        {/* Overarching IT Consulting Layer */}
        <section className="ent-section ent-section-white">
          <div className="ent-container">
            <div className="ent-consulting-box">
              <div className="ent-consulting-box-head">
                <h3>Overarching IT Consulting Framework</h3>
                <span className="ent-consulting-tag">Integrated Across All 6 Practices</span>
              </div>
              <div className="ent-consulting-list">
                {consultingPillars.map((pillar) => (
                  <div className="ent-consulting-item" key={pillar.index}>
                    <div className="ent-consulting-num">{pillar.index}</div>
                    <div>
                      <h4>{pillar.title}</h4>
                      <p>{pillar.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <EnterpriseFooter />
    </div>
  );
}
