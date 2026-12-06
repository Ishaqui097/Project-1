import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WorldMapFooter from './WorldMapFooter.jsx';
import './showcase.css';
import './forza-world.css';

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  { icon:'ai', title:'AI & Agentic Automation', slug:'ai-agentic-automation', summary:'Turn repeatable work into intelligent, assisted workflows.', problem:'Manual handoffs and repetitive tasks slow teams down.', tags:['AI strategy','Agents','Automation'] },
  { icon:'code', title:'Software Development', slug:'software-development', summary:'Build custom software around the way your business works.', problem:'Off-the-shelf tools cannot support a critical workflow.', tags:['Web apps','APIs','Modernization'] },
  { icon:'web', title:'Web Development', slug:'web-development', summary:'Create fast, accessible digital experiences for customers and teams.', problem:'A dated or fragmented digital experience gets in the way.', tags:['Websites','Portals','Experience'] },
  { icon:'qa', title:'Quality Engineering & QA Automation', slug:'quality-engineering', summary:'Make quality a built-in part of every software release.', problem:'Regression risk makes every release slower and less certain.', tags:['Test strategy','Automation','Performance'] },
  { icon:'cloud', title:'Cloud Solutions', slug:'cloud-solutions', summary:'Design and evolve a resilient foundation for digital growth.', problem:'Infrastructure limits reliability, flexibility, or scale.', tags:['Cloud strategy','Migration','Operations'] },
  { icon:'shield', title:'Cybersecurity', slug:'cybersecurity', summary:'Reduce risk across applications, identities, and infrastructure.', problem:'Security needs are growing faster than internal capacity.', tags:['Security posture','Identity','Resilience'] },
  { icon:'chart', title:'Data Analytics & Business Intelligence', slug:'data-analytics-business-intelligence', summary:'Make trusted data easier to access and act on.', problem:'Important decisions rely on scattered or inconsistent data.', tags:['Data platforms','BI','Analytics'] },
  { icon:'infra', title:'DevOps & Infrastructure', slug:'devops-infrastructure', summary:'Improve the path from code to production with automation.', problem:'Manual releases and limited visibility slow delivery.', tags:['CI/CD','Infrastructure as code','Observability'] },
  { icon:'compass', title:'IT Consulting', slug:'it-strategy-consulting', summary:'Connect business priorities to a practical technology roadmap.', problem:'Teams need a clear direction before making the next investment.', tags:['IT strategy','Architecture','Advisory'] },
];

const clientTypes = [
  ['01','Startups & emerging businesses','A flexible technology partner to shape an idea, build an MVP, or establish sound foundations.','EARLY MOMENTUM'],
  ['02','Small & medium-sized businesses','Specialist capability for modernization, automation, security, and delivery without building every skill in-house.','PRACTICAL SCALE'],
  ['03','Growing enterprises','Focused expertise to support complex programs, extend delivery teams, and modernize critical systems.','CONNECTED DELIVERY'],
  ['04','International clients','A remote-ready consulting and engineering partner designed to collaborate across locations and time zones.','BORDERLESS COLLABORATION'],
  ['05','Businesses modernizing technology','A clear path from legacy constraints toward secure, maintainable, and adaptable platforms.','READY FOR CHANGE'],
];

const businessModels = [
  ['01','Project-based services','Defined outcomes, scope, milestones, and delivery windows for a specific business need.','Fixed scope · Milestones'],
  ['02','Dedicated development teams','A focused, collaborative team that extends a client’s product or engineering capacity.','Team extension · Iterative'],
  ['03','IT consulting','Advisory engagements that clarify options, shape architecture, and guide technology decisions.','Discovery · Roadmaps'],
  ['04','QA & testing engagements','Targeted quality strategy, test automation, and release confidence for software teams.','Assessment · Execution'],
  ['05','AI automation projects','Practical AI and workflow automation, from opportunity assessment through implementation.','Use cases · Integration'],
  ['06','Support & maintenance','Ongoing care for systems after launch, with a cadence for issue response and improvement.','Retainers · Continuous'],
];

