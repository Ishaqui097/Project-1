import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WorldMapFooter from './WorldMapFooter.jsx';
import {
  coreServices,
  consultingPillars,
  industries,
  whyForza,
  techCapabilities,
  engagementModels,
  deliveryApproach,
  insightsResources,
} from './data/services.js';
import './enterprise.css';

gsap.registerPlugin(ScrollTrigger);

export function ArrowIcon({ diagonal = false }) {
  return (
    <svg className="ent-arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d={diagonal ? 'M5 15 15 5M7 5h8v8' : 'M4 10h12m-5-5 5 5-5 5'} />
    </svg>
  );
}

export function BrandMark() {
  return (
    <svg className="ent-brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M7 30 17 8h8L15 30H7Zm11 0 10-22h6L24 30h-6Z" fill="currentColor" />
      <path d="M20 30h13" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export function ServiceIcon({ type }) {
  const paths = {
    ai: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2" />
      </>
    ),
    code: (
      <>
        <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14" />
      </>
    ),
    cloud: (
      <>
        <path d="M7 18a4 4 0 1 1 .8-7.9A6 6 0 0 1 19 11a3.5 3.5 0 0 1 0 7Z" />
        <path d="M12 13v7m-3-3 3 3 3-3" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    qa: (
      <>
        <path d="m8 12 3 3 5-5" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5m0 14h16M8 15l4-4 3 2 5-6" />
      </>
    ),
  };

  return (
    <svg
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type] || paths.code}
    </svg>
  );
}

