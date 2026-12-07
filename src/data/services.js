/**
 * Unified enterprise service portfolio and content architecture for FORZA.
 * Six core engineering & delivery services, guided by overarching IT Consulting.
 */

export const coreServices = [
  {
    id: '01',
    icon: 'ai',
    slug: 'ai-intelligent-automation',
    name: 'AI & Intelligent Automation',
    shortName: 'AI & Automation',
    summary:
      'Design and integrate practical AI workflows, copilots, and process automation that eliminate manual bottlenecks and accelerate decision-making.',
    intro:
      'We help organizations move beyond experimentation into governed, production-ready AI systems that augment teams, streamline complex operations, and deliver measurable efficiency.',
    tags: ['Agentic Workflows', 'Enterprise Copilots', 'Process Orchestration', 'AI Governance'],
    focus: [
      'AI readiness, use-case discovery, and ROI framing',
      'Custom LLM copilots, RAG knowledge systems, and agent workflows',
      'End-to-end business process automation and system orchestration',
      'Model evaluation, guardrails, and responsible AI governance',
    ],
    stages: [
      'Map high-friction workflows',
      'Design human-in-the-loop architecture',
      'Build, integrate, and validate',
      'Monitor accuracy and scale safely',
    ],
    outcomes: [
      'Reduced repetitive operational overhead',
      'Faster, context-rich internal and customer responses',
      'Auditable, governed AI systems teams can trust',
    ],
  },
  {
    id: '02',
    icon: 'code',
    slug: 'software-web-development',
    name: 'Software & Web Development',
    shortName: 'Software & Web',
    summary:
      'Architect and engineer custom web platforms, enterprise applications, and resilient APIs tailored to your exact business workflows.',
    intro:
      'From focused greenfield products and SaaS platforms to modernizing core business applications, we build maintainable, accessible, and high-performance software designed for long-term evolution.',
    tags: ['Custom Platforms', 'Web Applications', 'API Engineering', 'Legacy Modernization'],
    focus: [
      'Product architecture, discovery, and technical roadmapping',
      'Full-stack web applications, customer portals, and SaaS platforms',
      'Secure REST/GraphQL APIs and third-party system integrations',
      'Incremental legacy refactoring and application modernization',
    ],
    stages: [
      'Align on business workflows',
      'Architect modular foundations',
      'Deliver in iterative sprints',
      'Optimize, document, and evolve',
    ],
    outcomes: [
      'Software purpose-built for how your organization operates',
      'Fast, accessible digital experiences across devices',
      'Clean, well-tested codebases your internal teams can own',
    ],
  },
  {
    id: '03',
    icon: 'cloud',
    slug: 'cloud-devops-engineering',
    name: 'Cloud & DevOps Engineering',
    shortName: 'Cloud & DevOps',
    summary:
      'Build resilient, scalable cloud foundations and automated CI/CD pipelines that improve deployment velocity, reliability, and cost control.',
    intro:
      'We design cloud architectures and modern DevOps practices that remove infrastructure friction, standardize environments with Infrastructure as Code, and give engineering teams full operational visibility.',
    tags: ['Cloud Architecture', 'CI/CD Automation', 'Infrastructure as Code', 'Observability'],
    focus: [
      'Cloud landing zones, migrations, and workload modernization',
      'Automated CI/CD pipelines and release engineering',
      'Terraform / Infrastructure as Code and container orchestration',
      'Observability, SRE practices, and cloud cost optimization (FinOps)',
    ],
    stages: [
      'Assess workloads and bottlenecks',
      'Design resilient target architecture',
      'Automate provisioning and delivery',
      'Instrument, monitor, and optimize',
    ],
    outcomes: [
      'Repeatable, low-risk production deployments',
      'High availability and predictable scaling under load',
      'Transparent cloud spend tied to business priorities',
    ],
  },
  {
    id: '04',
    icon: 'shield',
    slug: 'cybersecurity-risk-management',
    name: 'Cybersecurity & Risk Management',
    shortName: 'Cybersecurity & Risk',
    summary:
      'Protect critical applications, cloud infrastructure, and enterprise identities with practical security controls and proactive risk governance.',
    intro:
      'Security is embedded from architecture through operations. We help organizations assess exposure, harden cloud and application surfaces, and establish resilient identity and response practices.',
    tags: ['Security Posture', 'App & Cloud Security', 'Identity & Access', 'Risk Governance'],
    focus: [
      'Application, cloud, and infrastructure security assessments',
      'Identity and access management (IAM), SSO, and zero-trust patterns',
      'Secure SDLC integration, vulnerability remediation, and hardening',
      'Business continuity, backup strategy, and incident readiness planning',
    ],
    stages: [
      'Evaluate threat surface and exposure',
      'Prioritize material business risks',
      'Implement layered security controls',
      'Monitor, test, and strengthen posture',
    ],
    outcomes: [
      'Reduced attack surface across apps, cloud, and workforce',
      'Clearer risk visibility for engineering and leadership',
      'Stronger operational resilience and audit readiness',
    ],
  },
  {
    id: '05',
    icon: 'qa',
    slug: 'quality-engineering-qa-automation',
    name: 'Quality Engineering & QA Automation',
    shortName: 'Quality Engineering',
    summary:
      'Shift quality left with risk-based test strategies, automated UI and API suites, and performance validation built into every release.',
    intro:
      'Confidence at release speed requires quality engineering—not last-minute manual checks. We embed automated regression, integration, and non-functional testing directly into your delivery pipeline.',
    tags: ['Test Automation', 'API & UI Suites', 'Performance Testing', 'Release Confidence'],
    focus: [
      'End-to-end quality strategy and risk-based test planning',
      'Automated UI, API, and integration test frameworks',
      'Performance, load, accessibility, and cross-browser validation',
      'Continuous testing integrated into CI/CD release gates',
    ],
    stages: [
      'Identify critical user journeys and risks',
      'Establish reliable quality signals',
      'Automate high-value regression suites',
      'Measure coverage and accelerate releases',
    ],
    outcomes: [
      'Earlier defect detection before production',
      'Faster, more predictable release cycles',
      'Reduced manual regression effort for product teams',
    ],
  },
  {
    id: '06',
    icon: 'chart',
    slug: 'data-engineering-business-intelligence',
    name: 'Data Engineering & Business Intelligence',
    shortName: 'Data & BI',
    summary:
      'Transform fragmented operational data into governed pipelines, modern data platforms, and executive-ready analytics.',
    intro:
      'Reliable decisions require trusted data. We architect clean ingestion pipelines, governed data models, and intuitive business intelligence layers that connect raw systems to clear strategic insight.',
    tags: ['Data Pipelines', 'Modern Warehousing', 'Executive BI', 'Data Governance'],
    focus: [
      'Data platform architecture and cloud warehouse modernization',
      'Automated batch and streaming ETL/ELT data pipelines',
      'Semantic modeling, KPI standardization, and executive dashboards',
      'Data quality checks, lineage, and role-based access governance',
    ],
    stages: [
      'Clarify key decisions and data sources',
      'Design governed data foundations',
      'Build automated, tested pipelines',
      'Deliver self-service BI and iterate',
    ],
    outcomes: [
      'Consistent, single-source-of-truth business metrics',
      'Faster access to actionable operational intelligence',
      'Clean, governed data ready for analytics and AI',
    ],
  },
];