const channels = [
  ['01','LinkedIn outreach','Share a clear point of view and start relevant professional conversations.','SOCIAL'],
  ['02','Direct prospecting','Identify organizations whose technology priorities match FORZA’s capabilities.','TARGETED'],
  ['03','Cold email outreach','Use thoughtful, tailored messages focused on a real business challenge.','DIRECT'],
  ['04','Networking','Build relationships through professional communities and business events.','RELATIONSHIPS'],
  ['05','Partnerships','Develop complementary relationships with agencies, platforms, and delivery partners.','ECOSYSTEM'],
  ['06','Freelance & business platforms','Build early visibility and pursue suitable opportunities through trusted marketplaces.','MARKETPLACES'],
  ['07','Website inbound leads','Use useful service content and clear calls to action to help prospects find FORZA.','INBOUND'],
  ['08','International business development','Build a repeatable approach to reaching and serving clients across markets.','GLOBAL'],
];

const workflow = [
  ['Discover','Align on the challenge, stakeholders, constraints, and desired business outcome.'],
  ['Understand','Explore the current environment, users, workflows, and dependencies.'],
  ['Plan','Agree a practical scope, priorities, architecture, measures, and delivery cadence.'],
  ['Build','Deliver in visible increments with collaboration, security, and maintainability in view.'],
  ['Test','Validate functionality, quality, performance, and readiness against agreed needs.'],
  ['Deliver','Release carefully, document decisions, and prepare teams to operate the solution.'],
  ['Support','Review outcomes, resolve issues, share knowledge, and plan improvements.'],
];

const roadmap = [
  ['PHASE 01','Foundation & positioning','Define the business focus, service portfolio, operating principles, and company story.'],
  ['PHASE 02','Website, brand & lead generation','Establish a credible digital presence and build initial outreach materials and channels.'],
  ['PHASE 03','Client acquisition & first projects','Build relationships, qualify opportunities, and deliver carefully scoped initial engagements.'],
  ['PHASE 04','Delivery team & partnerships','Grow delivery capacity and establish complementary partner relationships as demand supports.'],
  ['PHASE 05','International scale','Expand market reach and operating capability in response to proven client needs.'],
];

const differentiators = [
  ['01','Flexible engagement models','Projects, consulting, team extension, and ongoing support can fit different client needs.'],
  ['02','Practical technology solutions','Start with the business problem and choose technology to match the job.'],
  ['03','Quality-focused delivery','Build validation, automation, and reliable practices into the work.'],
  ['04','Modern AI capabilities','Explore responsible AI and automation where they can create practical value.'],
  ['05','Client-focused approach','Work transparently, collaborate closely, and keep outcomes visible.'],
  ['06','Scalable services','Bring the right skills for a focused need and evolve the engagement over time.'],
];

const industries = [
  ['01','Financial services','Secure, reliable digital services and clearer data for complex financial operations.','TRUST & RESILIENCE'],
  ['02','Healthcare & life sciences','Connected experiences and dependable systems that support care teams and patients.','CONNECTED CARE'],
  ['03','Manufacturing & industrial','Modernize operations, integrate production systems, and make data more useful.','SMART OPERATIONS'],
  ['04','Retail & commerce','Improve customer journeys, commerce platforms, and the technology behind fulfillment.','CONNECTED COMMERCE'],
  ['05','Technology & SaaS','Extend product engineering, cloud operations, quality, and platform capacity.','PRODUCT MOMENTUM'],
  ['06','Logistics & transportation','Connect operational platforms and improve visibility across complex workflows.','OPERATIONAL FLOW'],
];

const headlinePhrases = ['what’s next.','what matters.','what works.','what’s real.'];

function Arrow({ diagonal = false }) {
  return <svg className="show-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d={diagonal ? 'M5 15 15 5M6 5h9v9' : 'M3 10h13m-5-5 5 5-5 5'}/></svg>;
}

