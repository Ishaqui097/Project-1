import React from 'react';
import { createRoot } from 'react-dom/client';
import BusinessShowcase, {
  EnterpriseHeader,
  EnterpriseFooter,
  ArrowIcon,
  ServiceIcon,
} from './BusinessShowcase.jsx';
import { coreServices, consultingPillars, findCoreService } from './data/services.js';
import './enterprise.css';

function ServiceDirectory() {
  return (
    <div className="ent-site">
      <EnterpriseHeader />
      <main>
        <section className="ent-hero" style={{ padding: '72px 0' }}>
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-container" style={{ position: 'relative', zIndex: 2 }}>
            <a
              href="/#services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#94a3b8',
                marginBottom: '24px',
              }}
            >
              <span style={{ transform: 'rotate(180deg)', display: 'inline-flex' }}>
                <ArrowIcon />
              </span>
              Back to Home
            </a>
            <div className="ent-eyebrow ent-eyebrow-dark">
              <span className="ent-eyebrow-dot" />
              Service Architecture
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 4.4vw, 54px)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                margin: '16px 0 18px',
                color: '#ffffff',
                maxWidth: '780px',
              }}
            >
              Six focused engineering practices, guided by strategic IT consulting.
            </h1>
            <p style={{ maxWidth: '620px', fontSize: '17px', lineHeight: 1.65, color: '#cbd5e1', margin: 0 }}>
              FORZA organizes its capabilities into six integrated disciplines—eliminating fragmentation while embedding advisory and architecture into every delivery.
            </p>
          </div>
        </section>

        <section className="ent-section ent-section-surface">
          <div className="ent-container">
            <div className="ent-services-grid">
              {coreServices.map((service) => (
                <a className="ent-service-card" href={`/services/${service.slug}`} key={service.slug}>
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
                </a>
              ))}
            </div>
          </div>
        </section>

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