// Map legacy slugs to the 6 core services so existing links never break.
const legacySlugMap = {
  'ai-agentic-automation': 'ai-intelligent-automation',
  'machine-learning-mlops': 'ai-intelligent-automation',
  'blockchain-emerging-technology': 'ai-intelligent-automation',
  'software-development': 'software-web-development',
  'web-development': 'software-web-development',
  'mobile-app-development': 'software-web-development',
  'product-engineering': 'software-web-development',
  'ux-ui-design': 'software-web-development',
  'enterprise-integration': 'software-web-development',
  'api-development-integration': 'software-web-development',
  'crm-erp-solutions': 'software-web-development',
  'legacy-modernization': 'software-web-development',
  'it-strategy-consulting': 'software-web-development',
  'cloud-solutions': 'cloud-devops-engineering',
  'devops-infrastructure': 'cloud-devops-engineering',
  'cloud-migration-modernization': 'cloud-devops-engineering',
  'finops-cloud-cost-optimization': 'cloud-devops-engineering',
  'managed-it-services': 'cloud-devops-engineering',
  'it-service-management': 'cloud-devops-engineering',
  'network-workplace': 'cloud-devops-engineering',
  'cybersecurity': 'cybersecurity-risk-management',
  'identity-access-management': 'cybersecurity-risk-management',
  'disaster-recovery-business-continuity': 'cybersecurity-risk-management',
  'quality-engineering': 'quality-engineering-qa-automation',
  'data-analytics-business-intelligence': 'data-engineering-business-intelligence',
  'data-engineering-governance': 'data-engineering-business-intelligence',
};

export function findCoreService(slug) {
  const resolved = legacySlugMap[slug] || slug;
  return coreServices.find((service) => service.slug === resolved) || null;
}