function BrandMark() {
  return <svg className="show-brand-mark" viewBox="0 0 40 40" aria-hidden="true"><path d="M7 30 17 8h8L15 30H7Zm11 0 10-22h6L24 30h-6Z" fill="currentColor"/><path d="M20 30h13" stroke="currentColor" strokeWidth="3"/></svg>;
}

function ServiceGlyph({ name }) {
  const paths = {
    ai:<><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/></>,
    code:<><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14"/></>,
    web:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    qa:<><path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="9"/></>,
    cloud:<><path d="M7 18a4 4 0 1 1 .8-7.9A6 6 0 0 1 19 11a3.5 3.5 0 0 1 0 7Z"/><path d="M12 13v7m-3-3 3 3 3-3"/></>,
    shield:<><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    chart:<><path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6"/></>,
    infra:<><rect x="4" y="4" width="16" height="6" rx="1"/><rect x="4" y="14" width="16" height="6" rx="1"/><path d="M8 7h.01M8 17h.01M12 7h5m-5 10h5"/></>,
    compass:<><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z"/></>,
  };
  return <svg className="show-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.compass}</svg>;
}

function NavBrand() {
  return <a className="show-brand" href="#opening" aria-label="FORZA, return to top"><BrandMark/><span>FORZA<small>IT SERVICES & CONSULTING</small></span></a>;
}

function ShowcaseHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="show-header"><NavBrand/><button className="show-menu-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={()=>setOpen(value=>!value)}><span/><span/></button><nav className={open?'show-top-nav nav-open':'show-top-nav'} aria-label="Main navigation"><a href="#who-we-are" onClick={close}>About FORZA</a><a href="#services" onClick={close}>Services</a><a href="#industries" onClick={close}>Industries</a><a href="#approach" onClick={close}>Our approach</a><a href="#why-forza" onClick={close}>Why FORZA</a><a className="mobile-contact-link" href="#footer-linkedin" onClick={close}>Contact FORZA <Arrow/></a></nav><a className="show-header-contact" href="#footer-linkedin">Let’s talk <Arrow/></a></header>;
}

function SectionHeading({ number, eyebrow, title, accent, note, titleId }) {
  return <div className="show-section-heading"><div><div className="show-eyebrow"><span>{number}</span>{eyebrow}</div><h2 id={titleId}>{title}<br/><em>{accent}</em></h2></div>{note && <p className="section-note">{note}</p>}</div>;
}

