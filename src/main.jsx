import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import BusinessShowcase from './BusinessShowcase.jsx';
import {
  EnterpriseHeader,
  EnterpriseFooter,
  ArrowIcon,
  ServiceIcon,
} from './components/EnterpriseUI.jsx';
import { coreServices, findCoreService } from './data/services.js';
import { findBusinessService } from './data/businessServices.js';
import { RouterProvider, SpaLink, useRouter } from './router.jsx';
import './enterprise.css';

const ServiceArchitecturePage = lazy(() => import('./ServiceArchitecture.jsx'));
const TechnologyServicesPage = lazy(() => import('./TechnologyServicesPage.jsx'));
const BusinessServicesLanding = lazy(() =>
  import('./BusinessServicesPages.jsx').then((mod) => ({ default: mod.BusinessServicesLanding }))
);
const BusinessServiceDetail = lazy(() =>
  import('./BusinessServicesPages.jsx').then((mod) => ({ default: mod.BusinessServiceDetail }))
);

function ServiceDetail({ service }) {
  if (!service) {
    return (
      <div className="ent-site ent-page-enter">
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
              <SpaLink className="ent-btn ent-btn-primary" href="/#services">
                View Core Services <ArrowIcon />
              </SpaLink>
            </div>
          </section>
        </main>
        <EnterpriseFooter />
      </div>
    );
  }

  const related = coreServices.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <div className="ent-site ent-page-enter" key={service.slug}>
      <EnterpriseHeader />
      <main>
        <section className="ent-hero" style={{ padding: '72px 0' }}>
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-hero-glow" aria-hidden="true" />
          <div className="ent-container" style={{ position: 'relative', zIndex: 2 }}>
            <SpaLink className="ent-back-link" href="/technology-services">
              <span className="ent-back-arrow">
                <ArrowIcon />
              </span>
              Back to Technology &amp; IT Services
            </SpaLink>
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
              <SpaLink className="ent-btn ent-btn-primary" href={`/#contact?service=${encodeURIComponent(service.name)}`}>
                Discuss Your Project <ArrowIcon />
              </SpaLink>
              <SpaLink className="ent-btn ent-btn-secondary" href="/services">
                View Service Architecture <ArrowIcon />
              </SpaLink>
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
              <SpaLink className="ent-btn ent-btn-primary" href="/#contact">
                Discuss Your Project <ArrowIcon />
              </SpaLink>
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
              <SpaLink className="ent-btn ent-btn-outline-light" href="/services">
                View Service Architecture <ArrowIcon />
              </SpaLink>
            </div>

            <div className="ent-services-grid">
              {related.map((item) => (
                <SpaLink className="ent-service-card" href={`/technology-services/${item.slug}`} key={item.slug}>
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

function AppRoutes() {
  const { pathname } = useRouter();

  let content;
  if (
    pathname === '/business-professional-services' ||
    pathname === '/business-professional-services/'
  ) {
    content = <BusinessServicesLanding />;
  } else if (
    pathname === '/technology-services' ||
    pathname === '/technology-services/'
  ) {
    content = <TechnologyServicesPage />;
  } else {
    const bizMatch = pathname.match(/^\/business-professional-services\/([^/]+)\/?$/);
    if (bizMatch) {
      content = <BusinessServiceDetail service={findBusinessService(bizMatch[1])} />;
    } else if (
      pathname === '/services' ||
      pathname === '/services/' ||
      pathname === '/service-architecture' ||
      pathname === '/service-architecture/'
    ) {
      content = <ServiceArchitecturePage />;
    } else {
      const techMatch = pathname.match(/^\/(?:technology-services|services)\/([^/]+)\/?$/);
      if (techMatch) {
        content = <ServiceDetail service={findCoreService(techMatch[1])} />;
      } else if (pathname !== '/' && pathname !== '/index.html') {
        content = <ServiceDetail service={null} />;
      } else {
        content = <BusinessShowcase />;
      }
    }
  }

  return (
    <Suspense fallback={<div className="ent-route-fallback" aria-hidden="true" />}>
      {content}
    </Suspense>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  </React.StrictMode>
);