export const consultingPillars = [
  {
    index: '01',
    title: 'Technology Strategy & Roadmapping',
    detail: 'Align architecture, build-vs-buy choices, and modernization sequencing directly to business priorities.',
  },
  {
    index: '02',
    title: 'Solution Architecture & Governance',
    detail: 'Establish scalable system boundaries, security baselines, and integration standards before writing code.',
  },
  {
    index: '03',
    title: 'Cross-Border Execution',
    detail: 'Coordinate consulting, engineering, and quality assurance seamlessly across USA, UK, Canada, and India time zones.',
  },
];

export const industries = [
  {
    code: '01',
    name: 'Technology & SaaS',
    summary: 'Accelerate product roadmaps, harden multi-tenant cloud infrastructure, and automate QA for faster releases.',
    focus: 'Product Engineering · Cloud · QA',
  },
  {
    code: '02',
    name: 'Financial Services & FinTech',
    summary: 'Build resilient digital platforms, strengthen identity and risk controls, and unify reporting pipelines.',
    focus: 'Security · Data · Modernization',
  },
  {
    code: '03',
    name: 'Healthcare & Life Sciences',
    summary: 'Design reliable, privacy-conscious portals, interoperable APIs, and governed operational analytics.',
    focus: 'Interoperability · Cloud · Governance',
  },
  {
    code: '04',
    name: 'Retail & Digital Commerce',
    summary: 'Modernize storefronts, integrate inventory and fulfillment APIs, and turn customer data into clear insight.',
    focus: 'Web Platforms · Integration · BI',
  },
  {
    code: '05',
    name: 'Manufacturing & Logistics',
    summary: 'Automate manual operational workflows, connect ERP/supply-chain data, and improve system visibility.',
    focus: 'AI Automation · Data · APIs',
  },
  {
    code: '06',
    name: 'Professional & B2B Services',
    summary: 'Equip growing organizations with custom client portals, workflow automation, and dependable cloud foundations.',
    focus: 'Workflows · Portals · Security',
  },
];

export const whyForza = [
  {
    index: '01',
    title: 'Consulting-Led Engineering',
    description:
      'Every engagement starts with business clarity. We challenge unnecessary complexity and align technical decisions to measurable operational outcomes.',
  },
  {
    index: '02',
    title: 'Direct Senior Collaboration',
    description:
      'Work directly with experienced architects and engineers who take ownership of delivery—without layers of bureaucracy or handoff friction.',
  },
  {
    index: '03',
    title: 'Built-In Security & Quality',
    description:
      'Security controls, automated testing, and observability are integrated from day one rather than bolted on at the end of a release.',
  },
  {
    index: '04',
    title: 'International Delivery Mindset',
    description:
      'Structured communication, clear documentation, and asynchronous-friendly workflows designed for teams across the USA, UK, Canada, and India.',
  },
];