function BusinessShowcase() {
  const [workflowStep, setWorkflowStep] = useState(0);
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    const rotate = () => {
      window.clearInterval(timer);
      if (!document.hidden) timer = window.setInterval(() => setHeadlineIndex(index => (index + 1) % headlinePhrases.length), 5200);
    };
    document.addEventListener('visibilitychange', rotate);
    rotate();
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', rotate);
    };
  }, []);

  useEffect(() => {
    const root = document.querySelector('.business-showcase');
    if (!root) return undefined;
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = root.querySelectorAll('.show-section-heading, .story-grid, .story-signature, .capability-card, .technology-layout, .industry-card, .client-layout, .model-intro, .model-card, .acquisition-map, .delivery-visual, .roadmap-phase, .why-layout, .future-copy, .closing-copy');
      targets.forEach((target, index) => {
        gsap.fromTo(target, { autoAlpha: 0, y: 24 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: 'power2.out',
          delay: target.classList.contains('capability-card') ? (index % 4) * 0.045 : 0,
          scrollTrigger: { trigger: target, start: 'top 88%', once: true },
          onComplete: () => gsap.set(target, { clearProps: 'transform' }),
        });
      });
      const cards = root.querySelectorAll('.capability-card');
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      const tiltHandlers = [];
      if (finePointer) cards.forEach(card => {
        const move = event => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          card.style.setProperty('--tilt-x', `${(x - 0.5) * 4.2}deg`);
          card.style.setProperty('--tilt-y', `${(0.5 - y) * 4.2}deg`);
          card.style.setProperty('--light-x', `${x * 100}%`);
          card.style.setProperty('--light-y', `${y * 100}%`);
        };
        const leave = () => {
          card.style.setProperty('--tilt-x', '0deg');
          card.style.setProperty('--tilt-y', '0deg');
        };
        card.addEventListener('pointermove', move, { passive: true });
        card.addEventListener('pointerleave', leave, { passive: true });
        tiltHandlers.push(() => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerleave', leave);
        });
      });
      return () => {
        ScrollTrigger.getAll().forEach(trigger => {
          if (root.contains(trigger.trigger)) trigger.kill();
        });
        tiltHandlers.forEach(cleanup => cleanup());
      };
    });
    return () => motion.revert();
  }, []);

  return <div className="business-showcase">
    <ShowcaseHeader/>

    <main className="show-main">
      <section className="show-scene opening-scene" id="opening" aria-labelledby="opening-title">
        <div className="scene-grid"/>
        <div className="opening-copy"><div className="show-eyebrow"><span>01</span> A FOUNDER’S VISION <i>FORZA / OUR VISION</i></div><p className="vision-label">A PROPOSED IT SERVICES & CONSULTING BUSINESS</p><h1 id="opening-title">Engineering<br/><em><span className="hero-headline-word" key={headlinePhrases[headlineIndex]}>{headlinePhrases[headlineIndex]}</span></em></h1><p className="opening-lede">FORZA brings intelligent technology, thoughtful engineering, and practical business transformation together to help ambitious organizations move forward.</p><div className="opening-actions"><a className="show-cta" href="#who-we-are">Explore the FORZA vision <Arrow/></a><a className="show-quiet-link" href="#services">Meet the capabilities <Arrow/></a></div><div className="opening-footnote"><span className="signal-dot"/> A BUSINESS BEING BUILT WITH INTENT <span className="footnote-separator">/</span> PLANS, NOT CLAIMS</div></div>
        <a className="scene-scroll" href="#who-we-are"><span>SCROLL TO EXPLORE</span><i/></a>
      </section>

      <section className="show-scene story-scene" id="who-we-are" aria-labelledby="story-title">
        <SectionHeading number="02" eyebrow="WHO WE ARE" title="A technology partner" accent="built around progress." note="FORZA is a modern, flexible IT services and consulting company in formation. The vision is to help organizations solve meaningful business challenges with thoughtful technology." titleId="story-title"/>
        <div className="story-grid"><article className="founder-note"><span className="card-index">THE STARTING POINT / 01</span><div className="founder-mark"><BrandMark/></div><h3>Make capable technology<br/>feel within reach.</h3><p>Businesses deserve technology that fits their goals, teams, and stage of growth. FORZA is being shaped to connect sound advice with hands-on engineering and quality-focused delivery.</p><div className="note-rule"/><span className="proposed-label"><i/> FOUNDING PREMISE</span></article><div className="principle-stack"><article><span>01</span><div><h3>Business first</h3><p>Start with the outcome and the people behind the problem.</p></div><b>01</b></article><article><span>02</span><div><h3>Built to fit</h3><p>Shape the team, scope, and technology to the client’s context.</p></div><b>02</b></article><article><span>03</span><div><h3>Quality from day one</h3><p>Build reliability, security, and maintainability into the work.</p></div><b>03</b></article><article><span>04</span><div><h3>Designed to evolve</h3><p>Leave clients with a foundation they can continue to grow.</p></div><b>04</b></article></div></div>
        <div className="story-signature"><span>THE FORZA IDEA</span><p>Clarity in the complex. Momentum in the meaningful.</p><a href="#services" aria-label="Continue to services"><Arrow/></a></div>
      </section>

      <section className="show-scene capability-scene" id="services" aria-labelledby="services-title">
        <SectionHeading number="03" eyebrow="THE SERVICE PORTFOLIO" title="One partner." accent="Connected capability." note="These are the planned core offers. Each card opens a deeper service page with scope, delivery approach, and example outcomes." titleId="services-title"/>
        <div className="capability-grid">{capabilities.map((item,index)=><a className="capability-card" href={`/services/${item.slug}`} key={item.slug} style={{'--card-index':index}}><div className="capability-card-top"><span className="capability-index">0{index+1}</span><div className={`capability-art art-${item.icon}`}><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-core"><ServiceGlyph name={item.icon}/></div><i/></div><span className="capability-open"><Arrow diagonal/></span></div><h3>{item.title}</h3><p className="capability-summary">{item.summary}</p><div className="solves-label">CAN HELP WHEN</div><p className="capability-problem">{item.problem}</p><div className="capability-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div><div className="capability-link">EXPLORE SERVICE <Arrow/></div></a>)}</div>
        <a className="service-explorer-link" href="/services"><span>EXPLORE THE FULL CAPABILITY LANDSCAPE</span><span>Browse every FORZA service <Arrow/></span></a>
        <div className="planned-note"><span className="signal-dot"/> PLANNED SERVICE PORTFOLIO <i/> SERVICE DETAILS OPEN AS INDIVIDUAL PAGES</div>
      </section>

      <section className="show-scene technology-scene" id="technology" aria-labelledby="technology-title">
        <SectionHeading number="04" eyebrow="TECHNOLOGY & INNOVATION" title="Technology with" accent="business intent." note="We connect emerging tools with engineering fundamentals, starting with the outcome a business needs to create." titleId="technology-title"/>
        <div className="technology-layout"><div className="technology-visual" role="img" aria-label="A connected technology system linking AI, cloud, data, quality, and security"><div className="technology-grid"/><div className="technology-orbit tech-orbit-one"/><div className="technology-orbit tech-orbit-two"/><div className="technology-orbit tech-orbit-three"/><div className="technology-core"><BrandMark/><span>CONNECTED<br/>TECHNOLOGY</span></div><div className="technology-node tech-node-ai"><i/>AI & AGENTS</div><div className="technology-node tech-node-cloud"><i/>CLOUD</div><div className="technology-node tech-node-data"><i/>DATA</div><div className="technology-node tech-node-quality"><i/>QUALITY</div><div className="technology-node tech-node-security"><i/>SECURITY</div><div className="technology-visual-caption">ENGINEERED AROUND THE BUSINESS</div></div><div className="technology-copy"><span className="technology-overline">THE FORZA SYSTEM</span><h3>One clear direction.<br/><em>Connected disciplines.</em></h3><p>AI, software, data, cloud, security, and quality work best when teams consider them together. FORZA is being designed to bring those capabilities into one practical, coordinated engagement.</p><div className="technology-pillars"><div><span>01</span><b>Choose technology for a reason</b></div><div><span>02</span><b>Build with security and quality in mind</b></div><div><span>03</span><b>Leave room for what comes next</b></div></div><a className="technology-link" href="/services">Explore all capabilities <Arrow/></a></div></div>
      </section>

      <section className="show-scene industries-scene" id="industries" aria-labelledby="industries-title">
        <SectionHeading number="05" eyebrow="INDUSTRIES WE PLAN TO SERVE" title="Built around your" accent="operating world." note="Industry expertise starts by listening to the people, systems, and constraints that make each environment distinct." titleId="industries-title"/>
        <div className="industries-intro"><p>Our planned focus spans sectors where thoughtful engineering, dependable operations, and useful data can help organizations move forward.</p><span>PLANNED AREAS OF FOCUS <i/></span></div>
        <div className="industries-grid">{industries.map(([n,title,desc,tag])=><a className="industry-card" href="#contact" key={n}><div className="industry-card-top"><span>{n}</span><i><Arrow diagonal/></i></div><div className="industry-card-orbit" aria-hidden="true"><b/></div><h3>{title}</h3><p>{desc}</p><span className="industry-card-tag">{tag}</span></a>)}</div>
      </section>

      <section className="show-scene client-scene" id="clients" aria-labelledby="clients-title">
        <SectionHeading number="06" eyebrow="WHO WE PLAN TO SERVE" title="Built for ambitious" accent="businesses at every stage." note="The intended client profile spans organizations that need trusted technology direction and the capacity to act on it." titleId="clients-title"/>
        <div className="client-layout"><div className="client-orbit" aria-label="FORZA client segments"><div className="client-orbit-ring ring-outer"/><div className="client-orbit-ring ring-inner"/><div className="client-orbit-core"><BrandMark/><span>CLIENT<br/>OUTCOMES</span></div>{clientTypes.map(([n,title],i)=><div className={`client-orbit-label client-point-${i+1}`} key={n}><span>{n}</span>{title}</div>)}</div><div className="client-list">{clientTypes.map(([n,title,desc,tag])=><article key={n}><span className="client-number">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="client-tag">{tag}</span></article>)}</div></div>
        <div className="section-footline"><span>FOCUS: ORGANIZATIONS READY TO MOVE FROM COMPLEXITY TO CLARITY</span><a href="#business-model">How the business works <Arrow/></a></div>
      </section>

      <section className="show-scene model-scene" id="business-model" aria-labelledby="model-title">
        <SectionHeading number="07" eyebrow="HOW THE BUSINESS CAN WORK" title="Value created." accent="Revenue earned." note="A proposed mix of focused engagements and longer-term relationships—matched to the value a client needs." titleId="model-title"/>
        <div className="model-intro"><div className="model-stamp"><span>PROPOSED</span><b>BUSINESS<br/>MODEL</b><i>FORZA / 2026+</i></div><div><p className="model-lede">Build trust through useful work. Earn through outcomes clients can understand.</p><p>Engagements can begin with a defined need, expand into ongoing delivery, or start with advisory and discovery. The right model is agreed around scope, risk, and client priorities.</p></div></div>
        <div className="model-grid">{businessModels.map(([n,title,desc,terms])=><article className="model-card" key={n}><span className="model-number">{n}</span><div className="model-card-icon"><i/><i/><i/></div><h3>{title}</h3><p>{desc}</p><span className="model-terms">{terms}</span></article>)}</div>
        <div className="model-footer"><span>NO PRICING OR REVENUE CLAIMS</span><span>Each engagement would be scoped and agreed with the client.</span></div>
      </section>

      <section className="show-scene acquisition-scene" id="acquisition" aria-labelledby="acquisition-title">
        <SectionHeading number="08" eyebrow="CLIENT ACQUISITION STRATEGY" title="Earn attention." accent="Build trust." note="A balanced, proposed go-to-market system: direct conversations, trusted relationships, and useful digital presence." titleId="acquisition-title"/>
        <div className="acquisition-map"><div className="acquisition-center"><div className="acq-center-halo"/><BrandMark/><strong>FORZA</strong><span>TRUSTED<br/>RELATIONSHIPS</span></div><div className="acq-connector connector-h"/><div className="acq-connector connector-v"/><div className="channel-grid">{channels.map(([n,title,desc,tag])=><article className="channel-card" key={n}><span className="channel-number">{n}</span><span className="channel-tag">{tag}</span><h3>{title}</h3><p>{desc}</p><i className="channel-indicator"/></article>)}</div></div>
        <div className="acquisition-sequence"><span>DISCOVER</span><b>→</b><span>START A CONVERSATION</span><b>→</b><span>UNDERSTAND THE NEED</span><b>→</b><span>PROPOSE A FIT</span><b>→</b><span>DELIVER & EARN TRUST</span></div>
        <div className="planned-note"><span className="signal-dot"/> PROPOSED CHANNELS — PRIORITIES CAN EVOLVE WITH MARKET FEEDBACK</div>
      </section>

      <section className="show-scene delivery-scene" id="approach" aria-labelledby="delivery-title">
        <SectionHeading number="09" eyebrow="OUR APPROACH" title="A clear path from" accent="challenge to change." note="Select a step to see what the client and FORZA team would focus on together. The process is collaborative and adapts to the engagement." titleId="delivery-title"/>
        <div className="delivery-visual"><div className="delivery-track"><div className="track-line"><span style={{'--progress':`${(workflowStep/(workflow.length-1))*100}%`}}/></div>{workflow.map(([label],index)=><button className={index===workflowStep?'workflow-step selected':index<workflowStep?'workflow-step complete':'workflow-step'} key={label} onClick={()=>setWorkflowStep(index)} aria-pressed={index===workflowStep}><span className="workflow-dot">{index<workflowStep?'✓':String(index+1).padStart(2,'0')}</span><b>{label}</b></button>)}</div><div className="workflow-detail"><div className="workflow-detail-index">0{workflowStep+1} <span>/ 07</span></div><div><span className="workflow-detail-label">THE FOCUS</span><h3>{workflow[workflowStep][0]}</h3><p>{workflow[workflowStep][1]}</p></div><div className="workflow-controls"><button onClick={()=>setWorkflowStep(Math.max(0,workflowStep-1))} disabled={workflowStep===0} aria-label="Previous delivery step"><Arrow diagonal/></button><button onClick={()=>setWorkflowStep(Math.min(workflow.length-1,workflowStep+1))} disabled={workflowStep===workflow.length-1} aria-label="Next delivery step"><Arrow/></button></div></div></div>
        <div className="delivery-principles"><span>VISIBLE PROGRESS</span><span>SHARED DECISIONS</span><span>QUALITY THROUGHOUT</span><span>KNOWLEDGE TRANSFER</span></div>
      </section>

      <section className="show-scene roadmap-scene" id="roadmap" aria-labelledby="roadmap-title">
        <SectionHeading number="10" eyebrow="A REALISTIC GROWTH ROADMAP" title="Build the foundations." accent="Then earn the scale." note="These are proposed phases, not dated commitments. Progress should follow learning, client demand, and delivery capacity." titleId="roadmap-title"/>
        <div className="roadmap-topline"><span className="roadmap-status"><i/> PLANNED SEQUENCE</span><span>CAPACITY FOLLOWS PROVEN DEMAND</span></div><div className="roadmap-grid">{roadmap.map(([phase,title,desc],index)=><article className={`roadmap-phase ${index===0?'phase-current':''}`} key={phase}><div className="roadmap-marker"><span>{String(index+1).padStart(2,'0')}</span><i/></div><div className="roadmap-content"><span className="roadmap-phase-label">{phase} / PLANNED</span><h3>{title}</h3><p>{desc}</p><span className="phase-state">{index===0?'FOUNDATION':'FUTURE PHASE'}</span></div></article>)}</div>
        <div className="roadmap-caveat"><span>IMPORTANT</span><p>No client counts, revenue targets, or guaranteed dates are assumed. Each phase advances when its foundations are ready.</p></div>
      </section>

      <section className="show-scene why-scene" id="why-forza" aria-labelledby="why-title">
        <SectionHeading number="11" eyebrow="WHY FORZA" title="A partner designed" accent="to move with you." note="The FORZA position we intend to earn: capable, responsive, and grounded in the client’s business reality." titleId="why-title"/>
        <div className="why-layout"><div className="why-visual"><div className="why-orbit orbit-outer"/><div className="why-orbit orbit-mid"/><div className="why-orbit orbit-inner"/><div className="why-core"><BrandMark/><span>FORZA<br/><small>BY DESIGN</small></span></div><i className="why-beacon beacon-a"/><i className="why-beacon beacon-b"/><i className="why-beacon beacon-c"/></div><div className="why-grid">{differentiators.map(([n,title,desc])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><b>↗</b></article>)}</div></div>
        <div className="positioning-strip"><span>FLEXIBLE</span><i/><span>PRACTICAL</span><i/><span>QUALITY-LED</span><i/><span>CLIENT-FOCUSED</span><i/><span>SCALABLE</span></div>
      </section>

      <section className="show-scene future-scene" id="future-vision" aria-labelledby="future-title">
        <div className="future-backdrop" aria-hidden="true"><div className="future-globe"><i/><i/><i/><b/></div><div className="future-grid"/></div><div className="future-copy"><div className="show-eyebrow"><span>12</span> THE LONG VIEW</div><p className="future-overline">A VISION TO GROW INTO</p><h2 id="future-title">Trusted technology.<br/><em>Meaningful progress.</em><br/>Across borders.</h2><p>Our long-term vision is to build a trusted IT services and consulting company that helps organizations internationally use technology with confidence, purpose, and imagination.</p><p className="future-grounding">We’ll earn that future through consistent delivery, lasting relationships, and the discipline to grow at a pace we can support.</p><a href="#contact" className="show-cta">Bring the vision closer <Arrow/></a></div><div className="future-coordinates"><span>VISION / INTERNATIONAL</span><span>GROWTH / EARNED OVER TIME</span><span>IMPACT / BUILT TO LAST</span></div>
      </section>

      <section className="show-scene closing-scene" id="contact" aria-labelledby="closing-title">
        <div className="closing-orbit" aria-hidden="true"><div/><div/><div/><span>F</span><i/></div><div className="closing-copy"><div className="show-eyebrow"><span>13</span> CONTACT FORZA</div><p className="closing-pretitle">FORZA IT SERVICES & CONSULTING</p><h2 id="closing-title">The vision is clear.<br/><em>Let’s build what’s next.</em></h2><p>A modern technology partner for businesses ready to move forward—built on practical thinking, thoughtful engineering, and trust earned one engagement at a time.</p><a className="closing-email" href="mailto:hello@forzatech.net?subject=FORZA%20IT%20services%20inquiry">hello@forzatech.net <Arrow diagonal/></a><div className="closing-mark"><BrandMark/><span>FORZA<small>TECHNOLOGY, MOVING YOU FORWARD</small></span></div><span className="closing-disclaimer">PROPOSED SERVICES AND VISION · ENGAGEMENTS SHAPED AROUND CLIENT NEEDS</span></div>
      </section>
    </main>
    <footer className="show-footer"><div className="show-footer-top"><div className="show-footer-brand"><NavBrand/><p>Engineering intelligent technology and practical progress for ambitious organizations.</p></div><div className="show-footer-links"><span>EXPLORE FORZA</span><a href="#who-we-are">About FORZA</a><a href="#services">Services</a><a href="#industries">Industries</a><a href="#approach">Our approach</a><a href="#why-forza">Why FORZA</a></div><div className="show-footer-links"><span>BUSINESS VISION</span><a href="#business-model">Business model</a><a href="#acquisition">Client acquisition</a><a href="#roadmap">Growth roadmap</a><a href="#future-vision">Future vision</a></div><div className="show-footer-contact"><span>START A CONVERSATION</span><a href="mailto:hello@forzatech.net">hello@forzatech.net <Arrow diagonal/></a><a className="show-footer-back" href="#opening">Back to top ↑</a></div><div className="show-footer-social" id="footer-linkedin"><span>CONNECT</span><span className="linkedin-mark" role="img" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.2 8.1a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10h3.4v10H3.5zm5.5 0h3.3v1.4h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.2 2.2 4.2 5V20h-3.5v-4.8c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20H9z"/></svg></span></div></div><WorldMapFooter/><div className="show-footer-bottom"><span>© {new Date().getFullYear()} FORZA IT Services & Consulting</span><span>Business vision and plans are proposed; no client claims or guarantees.</span></div></footer>

  </div>;
}

export default BusinessShowcase;
