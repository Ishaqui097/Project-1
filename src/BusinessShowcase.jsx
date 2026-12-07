import React, { Suspense, lazy, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  EnterpriseHeader,
  EnterpriseFooter,
  ArrowIcon,
  ServiceIcon,
  FaqAccordion,
} from './components/EnterpriseUI.jsx';

const Hero3DCanvas = lazy(() => import('./components/Hero3DCanvas.jsx'));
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
import { businessServices } from './data/businessServices.js';
import { SpaLink, useRouter } from './router.jsx';

gsap.registerPlugin(ScrollTrigger);

export { EnterpriseHeader, EnterpriseFooter, ArrowIcon, ServiceIcon };

const designationSuggestions = [
  'CEO / Founder',
  'Co-Founder',
  'CTO',
  'CIO',
  'COO',
  'Managing Director',
  'VP of Engineering',
  'IT Director',
  'Project Manager',
  'Product Manager',
  'Business Development Manager',
  'Procurement Manager',
  'Other',
];

function BusinessShowcase() {
  const { search } = useRouter();
  const [activeTechCategory, setActiveTechCategory] = useState('All');
  const [activeStep, setActiveStep] = useState(0);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    designation: '',
    company: '',
    region: 'United States',
    service: 'AI & Intelligent Automation',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!search) return;
    const params = new URLSearchParams(search);
    const requestedService = params.get('service');
    if (requestedService) {
      setFormState((prev) => ({ ...prev, service: requestedService }));
    }
  }, [search]);

  useEffect(() => {
    const root = document.querySelector('.ent-site');
    if (!root) return undefined;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const heroEls = root.querySelectorAll('.ent-hero-animate');
      if (heroEls.length) {
        gsap.fromTo(
          heroEls,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            onComplete: () => gsap.set(heroEls, { clearProps: 'transform' }),
          }
        );
      }

      const revealEls = root.querySelectorAll('.ent-reveal');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            onComplete: () => gsap.set(el, { clearProps: 'transform' }),
          }
        );
      });

      const staggerGroups = [
        '.ent-services-grid .ent-service-card',
        '.ent-industries-grid .ent-industry-card',
        '.ent-why-grid .ent-why-card',
        '.ent-models-grid .ent-model-card',
        '.ent-insights-grid .ent-insight-card',
      ];
      staggerGroups.forEach((selector) => {
        const items = root.querySelectorAll(selector);
        if (!items.length) return;
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.055,
            ease: 'power3.out',
            scrollTrigger: { trigger: items[0], start: 'top 90%', once: true },
            onComplete: () => gsap.set(items, { clearProps: 'transform' }),
          }
        );
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (root.contains(trigger.trigger)) trigger.kill();
        });
      };
    });

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tiltCleanups = [];

    if (finePointer && !reducedMotion) {
      const cards = root.querySelectorAll('.ent-service-card');
      cards.forEach((card) => {
        const onMove = (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          card.style.setProperty('--rx', `${(0.5 - y) * 5}deg`);
          card.style.setProperty('--ry', `${(x - 0.5) * 5}deg`);
          card.style.setProperty('--mx', `${x * 100}%`);
          card.style.setProperty('--my', `${y * 100}%`);
        };
        const onLeave = () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        };
        card.addEventListener('pointermove', onMove, { passive: true });
        card.addEventListener('pointerleave', onLeave, { passive: true });
        tiltCleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });
    }

    return () => {
      motion.revert();
      tiltCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validateForm() {
    const errors = {};
    if (!formState.name.trim()) errors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errors.email = 'Please enter a valid work email address.';
    }
    if (!formState.designation.trim()) {
      errors.designation = 'Please enter your designation or job title.';
    }
    if (formState.message.trim().length < 8) {
      errors.message = 'Please share a brief overview of your project or goals.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  const selectedDivision = businessServices.some((item) => item.name === formState.service)
    ? 'Business & Professional Services'
    : formState.service === 'Multi-Division Advisory (IT + Business)'
    ? 'Technology & Business Advisory'
    : 'Technology & IT Services';

  async function handleFormSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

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
          subject: `FORZA Consultation Request [${selectedDivision}]: ${formState.service} (${formState.name} - ${formState.designation.trim()})`,
          from_name: 'FORZA Website Consultation Form',
          name: formState.name.trim(),
          email: formState.email.trim(),
          designation: formState.designation.trim(),
          company: formState.company.trim() || 'Not provided',
          region: formState.region,
          division: selectedDivision,
          service: formState.service,
          message: formState.message.trim(),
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
    `FORZA Consultation Request [${selectedDivision}]: ${formState.service}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nWork Email: ${formState.email}\nDesignation / Job Title: ${formState.designation}\nCompany: ${formState.company || 'Not provided'}\nRegion: ${formState.region}\nDivision: ${selectedDivision}\nService: ${formState.service}\n\nProject Brief:\n${formState.message}`
  )}`;

  const visibleTechGroups =
    activeTechCategory === 'All'
      ? techCapabilities
      : techCapabilities.filter((group) => group.category === activeTechCategory);
  const currentDelivery = deliveryApproach[activeStep];

  return (
    <div className="ent-site ent-page-enter" id="top">
      <EnterpriseHeader />

      <main>
        {/* 2. Hero Section */}
        <section className="ent-hero" aria-labelledby="hero-title">
          <div className="ent-hero-grid-bg" aria-hidden="true" />
          <div className="ent-hero-glow" aria-hidden="true" />
          <Suspense fallback={null}>
            <Hero3DCanvas />
          </Suspense>
          <div className="ent-container ent-hero-layout ent-hero-minimal">
            <div className="ent-hero-copy">
              <div className="ent-eyebrow ent-eyebrow-dark ent-hero-animate">
                <span className="ent-eyebrow-dot" />
                International Technology &amp; Business Consulting
              </div>
              <h1 id="hero-title" className="ent-hero-animate">
                Engineering Intelligent Technology.
                <span>Accelerating Business Growth.</span>
              </h1>
              <p className="ent-hero-lede ent-hero-animate">
                We help ambitious businesses build, modernize, secure, and scale through intelligent technology and professional business solutions.
              </p>
              <div className="ent-hero-actions ent-hero-animate">
                <SpaLink className="ent-btn ent-btn-primary" href="/#contact">
                  Discuss Your Project <ArrowIcon />
                </SpaLink>
                <SpaLink className="ent-btn ent-btn-secondary" href="/#services">
                  Explore Our Services <ArrowIcon />
                </SpaLink>
              </div>
              <div className="ent-hero-markets ent-hero-animate">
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
          </div>
        </section>

        {/* 3. Company Positioning & Mission / Vision */}
        <section className="ent-section ent-section-white" id="positioning" aria-labelledby="positioning-title">
          <div className="ent-container ent-mv-layout ent-reveal">
            <div className="ent-mv-positioning">
              <div className="ent-eyebrow">
                <span className="ent-eyebrow-dot" />
                About FORZA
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
              <div className="ent-mv-actions">
                <SpaLink className="ent-btn ent-btn-primary" href="/#contact">
                  Schedule a Discovery Call <ArrowIcon />
                </SpaLink>
              </div>
              <div className="ent-mv-meta">
                <span>USA · UK · Canada · India</span>
                <span>Technology &amp; Business Advisory</span>
              </div>
            </div>

            <div className="ent-mv-editorial">
              <article className="ent-mv-mission">
                <div className="ent-mv-kicker">
                  <span>01</span>
                  <strong>OUR MISSION</strong>
                  <i aria-hidden="true" />
                </div>
                <h3>&ldquo;Empowering Businesses Through Technology, Expertise &amp; Innovation.&rdquo;</h3>
                <p>
                  Our mission is to help businesses navigate complexity and achieve sustainable growth by bringing together intelligent technology, professional expertise, and practical business solutions.
                </p>
                <p>
                  Through software engineering, AI-driven innovation, financial and business consulting, accounting, taxation, and compliance support, we aim to simplify operations, strengthen business foundations, and create meaningful value for our clients.
                </p>
              </article>

              <article className="ent-mv-vision">
                <div className="ent-mv-kicker ent-mv-kicker-dark">
                  <span>02</span>
                  <strong>OUR VISION</strong>
                  <i aria-hidden="true" />
                </div>
                <h3>&ldquo;To Become a Trusted Partner in Business &amp; Technological Progress.&rdquo;</h3>
                <p>
                  Our vision is to build a globally recognized consulting brand that brings technology, financial expertise, and business knowledge together to help organizations grow with confidence.
                </p>
                <p>
                  We aspire to create lasting partnerships, deliver dependable solutions, and empower businesses of every size to adapt, innovate, and succeed in an evolving global economy.
                </p>
              </article>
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
                <SpaLink className="ent-service-card" href={`/services/${service.slug}`} key={service.slug}>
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

            <div className="ent-services-footer ent-reveal">
              <p>
                <strong>Need help scoping a multi-disciplinary initiative?</strong> Our consulting team helps you sequence the right capabilities.
              </p>
              <SpaLink className="ent-btn ent-btn-outline-light" href="/services">
                View Service Architecture <ArrowIcon />
              </SpaLink>
            </div>
          </div>
        </section>

        {/* 4B. Business & Professional Services Division */}
        <section className="ent-section ent-biz-section" id="business-services" aria-labelledby="biz-services-title">
          <div className="ent-container">
            <div className="ent-section-head ent-reveal">
              <div>
                <div className="ent-biz-eyebrow-light">
                  <span className="ent-eyebrow-dot" />
                  Division 02 · Business &amp; Professional Services
                </div>
                <h2 id="biz-services-title">Financial, regulatory, and<br />corporate advisory.</h2>
              </div>
              <p>
                Separate from our IT engineering division, FORZA supports founders and finance leaders with accounting, tax coordination, incorporation, and compliance—with regulated statutory work delivered through authorized professionals.
              </p>
            </div>

            <div className="ent-services-grid ent-reveal">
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
                    Explore practice <ArrowIcon diagonal />
                  </span>
                </SpaLink>
              ))}
            </div>

            <div className="ent-services-footer ent-biz-footer-bar ent-reveal">
              <p>
                <strong>Looking for accounting, tax, or corporate compliance support?</strong> Regulated filings and audits are coordinated through appropriately qualified and authorized practitioners.
              </p>
              <SpaLink className="ent-btn ent-btn-biz" href="/business-professional-services">
                Explore Business &amp; Professional Services <ArrowIcon />
              </SpaLink>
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
              <SpaLink className="ent-btn ent-btn-primary" href="/#contact">
                Start a Conversation <ArrowIcon />
              </SpaLink>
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

            <div className="ent-tech-filters ent-reveal" role="tablist" aria-label="Filter technology capabilities">
              <button
                type="button"
                role="tab"
                aria-selected={activeTechCategory === 'All'}
                className={activeTechCategory === 'All' ? 'is-active' : ''}
                onClick={() => setActiveTechCategory('All')}
              >
                All Domains
              </button>
              {techCapabilities.map((group) => (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  aria-selected={activeTechCategory === group.category}
                  className={activeTechCategory === group.category ? 'is-active' : ''}
                  onClick={() => setActiveTechCategory(group.category)}
                >
                  {group.category}
                </button>
              ))}
            </div>

            <div className="ent-tech-grid ent-reveal">
              {visibleTechGroups.map((group) => (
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

              <div className="ent-approach-detail" role="tabpanel" key={currentDelivery.step}>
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
                <SpaLink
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
                </SpaLink>
              ))}
            </div>

            <div className="ent-faq-wrap ent-reveal">
              <div className="ent-faq-intro">
                <div className="ent-eyebrow">
                  <span className="ent-eyebrow-dot" />
                  Common Questions
                </div>
                <h3>Working with FORZA</h3>
                <p>Quick answers on how we scope engagements, collaborate across time zones, and structure delivery.</p>
              </div>
              <FaqAccordion />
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
                <form className="ent-form" onSubmit={handleFormSubmit} noValidate>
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
                        aria-invalid={Boolean(fieldErrors.name)}
                        required
                      />
                      {fieldErrors.name && <span className="ent-field-error">{fieldErrors.name}</span>}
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
                        aria-invalid={Boolean(fieldErrors.email)}
                        required
                      />
                      {fieldErrors.email && <span className="ent-field-error">{fieldErrors.email}</span>}
                    </div>
                  </div>

                  <div className="ent-field">
                    <label htmlFor="contact-designation">Designation / Job Title</label>
                    <input
                      id="contact-designation"
                      name="designation"
                      type="text"
                      list="designation-suggestions"
                      autoComplete="organization-title"
                      placeholder="e.g. CTO, CEO, IT Director, Project Manager"
                      value={formState.designation}
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(fieldErrors.designation)}
                      required
                    />
                    <datalist id="designation-suggestions">
                      {designationSuggestions.map((title) => (
                        <option key={title} value={title} />
                      ))}
                    </datalist>
                    {fieldErrors.designation && (
                      <span className="ent-field-error">{fieldErrors.designation}</span>
                    )}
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
                      <optgroup label="Technology &amp; IT Services">
                        {coreServices.map((service) => (
                          <option key={service.slug} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                        <option value="IT Consulting & Architecture Advisory">
                          IT Consulting &amp; Architecture Advisory
                        </option>
                      </optgroup>
                      <optgroup label="Business &amp; Professional Services">
                        {businessServices.map((service) => (
                          <option key={service.slug} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Combined Advisory">
                        <option value="Multi-Division Advisory (IT + Business)">
                          Multi-Division Advisory (IT + Business)
                        </option>
                      </optgroup>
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
                      aria-invalid={Boolean(fieldErrors.message)}
                      required
                    />
                    {fieldErrors.message && <span className="ent-field-error">{fieldErrors.message}</span>}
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