export const techCapabilities = [
  {
    category: 'AI & Automation',
    items: ['LLM Copilots & RAG', 'Agentic Orchestration', 'Workflow Automation', 'Evaluation & Guardrails'],
  },
  {
    category: 'Application & Web',
    items: ['React & TypeScript', 'Node.js / Python / .NET', 'REST & GraphQL APIs', 'Accessible Design Systems'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS, Azure & GCP', 'Kubernetes & Containers', 'Terraform / IaC', 'GitHub Actions & CI/CD'],
  },
  {
    category: 'Security & Quality',
    items: ['Zero-Trust & IAM', 'Cloud Posture Hardening', 'Playwright / Cypress / API QA', 'Load & Performance Testing'],
  },
  {
    category: 'Data & Intelligence',
    items: ['Modern Data Warehouses', 'Batch & Streaming ETL', 'Semantic KPI Layers', 'Executive BI Dashboards'],
  },
  {
    category: 'Architecture & Consulting',
    items: ['Technical Discovery', 'Legacy Modernization', 'System Integration', 'Engineering Enablement'],
  },
];

export const engagementModels = [
  {
    code: '01',
    title: 'Project-Based Delivery',
    cadence: 'Fixed Scope · Clear Milestones',
    description:
      'Ideal for well-defined initiatives—such as launching a web platform, migrating a cloud workload, or automating a core workflow—with transparent deliverables.',
    bestFor: 'Defined builds, migrations & MVPs',
  },
  {
    code: '02',
    title: 'Dedicated Engineering Teams',
    cadence: 'Monthly Retainer · Embedded Velocity',
    description:
      'Extend your internal product or IT organization with a cohesive pod of engineers, QA specialists, and architects working inside your cadence.',
    bestFor: 'SaaS scale-ups & ongoing roadmaps',
  },
  {
    code: '03',
    title: 'IT Consulting & Architecture Advisory',
    cadence: 'Focused Sprints · Strategic Clarity',
    description:
      'Targeted discovery, architecture reviews, security posture assessments, and AI readiness roadmaps before committing major capital.',
    bestFor: 'Technical due diligence & modernization plans',
  },
  {
    code: '04',
    title: 'Managed Support & Optimization',
    cadence: 'Continuous Care · SLA-Aligned',
    description:
      'Ongoing reliability engineering, security patching, QA regression maintenance, and continuous performance improvements post-launch.',
    bestFor: 'Production stability & long-term evolution',
  },
];

export const deliveryApproach = [
  {
    step: '01',
    title: 'Discover & Align',
    summary: 'Clarify business objectives, operational constraints, stakeholders, and success metrics.',
    deliverable: 'Discovery brief & prioritized scope',
  },
  {
    step: '02',
    title: 'Architect & Plan',
    summary: 'Design target system architecture, security boundaries, data models, and sprint milestones.',
    deliverable: 'Solution blueprint & delivery roadmap',
  },
  {
    step: '03',
    title: 'Engineer & Integrate',
    summary: 'Build in transparent, testable increments with regular demos and clean code standards.',
    deliverable: 'Working software & documented APIs',
  },
  {
    step: '04',
    title: 'Assure & Harden',
    summary: 'Validate functionality, automated test coverage, performance benchmarks, and security controls.',
    deliverable: 'QA sign-off & security checklist',
  },
  {
    step: '05',
    title: 'Launch, Transfer & Evolve',
    summary: 'Deploy with observability in place, train internal teams, and support continuous improvement.',
    deliverable: 'Production release & runbooks',
  },
];

export const insightsResources = [
  {
    category: 'AI & AUTOMATION BRIEF',
    readTime: 'Executive Guide',
    title: 'Moving AI from Proof of Concept to Governed Production',
    summary:
      'A practical framework for identifying high-ROI automation workflows, establishing human-in-the-loop guardrails, and measuring real operational impact.',
    serviceSlug: 'ai-intelligent-automation',
  },
  {
    category: 'CLOUD & DEVOPS PERSPECTIVE',
    readTime: 'Architecture Note',
    title: 'Designing Cloud Foundations That Balance Velocity and Cost Control',
    summary:
      'How growing SaaS and mid-market teams use Infrastructure as Code, automated CI/CD, and FinOps visibility to scale without runaway cloud spend.',
    serviceSlug: 'cloud-devops-engineering',
  },
  {
    category: 'QUALITY & SECURITY',
    readTime: 'Engineering Playbook',
    title: 'Integrating Shift-Left QA and Security Into Every Release Cycle',
    summary:
      'Why embedding automated API/UI regression and identity-first security checks early reduces production defects and accelerates release confidence.',
    serviceSlug: 'quality-engineering-qa-automation',
  },
];

export const architectureConnections = {
  'ai-intelligent-automation': {
    layer: 'Intelligence & Automation Layer',
    role: 'Embeds agentic workflows, copilots, and orchestration directly into business operations.',
    connectsWith: ['software-web-development', 'data-engineering-business-intelligence', 'cybersecurity-risk-management'],
    integrationSummary:
      'AI Automation integrates with custom software and business applications via APIs, draws governed context from Data Engineering pipelines, and operates within Cybersecurity guardrails.',
  },
  'software-web-development': {
    layer: 'Core Application & Experience Layer',
    role: 'Builds customer portals, SaaS products, internal tools, and integration APIs.',
    connectsWith: ['ai-intelligent-automation', 'cloud-devops-engineering', 'quality-engineering-qa-automation'],
    integrationSummary:
      'Software Engineering connects with cloud infrastructure and external APIs, embeds AI capabilities into user workflows, and relies on Quality Engineering for release confidence.',
  },
  'data-engineering-business-intelligence': {
    layer: 'Data & Decision Layer',
    role: 'Transforms fragmented operational systems into governed pipelines and executive BI.',
    connectsWith: ['ai-intelligent-automation', 'software-web-development', 'cloud-devops-engineering'],
    integrationSummary:
      'Data Engineering enables analytics, business intelligence, and clean retrieval foundations for AI—running on scalable Cloud & DevOps storage and compute.',
  },
  'cloud-devops-engineering': {
    layer: 'Foundation & Delivery Layer',
    role: 'Provides scalable cloud infrastructure, Infrastructure as Code, and automated CI/CD.',
    connectsWith: ['software-web-development', 'cybersecurity-risk-management', 'quality-engineering-qa-automation'],
    integrationSummary:
      'Cloud & DevOps provides the resilient runtime and automated deployment pipelines for applications and data workloads, with security and QA gates built into every release.',
  },
  'cybersecurity-risk-management': {
    layer: 'Cross-Cutting Security & Governance',
    role: 'Protects applications, cloud environments, data pipelines, and workforce identities.',
    connectsWith: ['cloud-devops-engineering', 'software-web-development', 'ai-intelligent-automation'],
    integrationSummary:
      'Cybersecurity provides zero-trust identity, hardening, and risk controls across applications, cloud infrastructure, data access, and AI workflows.',
  },
  'quality-engineering-qa-automation': {
    layer: 'Cross-Cutting Quality & Reliability',
    role: 'Validates functionality, API contracts, performance, and accessibility across releases.',
    connectsWith: ['software-web-development', 'cloud-devops-engineering', 'ai-intelligent-automation'],
    integrationSummary:
      'Quality Engineering validates functionality, performance, and reliability across custom software, APIs, and automated CI/CD deployment pipelines.',
  },
};

export const engagementScenarios = [
  {
    code: 'SCENARIO 01',
    title: 'Modern SaaS & Digital Product Launch',
    challenge:
      'A growing technology company needs to launch a multi-tenant web platform quickly without accumulating technical debt or release instability.',
    sequence:
      'IT Consulting defines the target architecture and sprint roadmap; Software & Web Development builds the core platform; Cloud & DevOps automates CI/CD and environments; Quality Engineering and Cybersecurity validate every release.',
    services: [
      'software-web-development',
      'cloud-devops-engineering',
      'quality-engineering-qa-automation',
      'cybersecurity-risk-management',
    ],
  },
  {
    code: 'SCENARIO 02',
    title: 'Intelligent Workflow & AI Enablement',
    challenge:
      'An enterprise operations team wants to automate manual document processing and internal support using AI without compromising data governance.',
    sequence:
      'IT Consulting frames high-ROI use cases; Data Engineering structures clean, permissioned knowledge sources; AI & Intelligent Automation builds governed copilots; Software & Web Development integrates them into daily tools.',
    services: [
      'ai-intelligent-automation',
      'data-engineering-business-intelligence',
      'software-web-development',
      'cybersecurity-risk-management',
    ],
  },
  {
    code: 'SCENARIO 03',
    title: 'Cloud Modernization & Operational Resilience',
    challenge:
      'A mid-market business is constrained by legacy infrastructure, manual deployments, and fragmented reporting across regional teams.',
    sequence:
      'IT Consulting sequences workload migration waves; Cloud & DevOps establishes Infrastructure as Code and observability; Cybersecurity hardens identity and access; Data Engineering unifies executive BI.',
    services: [
      'cloud-devops-engineering',
      'cybersecurity-risk-management',
      'data-engineering-business-intelligence',
      'quality-engineering-qa-automation',
    ],
  },
];

export const navLinks = [
  { id: 'services', label: 'Services', href: '/#services', hasDropdown: true },
  { id: 'industries', label: 'Industries', href: '/#industries' },
  { id: 'why-forza', label: 'Why FORZA', href: '/#why-forza' },
  { id: 'capabilities', label: 'Capabilities', href: '/#capabilities' },
  { id: 'approach', label: 'Approach', href: '/#approach' },
  { id: 'insights', label: 'Insights', href: '/#insights' },
];

export const faqs = [
  {
    question: 'How does FORZA structure engagements for international clients?',
    answer:
      'We collaborate across the United States, United Kingdom, Canada, and India using overlapping working windows, clear sprint rituals, and written architecture documentation so teams stay aligned regardless of time zone.',
  },
  {
    question: 'Do we need to engage all six practices at once?',
    answer:
      'No. You can start with a single focused practice—such as Quality Engineering, Cloud & DevOps, or Software & Web Development—or combine multiple capabilities under our overarching IT Consulting framework.',
  },
  {
    question: 'How does IT Consulting fit into engineering delivery?',
    answer:
      'Rather than acting as an isolated advisory layer, IT Consulting guides technical discovery, architecture boundaries, security baselines, and sequencing before and during implementation.',
  },
  {
    question: 'What happens after we submit a consultation request?',
    answer:
      'Our consulting and engineering leads review your brief and schedule a 30-minute discovery call to understand your systems, priorities, and recommended engagement model.',
  },
];
