/**
 * Centralized configuration for FORZA's Business & Professional Services division.
 * Note: Regulated statutory, tax representation, and audit services are coordinated
 * and delivered through appropriately qualified and authorized professionals where
 * required by applicable jurisdiction and law.
 */

export const businessServices = [
  {
    id: 'B1',
    icon: 'tax',
    slug: 'taxation-tax-advisory',
    name: 'Taxation & Tax Advisory',
    shortName: 'Taxation & Advisory',
    summary:
      'Structured tax planning, return preparation coordination, and cross-border advisory support coordinated with qualified tax professionals.',
    intro:
      'Growing businesses operating across domestic and international jurisdictions need clear tax visibility. FORZA coordinates tax advisory, compliance calendars, and filing preparation alongside appropriately authorized tax practitioners.',
    regulatoryNote:
      'Statutory tax filings, assessments, and formal tax representations are executed through qualified and authorized tax professionals in the relevant jurisdiction.',
    scope: [
      'Corporate and business tax compliance calendar planning',
      'Direct tax computation review and filing preparation support',
      'Cross-border tax structuring coordination (USA, UK, Canada, India)',
      'Withholding tax (TDS/TCS) tracking and documentation workflows',
    ],
    useCases: [
      'Startups and SMBs establishing clean annual tax filing processes',
      'Technology companies expanding operations across the US, UK, Canada, or India',
      'Businesses preparing financial documentation ahead of tax assessments',
    ],
    deliverables: [
      'Annual tax compliance schedule and filing checklist',
      'Structured computation workpapers and supporting schedules',
      'Jurisdiction-specific tax readiness brief',
    ],
    process: [
      {
        step: '01',
        title: 'Tax Profile Review',
        detail: 'Understand entity structure, revenue jurisdictions, and upcoming statutory deadlines.',
      },
      {
        step: '02',
        title: 'Documentation & Reconciliation',
        detail: 'Organize ledgers, invoices, and withholding records for accurate computation.',
      },
      {
        step: '03',
        title: 'Authorized Filing Coordination',
        detail: 'Coordinate final review and submission through qualified tax practitioners.',
      },
      {
        step: '04',
        title: 'Ongoing Advisory',
        detail: 'Maintain quarterly check-ins to align tax planning with business growth.',
      },
    ],
    faqs: [
      {
        question: 'Does FORZA handle tax filings directly or through licensed practitioners?',
        answer:
          'Where statutory licensing or formal representation is required by law, FORZA coordinates delivery through appropriately qualified and authorized tax professionals.',
      },
      {
        question: 'Can you support businesses with operations in multiple countries?',
        answer:
          'Yes. We help organize multi-jurisdiction documentation and coordinate with local tax specialists across the USA, UK, Canada, and India.',
      },
    ],
  },
  {
    id: 'B2',
    icon: 'ledger',
    slug: 'accounting-bookkeeping',
    name: 'Accounting & Bookkeeping',
    shortName: 'Accounting & Bookkeeping',
    summary:
      'Consistent day-to-day bookkeeping, ledger reconciliation, and management reporting to keep financial records accurate and decision-ready.',
    intro:
      'Reliable financial records are the backbone of operational control. We help startups, SMBs, and growing enterprises maintain structured books, clean reconciliations, and timely monthly closes.',
    regulatoryNote:
      'Statutory financial sign-offs, where mandated by law, are performed by authorized accounting or audit professionals.',
    scope: [
      'Chart of accounts setup and cloud accounting system configuration',
      'Accounts payable, accounts receivable, and bank reconciliations',
      'Monthly, quarterly, and year-end close preparation',
      'Management reporting packs (P&L, balance sheet, cash flow tracking)',
    ],
    useCases: [
      'Founders transitioning from spreadsheets to structured cloud accounting',
      'Growing SMBs needing reliable monthly financial visibility and cash-flow tracking',
      'Companies preparing clean trial balances for year-end review or fundraising',
    ],
    deliverables: [
      'Reconciled general ledger and bank/card statements',
      'Monthly management financial reporting package',
      'Standardized expense and invoicing workflows',
    ],
    process: [
      {
        step: '01',
        title: 'Ledger Assessment',
        detail: 'Review existing accounting tools, chart of accounts, and backlog items.',
      },
      {
        step: '02',
        title: 'Workflow Setup',
        detail: 'Establish standardized categorization, invoice tracking, and reconciliation rules.',
      },
      {
        step: '03',
        title: 'Recurring Bookkeeping',
        detail: 'Execute weekly/monthly transaction recording and account reconciliations.',
      },
      {
        step: '04',
        title: 'Close & Reporting',
        detail: 'Deliver monthly financial summaries and clean year-end schedules.',
      },
    ],
    faqs: [
      {
        question: 'Which accounting platforms do you work with?',
        answer:
          'We support modern cloud accounting workflows including QuickBooks, Xero, Zoho Books, and Tally-based environments.',
      },
      {
        question: 'Can you help clean up historical bookkeeping backlogs?',
        answer:
          'Yes. We begin with a structured catch-up and reconciliation phase before transitioning into a regular monthly close cadence.',
      },
    ],
  },
  {
    id: 'B3',
    icon: 'incorporation',
    slug: 'business-registration-incorporation',
    name: 'Business Registration & Incorporation',
    shortName: 'Business Registration',
    summary:
      'End-to-end coordination for company formation, entity structuring, and foundational business registrations.',
    intro:
      'Launching a new venture or expanding into a new market requires choosing the right legal structure and completing foundational registrations accurately. We guide founders through preparation and coordinate filings with authorized professionals.',
    regulatoryNote:
      'Formal corporate filings and legal attestations are completed through authorized company secretaries, legal counsel, or registered agents in the applicable jurisdiction.',
    scope: [
      'Entity structure comparison (LLC, C-Corp, Private Limited, LLP, Ltd)',
      'Incorporation document preparation and name availability coordination',
      'Foundational tax, employer, and commercial registration support',
      'Post-incorporation setup checklist (banking readiness, statutory registers)',
    ],
    useCases: [
      'Founders incorporating their first startup or technology company',
      'International businesses establishing a subsidiary or branch presence',
      'Sole proprietors transitioning into a limited liability corporate structure',
    ],
    deliverables: [
      'Entity structuring options brief',
      'Coordinated incorporation filing package',
      'Post-incorporation compliance and registration roadmap',
    ],
    process: [
      {
        step: '01',
        title: 'Structure & Jurisdiction Fit',
        detail: 'Clarify ownership, funding plans, and target operating markets.',
      },
      {
        step: '02',
        title: 'Documentation Preparation',
        detail: 'Collect KYC, director/member details, and constitutional drafts.',
      },
      {
        step: '03',
        title: 'Filing & Registration',
        detail: 'Coordinate submissions with authorized filing agents and registries.',
      },
      {
        step: '04',
        title: 'Operational Handover',
        detail: 'Provide registration certificates and a first-year compliance calendar.',
      },
    ],
    faqs: [
      {
        question: 'Can you advise on which entity type fits our goals?',
        answer:
          'We outline operational and structural trade-offs and coordinate with qualified legal and tax professionals for formal jurisdiction-specific advice.',
      },
      {
        question: 'Do you assist after the company is registered?',
        answer:
          'Yes—we provide a post-incorporation checklist and can transition seamlessly into ongoing accounting, compliance, and IT setup.',
      },
    ],
  },
  {
    id: 'B4',
    icon: 'compliance',
    slug: 'gst-regulatory-compliance',
    name: 'GST & Regulatory Compliance',
    shortName: 'GST & Compliance',
    summary:
      'Structured indirect tax (GST/VAT/sales tax) registration coordination, return preparation, and reconciliation workflows.',
    intro:
      'Indirect tax rules evolve frequently and require accurate invoice matching and timely filings. FORZA helps businesses organize GST and regulatory data, reconcile input credits, and coordinate compliant submissions.',
    regulatoryNote:
      'Statutory GST filings, audits, and departmental representations are handled through qualified and authorized practitioners where required.',
    scope: [
      'GST / indirect tax registration and amendment coordination',
      'Monthly/quarterly return data preparation and invoice reconciliation',
      'Input tax credit (ITC) matching and discrepancy tracking',
      'E-invoicing and billing workflow alignment with accounting systems',
    ],
    useCases: [
      'Growing B2B and e-commerce businesses crossing registration thresholds',
      'Organizations experiencing recurring input tax credit mismatches',
      'Finance teams wanting automated billing-to-GST reconciliation workflows',
    ],
    deliverables: [
      'Reconciled sales and purchase tax registers',
      'Input tax credit discrepancy report',
      'Monthly/quarterly compliance calendar and filing pack',
    ],
    process: [
      {
        step: '01',
        title: 'Applicability & Data Review',
        detail: 'Review registration status, invoicing formats, and state/regional nexus.',
      },
      {
        step: '02',
        title: 'Reconciliation & Matching',
        detail: 'Cross-check purchase registers against supplier filings and credit records.',
      },
      {
        step: '03',
        title: 'Filing Coordination',
        detail: 'Prepare return summaries for review and submission via authorized practitioners.',
      },
      {
        step: '04',
        title: 'Audit Trail Maintenance',
        detail: 'Archive reconciled schedules and acknowledgments for future reference.',
      },
    ],
    faqs: [
      {
        question: 'Can FORZA integrate our billing software with GST compliance workflows?',
        answer:
          'Yes. Because FORZA spans both IT engineering and business compliance, we can help streamline invoice exports, ERP mappings, and reconciliation reports.',
      },
      {
        question: 'Do you handle multi-state or cross-border indirect tax workflows?',
        answer:
          'We support structured indirect tax tracking across jurisdictions and coordinate with local authorized specialists for formal filings.',
      },
    ],
  },
  {
    id: 'B5',
    icon: 'assurance',
    slug: 'audit-assurance-services',
    name: 'Audit & Assurance Services',
    shortName: 'Audit & Assurance',
    summary:
      'Audit readiness, internal control reviews, and coordination with independent licensed auditors for statutory and assurance engagements.',
    intro:
      'Smooth audits depend on well-documented processes, reconciled schedules, and strong internal controls. FORZA helps organizations prepare audit-ready documentation and coordinates statutory or specialized assurance engagements through independent authorized audit professionals.',
    regulatoryNote:
      'Statutory financial audits and formal assurance opinions are performed exclusively by independent, licensed, and authorized audit professionals in accordance with applicable law.',
    scope: [
      'Pre-audit readiness assessments and working-paper organization',
      'Internal financial controls (IFC) and process documentation reviews',
      'Ledger, fixed-asset, and supporting schedule preparation',
      'Coordination and liaison support during independent statutory audits',
    ],
    useCases: [
      'Businesses preparing for their first annual statutory audit',
      'Organizations strengthening internal controls before investor due diligence',
      'Finance teams seeking faster audit turnaround with organized schedules',
    ],
    deliverables: [
      'Audit readiness gap checklist',
      'Indexed supporting schedules and control documentation',
      'Action plan for remediating control or documentation gaps',
    ],
    process: [
      {
        step: '01',
        title: 'Readiness Scoping',
        detail: 'Identify applicable audit requirements, timelines, and stakeholder expectations.',
      },
      {
        step: '02',
        title: 'Control & Schedule Review',
        detail: 'Evaluate supporting documentation, approvals, and account reconciliations.',
      },
      {
        step: '03',
        title: 'Independent Auditor Liaison',
        detail: 'Coordinate documentation requests with qualified, independent audit professionals.',
      },
      {
        step: '04',
        title: 'Post-Audit Improvements',
        detail: 'Implement recommended process and control enhancements.',
      },
    ],
    faqs: [
      {
        question: 'Does FORZA sign statutory audit reports?',
        answer:
          'No. Statutory audit opinions are issued solely by independent, licensed, and authorized audit practitioners. FORZA provides audit readiness, internal control support, and coordination.',
      },
      {
        question: 'How early should we begin audit readiness?',
        answer:
          'Starting 6–8 weeks before year-end close allows time to resolve reconciliation items and organize supporting evidence cleanly.',
      },
    ],
  },
  {
    id: 'B6',
    icon: 'corporate',
    slug: 'corporate-business-compliance',
    name: 'Corporate & Business Compliance',
    shortName: 'Corporate Compliance',
    summary:
      'Ongoing corporate governance calendars, statutory record-keeping support, and annual regulatory filing coordination.',
    intro:
      'Maintaining good corporate standing requires tracking annual returns, board resolutions, statutory registers, and regulatory renewals. FORZA helps businesses stay ahead of deadlines alongside authorized corporate governance professionals.',
    regulatoryNote:
      'Statutory corporate secretarial certifications and legal filings are executed by appropriately qualified and authorized professionals in the relevant jurisdiction.',
    scope: [
      'Annual corporate compliance calendar and deadline tracking',
      'Coordination of annual returns, director updates, and statutory filings',
      'Maintenance support for corporate registers and governance records',
      'Commercial license and regulatory renewal tracking',
    ],
    useCases: [
      'Startups and SMBs needing a reliable system to avoid late-filing penalties',
      'Multi-entity organizations standardizing governance records across regions',
      'Growing companies preparing corporate records for partner or investor reviews',
    ],
    deliverables: [
      'Centralized annual corporate compliance tracker',
      'Organized corporate governance and filing repository',
      'Quarterly compliance status summary',
    ],
    process: [
      {
        step: '01',
        title: 'Entity & Record Audit',
        detail: 'Review current corporate status, past filings, and upcoming statutory due dates.',
      },
      {
        step: '02',
        title: 'Calendar & Repository Setup',
        detail: 'Establish a structured compliance schedule and document checklist.',
      },
      {
        step: '03',
        title: 'Authorized Filing Coordination',
        detail: 'Coordinate annual filings and resolutions with qualified corporate professionals.',
      },
      {
        step: '04',
        title: 'Ongoing Governance Support',
        detail: 'Track regulatory changes and upcoming renewals proactively.',
      },
    ],
    faqs: [
      {
        question: 'Can we bundle Corporate Compliance with Accounting & Tax Advisory?',
        answer:
          'Yes. Many clients combine Accounting, Tax Advisory, and Corporate Compliance into a unified business operations cadence.',
      },
      {
        question: 'What happens if our company has missed past annual filings?',
        answer:
          'We help inventory pending requirements and coordinate remediation steps with authorized corporate professionals.',
      },
    ],
  },
];

export function findBusinessService(slug) {
  return businessServices.find((service) => service.slug === slug) || null;
}