function ServiceDetail({ service }) {
  if (!service) {
    return (
      <div className="ent-site">
        <EnterpriseHeader />
        <main>
          <section className="ent-hero" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
            <div className="ent-container" style={{ position: 'relative', zIndex: 2 }}>
              <div className="ent-eyebrow ent-eyebrow-dark">
                <span className="ent-eyebrow-dot" />
                Page Not Found
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 4vw, 48px)', margin: '16px 0 24px', color: '#fff' }}>
                Explore FORZA’s six core practices.
              </h1>
              <a className="ent-btn ent-btn-primary" href="/#services">
                View Core Services <ArrowIcon />
              </a>
            </div>
          </section>
        </main>
        <EnterpriseFooter />
      </div>
    );
  }

  const related = coreServices.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <div className="ent-site">
      <EnterpriseHeader />
      <main>
        <section className="ent-hero" style={{ padding: '72px 0' }}>
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-container" style={{ position: 'relative', zIndex: 2 }}>
            <a
              href="/#services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#94a3b8',
                marginBottom: '24px',
              }}
            >
              <span style={{ transform: 'rotate(180deg)', display: 'inline-flex' }}>
                <ArrowIcon />
              </span>
              All Core Services
            </a>
            <div className="ent-eyebrow ent-eyebrow-dark">
              <span className="ent-eyebrow-dot" />
              Practice {service.id} / FORZA Engineering
            </div>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(36px, 4.6vw, 56px)',
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                margin: '16px 0 20px',
                color: '#ffffff',
                maxWidth: '820px',
              }}
            >
              {service.name}
            </h1>
            <p style={{ maxWidth: '640px', fontSize: '18px', lineHeight: 1.65, color: '#cbd5e1', margin: '0 0 32px' }}>
              {service.summary}
            </p>
            <div className="ent-hero-actions">
              <a className="ent-btn ent-btn-primary" href="/#contact">
                Discuss Your Project <ArrowIcon />
              </a>
              <a className="ent-btn ent-btn-secondary" href="/#approach">
                Our Delivery Approach <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="ent-section ent-section-white">
          <div className="ent-container ent-positioning-grid">
            <div className="ent-positioning-copy">
              <div className="ent-eyebrow">
                <span className="ent-eyebrow-dot" />
                Practice Overview
              </div>
              <h2>Consulting-led execution built around your environment.</h2>
              <p className="ent-positioning-lead">{service.intro}</p>
              <p>
                Every engagement begins with clear business alignment, documented architecture decisions, and senior technical ownership from discovery through production handover.
              </p>
            </div>

            <div className="ent-consulting-box">
              <div className="ent-consulting-box-head">
                <h3>Core Focus Areas</h3>
                <span className="ent-consulting-tag">{service.shortName}</span>
              </div>
              <div className="ent-consulting-list">
                {service.focus.map((item, idx) => (
                  <div className="ent-consulting-item" key={item}>
                    <div className="ent-consulting-num">{String(idx + 1).padStart(2, '0')}</div>
                    <div>
                      <h4>{item}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="ent-section ent-section-dark">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow ent-eyebrow-dark">
                  <span className="ent-eyebrow-dot" />
                  Delivery Rhythm
                </div>
                <h2>Structured stages.<br />Visible outcomes.</h2>
              </div>
              <p>Clear checkpoints keep your stakeholders aligned on scope, architecture, quality, and timelines.</p>
            </div>

            <div className="ent-models-grid">
              {service.stages.map((stage, idx) => (
                <article className="ent-model-card" key={stage}>
                  <div className="ent-model-top">
                    <span className="ent-model-code">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="ent-model-cadence">Stage {idx + 1}</span>
                  </div>
                  <h3>{stage}</h3>
                  <p>
                    {[
                      'Align stakeholders, technical constraints, and measurable success criteria before implementation.',
                      'Establish clean architecture, security boundaries, and integration patterns tailored to your systems.',
                      'Deliver in iterative, tested increments with automated quality gates and transparent progress.',
                      'Validate production readiness, transfer documentation, and support continuous optimization.',
                    ][idx]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ent-section ent-section-surface">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Target Outcomes
                </div>
                <h2>What success looks like.</h2>
              </div>
              <p>Practical operational and engineering improvements designed to endure beyond initial launch.</p>
            </div>

            <div className="ent-insights-grid">
              {service.outcomes.map((outcome, idx) => (
                <div className="ent-why-card" key={outcome} style={{ background: '#ffffff' }}>
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <h3>{outcome}</h3>
                </div>
              ))}
            </div>

            <div className="ent-services-footer" style={{ marginTop: '48px' }}>
              <p>
                <strong>Explore complementary capabilities</strong> across FORZA’s six core engineering practices.
              </p>
              <a className="ent-btn ent-btn-primary" href="/#contact">
                Discuss Your Project <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="ent-section ent-section-white">
          <div className="ent-container">
            <div className="ent-section-head">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Related Practices
                </div>
                <h2>Connected capabilities.</h2>
              </div>
              <a className="ent-btn ent-btn-outline-light" href="/services">
                All 6 Practices <ArrowIcon />
              </a>
            </div>

            <div className="ent-services-grid">
              {related.map((item) => (
                <a className="ent-service-card" href={`/services/${item.slug}`} key={item.slug}>
                  <div className="ent-service-top">
                    <div className="ent-service-icon-wrap">
                      <ServiceIcon type={item.icon} />
                    </div>
                    <span className="ent-service-num">{item.id}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.summary}</p>
                  <span className="ent-service-link">
                    Explore practice <ArrowIcon diagonal />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <EnterpriseFooter />
    </div>
  );
}

function App() {
  const path = window.location.pathname;
  if (path === '/services' || path === '/services/') {
    return <ServiceDirectory />;
  }
  const serviceMatch = path.match(/^\/services\/([^/]+)\/?$/);
  if (serviceMatch) {
    return <ServiceDetail service={findCoreService(serviceMatch[1])} />;
  }
  if (path !== '/' && path !== '/index.html') {
    return <ServiceDetail service={null} />;
  }
  return <BusinessShowcase />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