export function EnterpriseHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="ent-header">
      <div className="ent-container ent-header-inner">
        <a className="ent-brand" href="/#top" onClick={closeMenu} aria-label="FORZA IT Services & Consulting Home">
          <BrandMark />
          <span className="ent-brand-text">
            <strong>FORZA</strong>
            <small>IT SERVICES &amp; CONSULTING</small>
          </span>
        </a>

        <nav className={menuOpen ? 'ent-nav is-open' : 'ent-nav'} aria-label="Primary navigation">
          <a href="/#services" onClick={closeMenu}>Services</a>
          <a href="/#industries" onClick={closeMenu}>Industries</a>
          <a href="/#why-forza" onClick={closeMenu}>Why FORZA</a>
          <a href="/#capabilities" onClick={closeMenu}>Capabilities</a>
          <a href="/#approach" onClick={closeMenu}>Approach</a>
          <a href="/#insights" onClick={closeMenu}>Insights</a>
          <a className="ent-btn ent-btn-primary ent-mobile-cta" href="/#contact" onClick={closeMenu}>
            Discuss Your Project <ArrowIcon />
          </a>
        </nav>

        <div className="ent-header-actions">
          <a className="ent-btn ent-btn-primary ent-header-cta" href="/#contact">
            Discuss Your Project <ArrowIcon />
          </a>
          <button
            className="ent-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export function EnterpriseFooter() {
  return (
    <footer className="ent-footer">
      <div className="ent-container">
        <div className="ent-footer-grid">
          <div className="ent-footer-brand">
            <a className="ent-brand" href="/#top">
              <BrandMark />
              <span className="ent-brand-text">
                <strong>FORZA</strong>
                <small>IT SERVICES &amp; CONSULTING</small>
              </span>
            </a>
            <p>
              Modern IT consulting and engineering partner helping ambitious organizations build, modernize, and scale across the USA, UK, Canada, and India.
            </p>
          </div>

          <div className="ent-footer-col">
            <h4>Core Services</h4>
            <ul>
              {coreServices.map((service) => (
                <li key={service.slug}>
                  <a href={`/services/${service.slug}`}>{service.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="ent-footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="/#positioning">IT Consulting</a></li>
              <li><a href="/#industries">Industries We Serve</a></li>
              <li><a href="/#why-forza">Why Choose FORZA</a></li>
              <li><a href="/#engagement-models">Engagement Models</a></li>
              <li><a href="/#approach">Delivery Approach</a></li>
              <li><a href="/#insights">Insights &amp; Resources</a></li>
            </ul>
          </div>

          <div className="ent-footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="mailto:hello@forzatech.net">hello@forzatech.net</a></li>
              <li><a href="/#contact">Discuss Your Project</a></li>
              <li><a href="/services">Service Architecture</a></li>
            </ul>
          </div>
        </div>

        <WorldMapFooter />

        <div className="ent-footer-bottom">
          <span>© {new Date().getFullYear()} FORZA IT Services &amp; Consulting. All rights reserved.</span>
          <span>Serving clients across the USA, UK, Canada &amp; India</span>
        </div>
      </div>
    </footer>
  );
}

function BusinessShowcase() {
  const [activeStep, setActiveStep] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    region: 'United States',
    service: 'AI & Intelligent Automation',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const root = document.querySelector('.ent-site');
    if (!root) return undefined;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const revealEls = root.querySelectorAll('.ent-reveal');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onComplete: () => gsap.set(el, { clearProps: 'transform' }),
          }
        );
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (root.contains(trigger.trigger)) trigger.kill();
        });
      };
    });

    return () => motion.revert();
  }, []);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }

  async function handleFormSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError('');

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: 'bd67e41e-b463-4abd-90a3-bf3f7c387364',
          subject: `FORZA Consultation Request: ${formState.service} (${formState.name})`,
          from_name: 'FORZA Website Consultation Form',
          name: formState.name,
          email: formState.email,
          company: formState.company || 'Not provided',
          region: formState.region,
          service: formState.service,
          message: formState.message,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your request right now.');
      }

      setSubmitted(true);
    } catch (error) {
      const isTimeout = error instanceof DOMException && error.name === 'AbortError';
      setSubmitError(
        isTimeout
          ? 'The request took too long to complete. Please click "Send via Email App" below to send your enquiry directly.'
          : error instanceof Error && error.message
          ? error.message
          : 'Unable to send your request right now. Please use "Send via Email App" below.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  }

  const mailtoHref = `mailto:syedishaqui097@gmail.com?subject=${encodeURIComponent(
    `FORZA Consultation Request: ${formState.service}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nWork Email: ${formState.email}\nCompany: ${formState.company || 'Not provided'}\nRegion: ${formState.region}\nService: ${formState.service}\n\nProject Brief:\n${formState.message}`
  )}`;

  const currentDelivery = deliveryApproach[activeStep];

  return (
    <div className="ent-site" id="top">
      <EnterpriseHeader />

      <main>
        {/* 2. Hero Section */}
        <section className="ent-hero" aria-labelledby="hero-title">
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-container ent-hero-layout">
            <div className="ent-hero-copy">
              <div className="ent-eyebrow ent-eyebrow-dark">
                <span className="ent-eyebrow-dot" />
                International IT Services &amp; Consulting
              </div>
              <h1 id="hero-title">
                Engineering Intelligent Solutions.
                <span>Accelerating Business Growth.</span>
              </h1>
              <p className="ent-hero-lede">
                FORZA helps businesses build, modernize, and scale through intelligent automation, software engineering, cloud solutions, cybersecurity, and quality-driven technology services.
              </p>
              <div className="ent-hero-actions">
                <a className="ent-btn ent-btn-primary" href="#contact">
                  Discuss Your Project <ArrowIcon />
                </a>
                <a className="ent-btn ent-btn-secondary" href="#services">
                  Explore Our Services <ArrowIcon />
                </a>
              </div>
              <div className="ent-hero-markets">
                <strong>Global Delivery Focus:</strong>
                <span>United States</span>
                <span>·</span>
                <span>United Kingdom</span>
                <span>·</span>
                <span>Canada</span>
                <span>·</span>
                <span>India</span>
              </div>
            </div>

            <div className="ent-hero-visual" aria-label="FORZA Enterprise Architecture Overview">
              <div className="ent-arch-card">
                <div className="ent-arch-header">
                  <span>FORZA Delivery Architecture</span>
                  <span className="ent-arch-badge">Consulting-Led</span>
                </div>

                <div className="ent-arch-layer">
                  <div className="ent-arch-layer-label">Overarching Capability</div>
                  <h3>IT Strategy &amp; Technology Consulting</h3>
                  <p>Architecture alignment, modernization roadmaps, and technical governance across every engagement.</p>
                </div>

                <div className="ent-arch-pillars">
                  {coreServices.map((service) => (
                    <div className="ent-arch-pillar" key={service.slug}>
                      <i aria-hidden="true" />
                      <span>{service.shortName}</span>
                    </div>
                  ))}
                </div>

                <div className="ent-arch-footer">
                  <span>Execution Standard</span>
                  <span>Security · Quality · Scalability</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Company Positioning (Overarching IT Consulting) */}
        <section className="ent-section ent-section-white" id="positioning" aria-labelledby="positioning-title">
          <div className="ent-container ent-positioning-grid ent-reveal">
            <div className="ent-positioning-copy">
              <div className="ent-eyebrow">
                <span className="ent-eyebrow-dot" />
                Company Positioning
              </div>
              <h2 id="positioning-title">
                Strategic IT consulting unified with hands-on engineering execution.
              </h2>
              <p className="ent-positioning-lead">
                FORZA is a modern IT services and consulting partner built for startups, SaaS companies, SMBs, and growing enterprises seeking dependable external engineering.
              </p>
              <p>
                Rather than treating IT consulting as an isolated advisory silo, we embed strategic architecture and business alignment directly into all six of our core engineering practices—ensuring every technical decision drives measurable operational value.
              </p>
              <a className="ent-btn ent-btn-outline-light" href="#contact">
                Schedule a Discovery Call <ArrowIcon />
              </a>
            </div>

            <div className="ent-consulting-box">
              <div className="ent-consulting-box-head">
                <h3>Overarching IT Consulting Framework</h3>
                <span className="ent-consulting-tag">Embedded Across All Services</span>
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

        {/* 4. Six Core Services */}
        <section className="ent-section ent-section-surface" id="services" aria-labelledby="services-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Core Service Portfolio
                </div>
                <h2 id="services-title">Six focused practices.<br />End-to-end accountability.</h2>
              </div>
              <p>
                Each practice combines specialized engineering depth with consulting-led governance to solve critical business and technology challenges.
              </p>
            </div>

            <div className="ent-services-grid ent-reveal">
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

            <div className="ent-services-footer ent-reveal">
              <p>
                <strong>Need help scoping a multi-disciplinary initiative?</strong> Our consulting team helps you sequence the right capabilities.
              </p>
              <a className="ent-btn ent-btn-outline-light" href="/services">
                View Service Architecture <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        {/* 5. Industries We Serve */}
        <section className="ent-section ent-section-dark" id="industries" aria-labelledby="industries-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-eyebrow ent-eyebrow-dark">
                  <span className="ent-eyebrow-dot" />
                  Industries We Serve
                </div>
                <h2 id="industries-title">Engineered for the realities<br />of your sector.</h2>
              </div>
              <p>
                We adapt our architecture, security controls, and delivery workflows to the regulatory, operational, and customer demands of each industry.
              </p>
            </div>

            <div className="ent-industries-grid ent-reveal">
              {industries.map((industry) => (
                <article className="ent-industry-card" key={industry.code}>
                  <span className="ent-industry-code">{industry.code}</span>
                  <h3>{industry.name}</h3>
                  <p>{industry.summary}</p>
                  <div className="ent-industry-focus">{industry.focus}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Why Choose FORZA */}
        <section className="ent-section ent-section-white" id="why-forza" aria-labelledby="why-title">
          <div className="ent-container ent-why-layout ent-reveal">
            <div className="ent-why-copy">
              <div className="ent-eyebrow">
                <span className="ent-eyebrow-dot" />
                Why Choose FORZA
              </div>
              <h2 id="why-title">Built for clarity, rigor, and long-term partnership.</h2>
              <p>
                Organizations choose external engineering partners for speed and capability—but stay for trust, transparency, and predictable execution. FORZA is structured around senior accountability from discovery through production.
              </p>
              <a className="ent-btn ent-btn-primary" href="#contact">
                Start a Conversation <ArrowIcon />
              </a>
            </div>

            <div className="ent-why-grid">
              {whyForza.map((item) => (
                <article className="ent-why-card" key={item.index}>
                  <span>{item.index}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Technology & Engineering Capabilities */}
        <section className="ent-section ent-section-surface" id="capabilities" aria-labelledby="capabilities-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Technology &amp; Engineering Capabilities
                </div>
                <h2 id="capabilities-title">Modern stacks chosen for<br />longevity and scale.</h2>
              </div>
              <p>
                We select proven technologies and cloud-native patterns that fit your team’s operational maturity and long-term roadmap.
              </p>
            </div>

            <div className="ent-tech-grid ent-reveal">
              {techCapabilities.map((group) => (
                <div className="ent-tech-card" key={group.category}>
                  <h3>{group.category}</h3>
                  <ul className="ent-tech-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Engagement Models */}
        <section className="ent-section ent-section-navy" id="engagement-models" aria-labelledby="models-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-eyebrow ent-eyebrow-dark">
                  <span className="ent-eyebrow-dot" />
                  Engagement Models
                </div>
                <h2 id="models-title">Flexible collaboration structured<br />around your goals.</h2>
              </div>
              <p>
                Whether you need a targeted advisory sprint, a fixed-scope delivery, or an embedded engineering pod, we align our model to your operating rhythm.
              </p>
            </div>

            <div className="ent-models-grid ent-reveal">
              {engagementModels.map((model) => (
                <article className="ent-model-card" key={model.code}>
                  <div className="ent-model-top">
                    <span className="ent-model-code">{model.code}</span>
                    <span className="ent-model-cadence">{model.cadence}</span>
                  </div>
                  <h3>{model.title}</h3>
                  <p>{model.description}</p>
                  <div className="ent-model-best">
                    <strong>Best for:</strong> {model.bestFor}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Our Delivery Approach */}
        <section className="ent-section ent-section-surface" id="approach" aria-labelledby="approach-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Our Delivery Approach
                </div>
                <h2 id="approach-title">A disciplined path from<br />discovery to production.</h2>
              </div>
              <p>
                Select a stage below to inspect how FORZA collaborates with your stakeholders from initial alignment through handover and ongoing optimization.
              </p>
            </div>

            <div className="ent-approach-box ent-reveal">
              <div className="ent-approach-track" role="tablist" aria-label="Delivery stages">
                <div className="ent-approach-line" aria-hidden="true">
                  <div
                    className="ent-approach-line-fill"
                    style={{ width: `${(activeStep / (deliveryApproach.length - 1)) * 100}%` }}
                  />
                </div>
                {deliveryApproach.map((item, idx) => {
                  const isActive = idx === activeStep;
                  const isComplete = idx < activeStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`ent-approach-step ${isActive ? 'is-active' : ''} ${isComplete ? 'is-complete' : ''}`}
                      onClick={() => setActiveStep(idx)}
                    >
                      <div className="ent-approach-dot">{isComplete ? '✓' : item.step}</div>
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="ent-approach-detail" role="tabpanel">
                <div className="ent-approach-index">
                  {currentDelivery.step} <small>/ 05</small>
                </div>
                <div className="ent-approach-info">
                  <h3>{currentDelivery.title}</h3>
                  <p>{currentDelivery.summary}</p>
                  <div className="ent-approach-deliverable">
                    <span>Key Output:</span> {currentDelivery.deliverable}
                  </div>
                </div>
                <div className="ent-approach-controls">
                  <button
                    type="button"
                    aria-label="Previous delivery stage"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  >
                    <ArrowIcon />
                  </button>
                  <button
                    type="button"
                    aria-label="Next delivery stage"
                    disabled={activeStep === deliveryApproach.length - 1}
                    onClick={() => setActiveStep((prev) => Math.min(deliveryApproach.length - 1, prev + 1))}
                  >
                    <ArrowIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Insights & Resources */}
        <section className="ent-section ent-section-white" id="insights" aria-labelledby="insights-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Insights &amp; Resources
                </div>
                <h2 id="insights-title">Practical perspectives on<br />modern engineering.</h2>
              </div>
              <p>
                Architecture notes and delivery frameworks from our consulting practice to help technology leaders evaluate priorities.
              </p>
            </div>

            <div className="ent-insights-grid ent-reveal">
              {insightsResources.map((article) => (
                <a
                  className="ent-insight-card"
                  href={`/services/${article.serviceSlug}`}
                  key={article.title}
                >
                  <div className="ent-insight-meta">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                  <span className="ent-insight-cta">
                    Explore related practice <ArrowIcon />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Strong Contact / Lead Generation Section */}
        <section className="ent-section ent-section-surface" id="contact" aria-labelledby="contact-title">
          <div className="ent-container ent-contact-grid ent-reveal">
            <div className="ent-contact-copy">
              <div className="ent-eyebrow">
                <span className="ent-eyebrow-dot" />
                Start a Project
              </div>
              <h2 id="contact-title">Let’s discuss your technology priorities.</h2>
              <p>
                Share your goals, timeline, or technical challenge. Our consulting and engineering leads will respond with a structured perspective on how FORZA can support your team.
              </p>

              <div className="ent-contact-details">
                <div className="ent-contact-detail-item">
                  <strong>Direct Email</strong>
                  <a href="mailto:hello@forzatech.net">hello@forzatech.net</a>
                </div>
                <div className="ent-contact-detail-item">
                  <strong>International Markets</strong>
                  <span>United States · United Kingdom · Canada · India</span>
                </div>
                <div className="ent-contact-detail-item">
                  <strong>Typical Initial Step</strong>
                  <span>30-minute architecture &amp; scope discovery call</span>
                </div>
              </div>
            </div>

            <div className="ent-contact-card">
              {submitted ? (
                <div className="ent-form-success">
                  <div className="ent-form-success-icon" aria-hidden="true">✓</div>
                  <h3>Consultation request sent.</h3>
                  <p>
                    Thank you, {formState.name || 'there'}. Your project brief for <strong>{formState.service}</strong> has been submitted to our team. You can also reach us directly at{' '}
                    <a href={`mailto:syedishaqui097@gmail.com?subject=${encodeURIComponent(`FORZA Consultation: ${formState.service}`)}`} style={{ color: '#2563eb', textDecoration: 'underline' }}>
                      syedishaqui097@gmail.com
                    </a>.
                  </p>
                  <button
                    type="button"
                    className="ent-btn ent-btn-outline-light"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError('');
                      setFormState((prev) => ({ ...prev, message: '' }));
                    }}
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form className="ent-form" onSubmit={handleFormSubmit}>
                  <div className="ent-form-row">
                    <div className="ent-field">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jane Doe"
                        value={formState.name}
                        onChange={handleFieldChange}
                        required
                      />
                    </div>
                    <div className="ent-field">
                      <label htmlFor="contact-email">Work Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="jane@company.com"
                        value={formState.email}
                        onChange={handleFieldChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="ent-form-row">
                    <div className="ent-field">
                      <label htmlFor="contact-company">Company / Organization</label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder="Company name"
                        value={formState.company}
                        onChange={handleFieldChange}
                      />
                    </div>
                    <div className="ent-field">
                      <label htmlFor="contact-region">Region</label>
                      <select
                        id="contact-region"
                        name="region"
                        value={formState.region}
                        onChange={handleFieldChange}
                      >
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="India">India</option>
                        <option value="Other International">Other International</option>
                      </select>
                    </div>
                  </div>

                  <div className="ent-field">
                    <label htmlFor="contact-service">Primary Area of Interest</label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formState.service}
                      onChange={handleFieldChange}
                    >
                      {coreServices.map((service) => (
                        <option key={service.slug} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                      <option value="IT Consulting & Architecture Advisory">
                        IT Consulting &amp; Architecture Advisory
                      </option>
                    </select>
                  </div>

                  <div className="ent-field">
                    <label htmlFor="contact-message">Project Brief &amp; Objectives</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us about your goals, current systems, or timeline..."
                      value={formState.message}
                      onChange={handleFieldChange}
                      required
                    />
                  </div>

                  {submitError && (
                    <div className="ent-form-error" role="alert">
                      <p style={{ margin: '0 0 10px' }}>{submitError}</p>
                      <a className="ent-btn ent-btn-outline-light" href={mailtoHref}>
                        Send via Email App <ArrowIcon diagonal />
                      </a>
                    </div>
                  )}

                  <div className="ent-form-footer">
                    <button type="submit" className="ent-btn ent-btn-primary" disabled={submitting}>
                      {submitting ? 'Sending Request...' : 'Request Consultation'} <ArrowIcon />
                    </button>
                    <span className="ent-form-note">Or email hello@forzatech.net directly</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 12. Professional Footer */}
      <EnterpriseFooter />
    </div>
  );
}

export default BusinessShowcase;
