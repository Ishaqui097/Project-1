import React, { useState } from 'react';
import {
  EnterpriseHeader,
  EnterpriseFooter,
  ArrowIcon,
  ServiceIcon,
} from './components/EnterpriseUI.jsx';
import {
  coreServices,
  consultingPillars,
  architectureConnections,
  engagementScenarios,
} from './data/services.js';
import { SpaLink } from './router.jsx';

const architectureOrder = {
  buildAndScale: [
    'ai-intelligent-automation',
    'software-web-development',
    'cloud-devops-engineering',
  ],
  protectAndMeasure: [
    'cybersecurity-risk-management',
    'quality-engineering-qa-automation',
    'data-engineering-business-intelligence',
  ],
};

function getServiceBySlug(slug) {
  return coreServices.find((item) => item.slug === slug);
}

export default function ServiceArchitecturePage() {
  const [selectedSlug, setSelectedSlug] = useState('ai-intelligent-automation');
  const activeService = getServiceBySlug(selectedSlug) || coreServices[0];
  const activeMeta = architectureConnections[activeService.slug];

  return (
    <div className="ent-site ent-page-enter">
      <EnterpriseHeader />

      <main>
        {/* Hero */}
        <section className="ent-hero ent-arch-page-hero">
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-hero-glow" aria-hidden="true" />
          <div className="ent-container ent-arch-hero-inner">
            <SpaLink className="ent-back-link" href="/#services">
              <span className="ent-back-arrow">
                <ArrowIcon />
              </span>
              Back to Core Services
            </SpaLink>
            <div className="ent-eyebrow ent-eyebrow-dark">
              <span className="ent-eyebrow-dot" />
              FORZA Service Architecture
            </div>
            <h1>
              Six integrated practices.
              <span>One cohesive engineering system.</span>
            </h1>
            <p className="ent-hero-lede">
              Complex digital initiatives rarely live in a single discipline. Explore how FORZA’s overarching IT consulting framework connects our six core practices to deliver secure, scalable outcomes.
            </p>
            <div className="ent-hero-actions">
              <SpaLink className="ent-btn ent-btn-primary" href="/#contact">
                Discuss Your Project <ArrowIcon />
              </SpaLink>
              <SpaLink className="ent-btn ent-btn-secondary" href="/services#architecture-diagram">
                Explore Capability Map <ArrowIcon />
              </SpaLink>
            </div>
          </div>
        </section>

        {/* Interactive Enterprise Architecture Diagram */}
        <section
          className="ent-section ent-section-surface"
          id="architecture-diagram"
          aria-labelledby="arch-diagram-title"
        >
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Connected Capability Map
                </div>
                <h2 id="arch-diagram-title">
                  How FORZA’s six services
                  <br />
                  work together.
                </h2>
              </div>
              <p>
                Select any capability node in the architecture diagram below to inspect how it integrates with surrounding practices and links to its dedicated practice page.
              </p>
            </div>

            <div className="ent-arch-system">
              {/* Visual Architecture Layers */}
              <div className="ent-arch-diagram" role="region" aria-label="Interactive Service Architecture Diagram">
                {/* Layer 1: Overarching IT Consulting */}
                <div className="ent-diag-consulting">
                  <div className="ent-diag-layer-head">
                    <span>Overarching Strategic Layer</span>
                    <strong>IT Consulting &amp; Solution Architecture</strong>
                  </div>
                  <div className="ent-diag-consulting-pills">
                    {consultingPillars.map((pillar) => (
                      <span key={pillar.index}>
                        <b>{pillar.index}</b> {pillar.title}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="ent-diag-connector ent-diag-connector-animated" aria-hidden="true">
                  <span>Guides &amp; sequences delivery across all layers</span>
                </div>

                {/* Layer 2: Sequential 01-03 + 04-06 Architecture Tiers */}
                <div className="ent-diag-main-stack">
                  <div className="ent-diag-tier">
                    <span className="ent-diag-tier-label">01 – 03 · Build, Automate &amp; Scale Tier</span>
                    <div className="ent-diag-nodes-row">
                      {architectureOrder.buildAndScale.map((slug) => {
                        const service = getServiceBySlug(slug);
                        const isSelected = selectedSlug === slug;
                        const isConnected = activeMeta.connectsWith.includes(slug);
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => setSelectedSlug(slug)}
                            aria-pressed={isSelected}
                            className={`ent-diag-node ${isSelected ? 'is-selected' : ''} ${
                              isConnected ? 'is-connected' : ''
                            }`}
                          >
                            <div className="ent-diag-node-top">
                              <ServiceIcon type={service.icon} />
                              <span>{service.id}</span>
                            </div>
                            <strong>{service.name}</strong>
                            <small>{architectureConnections[slug].layer}</small>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="ent-diag-connector ent-diag-connector-animated" aria-hidden="true">
                    <span>Secured, validated &amp; measured end-to-end</span>
                  </div>

                  <div className="ent-diag-tier">
                    <span className="ent-diag-tier-label">04 – 06 · Security, Quality &amp; Data Tier</span>
                    <div className="ent-diag-nodes-row">
                      {architectureOrder.protectAndMeasure.map((slug) => {
                        const service = getServiceBySlug(slug);
                        const isSelected = selectedSlug === slug;
                        const isConnected = activeMeta.connectsWith.includes(slug);
                        return (
                          <button
                            key={slug}
                            type="button"
                            onClick={() => setSelectedSlug(slug)}
                            aria-pressed={isSelected}
                            className={`ent-diag-node ${isSelected ? 'is-selected' : ''} ${
                              isConnected ? 'is-connected' : ''
                            }`}
                          >
                            <div className="ent-diag-node-top">
                              <ServiceIcon type={service.icon} />
                              <span>{service.id}</span>
                            </div>
                            <strong>{service.name}</strong>
                            <small>{architectureConnections[slug].layer}</small>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Practice Inspector Panel */}
              <aside className="ent-arch-inspector ent-panel-switch" key={activeService.slug} aria-live="polite">
                <div className="ent-arch-inspector-head">
                  <span className="ent-consulting-tag">{activeMeta.layer}</span>
                  <span className="ent-service-num">Practice {activeService.id}</span>
                </div>
                <h3>{activeService.name}</h3>
                <p className="ent-arch-inspector-role">{activeMeta.role}</p>
                <div className="ent-arch-inspector-block">
                  <strong>How It Connects</strong>
                  <p>{activeMeta.integrationSummary}</p>
                </div>
                <div className="ent-arch-inspector-block">
                  <strong>Primary Interconnections</strong>
                  <div className="ent-arch-connected-chips">
                    {activeMeta.connectsWith.map((connSlug) => {
                      const target = getServiceBySlug(connSlug);
                      return (
                        <button
                          key={connSlug}
                          type="button"
                          className="ent-arch-chip"
                          onClick={() => setSelectedSlug(connSlug)}
                        >
                          {target.shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="ent-arch-inspector-actions">
                  <SpaLink className="ent-btn ent-btn-primary" href={`/services/${activeService.slug}`}>
                    Open Practice Details <ArrowIcon diagonal />
                  </SpaLink>
                  <SpaLink className="ent-btn ent-btn-outline-light" href="/#contact">
                    Discuss Your Project <ArrowIcon />
                  </SpaLink>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* All Six Core Capabilities */}
        <section className="ent-section ent-section-white" id="practices" aria-labelledby="all-practices-title">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Six Core Capabilities
                </div>
                <h2 id="all-practices-title">Individual depth.<br />Combined impact.</h2>
              </div>
              <p>
                Each practice can be engaged independently or combined into a unified program sequenced by our consulting team.
              </p>
            </div>

            <div className="ent-services-grid">
              {coreServices.map((service) => {
                const meta = architectureConnections[service.slug];
                return (
                  <SpaLink className="ent-service-card" href={`/services/${service.slug}`} key={service.slug}>
                    <div className="ent-service-top">
                      <div className="ent-service-icon-wrap">
                        <ServiceIcon type={service.icon} />
                      </div>
                      <span className="ent-service-num">{service.id}</span>
                    </div>
                    <h3>{service.name}</h3>
                    <p>{service.summary}</p>
                    <p style={{ fontSize: '13px', color: '#1e293b', marginBottom: '18px' }}>
                      <strong>Architecture link:</strong> {meta.integrationSummary}
                    </p>
                    <span className="ent-service-link">
                      Explore {service.shortName} <ArrowIcon diagonal />
                    </span>
                  </SpaLink>
                );
              })}
            </div>
          </div>
        </section>

        {/* Multi-Disciplinary Engagement Scenarios */}
        <section className="ent-section ent-section-dark" id="scenarios" aria-labelledby="scenarios-title">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow ent-eyebrow-dark">
                  <span className="ent-eyebrow-dot" />
                  Multi-Disciplinary Scenarios
                </div>
                <h2 id="scenarios-title">How capabilities combine<br />in real engagements.</h2>
              </div>
              <p>
                Examples of how FORZA sequences multiple engineering practices under a single consulting-led roadmap.
              </p>
            </div>

            <div className="ent-scenarios-grid">
              {engagementScenarios.map((scenario) => (
                <article className="ent-scenario-card" key={scenario.code}>
                  <span className="ent-industry-code">{scenario.code}</span>
                  <h3>{scenario.title}</h3>
                  <div className="ent-scenario-block">
                    <strong>Business Challenge</strong>
                    <p>{scenario.challenge}</p>
                  </div>
                  <div className="ent-scenario-block">
                    <strong>Sequenced Architecture</strong>
                    <p>{scenario.sequence}</p>
                  </div>
                  <div className="ent-scenario-services">
                    {scenario.services.map((slug) => {
                      const item = getServiceBySlug(slug);
                      return (
                        <SpaLink key={slug} href={`/services/${slug}`}>
                          {item.shortName}
                        </SpaLink>
                      );
                    })}
                  </div>
                  <SpaLink className="ent-scenario-cta" href="/#contact">
                    Discuss a similar initiative <ArrowIcon />
                  </SpaLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Band */}
        <section className="ent-section ent-section-surface">
          <div className="ent-container">
            <div className="ent-arch-cta-band">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Next Step
                </div>
                <h2>Ready to scope your architecture?</h2>
                <p>
                  Share your business objectives and current technology landscape. Our consulting team will help sequence the right combination of capabilities.
                </p>
              </div>
              <div className="ent-arch-cta-actions">
                <SpaLink className="ent-btn ent-btn-primary" href="/#contact">
                  Discuss Your Project <ArrowIcon />
                </SpaLink>
                <SpaLink className="ent-btn ent-btn-outline-light" href="/#services">
                  Back to Services <ArrowIcon />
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
