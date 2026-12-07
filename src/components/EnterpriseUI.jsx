import React, { useEffect, useRef, useState } from 'react';
import WorldMapFooter from '../WorldMapFooter.jsx';
import { coreServices, navLinks, faqs } from '../data/services.js';
import { businessServices } from '../data/businessServices.js';
import { SpaLink, useRouter } from '../router.jsx';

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
    tax: (
      <>
        <path d="M6 3h9l4 4v14H6V3Z" />
        <path d="M15 3v4h4M9 12h6M9 16h4" />
      </>
    ),
    ledger: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 8h8M8 12h8M8 16h5" />
      </>
    ),
    incorporation: (
      <>
        <path d="M4 21h16M6 21V7l6-4 6 4v14" />
        <path d="M10 11h4M10 15h4" />
      </>
    ),
    compliance: (
      <>
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="m9 14 2 2 4-4" />
      </>
    ),
    assurance: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4.35-4.35M8.5 11l1.8 1.8 3.2-3.6" />
      </>
    ),
    corporate: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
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
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);

  const isServiceRoute =
    pathname.startsWith('/services') ||
    pathname.startsWith('/service-architecture') ||
    pathname.startsWith('/business-professional-services');

  const isHome = pathname === '/' || pathname === '/index.html';

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      rafId = null;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setScrolled(scrollTop > 16);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/' && pathname !== '/index.html') {
      setActiveSection(isServiceRoute ? 'services' : '');
      return undefined;
    }

    const sectionIds = ['positioning', 'services', 'business-services', 'industries', 'approach', 'insights', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, isServiceRoute]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 140);
  };

  const closeAll = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  const canHoverDesktop = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 961px)').matches;

  return (
    <header className={`ent-header ${scrolled ? 'is-scrolled' : ''} ${isHome && !scrolled ? 'is-transparent' : ''}`}>
      <div className="ent-scroll-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <div className="ent-container ent-header-inner">
        <SpaLink
          className="ent-brand"
          href="/#top"
          onClick={closeAll}
          aria-label="FORZA IT Services & Consulting Home"
        >
          <BrandMark />
          <span className="ent-brand-text">
            <strong>FORZA</strong>
            <small>IT SERVICES &amp; CONSULTING</small>
          </span>
        </SpaLink>

        <nav className={menuOpen ? 'ent-nav is-open' : 'ent-nav'} aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id || (item.id === 'services' && isServiceRoute);
            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  className="ent-nav-dropdown-wrap"
                  ref={dropdownRef}
                  onMouseEnter={() => {
                    if (canHoverDesktop()) openDropdown();
                  }}
                  onMouseLeave={() => {
                    if (canHoverDesktop()) scheduleCloseDropdown();
                  }}
                >
                  <div className="ent-nav-dropdown-trigger">
                    <button
                      type="button"
                      className={`ent-nav-services-btn ${isActive ? 'is-active' : ''}`}
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <svg className={`ent-caret-svg ${servicesDropdownOpen ? 'is-open' : ''}`} viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.5 4.5 6 8l3.5-3.5" />
                      </svg>
                    </button>
                  </div>

                  {servicesDropdownOpen && (
                    <div
                      className="ent-nav-dropdown ent-nav-dropdown-wide"
                      role="menu"
                      onMouseEnter={() => {
                        if (canHoverDesktop()) openDropdown();
                      }}
                      onMouseLeave={() => {
                        if (canHoverDesktop()) scheduleCloseDropdown();
                      }}
                    >
                      <div className="ent-dropdown-divisions">
                        <div className="ent-dropdown-col">
                          <div className="ent-dropdown-col-head">
                            <span>Division 01</span>
                            <strong>Technology &amp; IT Services</strong>
                          </div>
                          <div className="ent-dropdown-list">
                            {coreServices.map((service) => (
                              <SpaLink
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                role="menuitem"
                                className="ent-dropdown-item"
                                onClick={closeAll}
                              >
                                <span className="ent-dropdown-icon">
                                  <ServiceIcon type={service.icon} />
                                </span>
                                <span>
                                  <strong>{service.name}</strong>
                                  <small>{service.shortName}</small>
                                </span>
                              </SpaLink>
                            ))}
                          </div>
                          <div className="ent-dropdown-footer">
                            <SpaLink href="/services" onClick={closeAll}>
                              View Service Architecture <ArrowIcon />
                            </SpaLink>
                          </div>
                        </div>

                        <div className="ent-dropdown-col ent-dropdown-col-biz">
                          <div className="ent-dropdown-col-head">
                            <span className="ent-biz-label">Division 02</span>
                            <strong>Business &amp; Professional Services</strong>
                          </div>
                          <div className="ent-dropdown-list">
                            {businessServices.map((service) => (
                              <SpaLink
                                key={service.slug}
                                href={`/business-professional-services/${service.slug}`}
                                role="menuitem"
                                className="ent-dropdown-item"
                                onClick={closeAll}
                              >
                                <span className="ent-dropdown-icon ent-dropdown-icon-biz">
                                  <ServiceIcon type={service.icon} />
                                </span>
                                <span>
                                  <strong>{service.name}</strong>
                                  <small>{service.shortName}</small>
                                </span>
                              </SpaLink>
                            ))}
                          </div>
                          <div className="ent-dropdown-footer">
                            <SpaLink href="/business-professional-services" onClick={closeAll}>
                              Explore Business &amp; Professional Services <ArrowIcon />
                            </SpaLink>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <SpaLink
                key={item.id}
                href={item.href}
                className={isActive ? 'is-active' : ''}
                onClick={closeAll}
              >
                {item.label}
              </SpaLink>
            );
          })}

          <SpaLink
            className="ent-btn ent-btn-primary ent-mobile-cta"
            href="/#contact"
            onClick={closeAll}
          >
            Discuss Your Project <ArrowIcon />
          </SpaLink>
        </nav>

        <div className="ent-header-actions">
          <SpaLink className="ent-btn ent-btn-primary ent-header-cta" href="/#contact" onClick={closeAll}>
            Discuss Your Project <ArrowIcon />
          </SpaLink>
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
        <div className="ent-footer-grid ent-footer-grid-5">
          <div className="ent-footer-brand">
            <SpaLink className="ent-brand" href="/#top">
              <BrandMark />
              <span className="ent-brand-text">
                <strong>FORZA</strong>
                <small>IT SERVICES &amp; CONSULTING</small>
              </span>
            </SpaLink>
            <p>
              Modern IT consulting, software engineering, and business &amp; professional advisory partner serving organizations across the USA, UK, Canada, and India.
            </p>
          </div>

          <div className="ent-footer-col">
            <h4>Technology &amp; IT Services</h4>
            <ul>
              {coreServices.map((service) => (
                <li key={service.slug}>
                  <SpaLink href={`/services/${service.slug}`}>{service.name}</SpaLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="ent-footer-col">
            <h4>Business &amp; Professional</h4>
            <ul>
              {businessServices.map((service) => (
                <li key={service.slug}>
                  <SpaLink href={`/business-professional-services/${service.slug}`}>{service.name}</SpaLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="ent-footer-col">
            <h4>Company</h4>
            <ul>
              <li><SpaLink href="/#positioning">IT Consulting</SpaLink></li>
              <li><SpaLink href="/services">Service Architecture</SpaLink></li>
              <li><SpaLink href="/business-professional-services">Business Division</SpaLink></li>
              <li><SpaLink href="/#industries">Industries We Serve</SpaLink></li>
              <li><SpaLink href="/#approach">Delivery Approach</SpaLink></li>
              <li><SpaLink href="/#insights">Insights &amp; Resources</SpaLink></li>
            </ul>
          </div>

          <div className="ent-footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="mailto:hello@forzatech.net">hello@forzatech.net</a></li>
              <li><SpaLink href="/#contact">Discuss Your Project</SpaLink></li>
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

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="ent-faq-list" role="region" aria-label="Frequently Asked Questions">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div className={`ent-faq-item ${isOpen ? 'is-open' : ''}`} key={item.question}>
            <button
              type="button"
              className="ent-faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.question}</span>
              <i className="ent-faq-plus" aria-hidden="true" />
            </button>
            <div id={panelId} className="ent-faq-panel" aria-hidden={!isOpen}>
              <div className="ent-faq-panel-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
