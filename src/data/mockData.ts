import { ServiceItem, TeamMember, IndustryCard, BlogPost, CaseStudy, JobOpening } from "../types";

export const servicesData: ServiceItem[] = [
  // Audit Services
  {
    id: "statutory-audit",
    title: "Statutory Audit",
    category: "Audit",
    description: "Independent audit of financial statements to ensure rigorous compliance with international standards, government mandates, and statutory requirements.",
    detailedDescription: "Our Statutory Audit services provide an independent examination of financial statements, delivering high reliability to shareholders, financial institutions, and regulators. We leverage state-of-the-art analytical tools to detect irregularities, assess statement health, and ensure seamless adherence to GAAP and IFRS.",
    keyBenefits: [
      "Rigorous compliance with local corporate legislation and legal mandates.",
      "Unbiased, objective examination that reinforces stakeholder and vendor confidence.",
      "Identification of latent accounting errors or system inefficiencies."
    ],
    subServices: ["IFRS Compliance Audits", "Local GAAP Statutory Audits", "Annual Corporate Audits", "Joint Venture Financial Verification"]
  },
  {
    id: "internal-audit",
    title: "Internal Audit & Risk Optimization",
    category: "Audit",
    description: "Systematic operational, logistical, and financial process audits designed to fortify administrative controls and business practices.",
    detailedDescription: "We act as an integrated or co-sourced internal audit resource, testing the strength of your internal frameworks. Our team provides key insights that go beyond standard numbers to evaluate risk exposure, policy compliance, and resource allocation efficiency.",
    keyBenefits: [
      "Proactive discovery of administrative gaps and operational leaks.",
      "Optimized standard operating procedures to maximize team output.",
      "Objective risk registers designed to empower board governance."
    ],
    subServices: ["Process Efficiency Reviews", "Internal Control Auditing", "Co-sourced / Out-sourced Internal Audit Teams", "Operational Risk Mapping"]
  },
  {
    id: "external-audit",
    title: "External Financial Audit",
    category: "Audit",
    description: "Objective external verification of corporate performance and financial reporting, building deep credit market and stakeholder trust.",
    detailedDescription: "Independent verification of your company's accounts with custom stakeholder-level reporting. We help you prepare for credit evaluations, funding rounds, partnerships, and board requirements using highly secure review models.",
    keyBenefits: [
      "Secures external credibility for funding rounds and venture investments.",
      "Identifies structural balance-sheet adjustments for maximum tax effectiveness.",
      "Unlocks institutional lines of credit through certified audits."
    ],
    subServices: ["Consolidated Financial Audits", "Special-Purpose Auditing", "Shareholder Assurance Reviews", "Interim Financial Reporting Checks"]
  },
  
  // Risk & Compliance
  {
    id: "risk-assessment",
    title: "Enterprise Risk Assessment",
    category: "Risk & Compliance",
    description: "Deep diagnostic scanning designed to uncover macro and micro risks across operational, supply-chain, regulatory, and digital assets.",
    detailedDescription: "We identify, evaluate, and prioritize operational and environmental risks. Using rigorous heatmaps and scenario modeling, we build business continuity blueprints that preserve corporate capital and project operations during market downturns.",
    keyBenefits: [
      "Establishes a corporate risk-resilience index with clear action lists.",
      "Mitigates the danger of supply-chain, vendor, or environmental disruption.",
      "Assures executive leadership has clear visibility over institutional risk."
    ],
    subServices: ["Business Impact Valuations", "Supply Chain Risk Modeling", "Macro-economic Stress Testing", "Vulnerability Audits"]
  },
  {
    id: "regulatory-compliance",
    title: "Regulatory Compliance & Advisory",
    category: "Risk & Compliance",
    description: "Expert alignment with constantly shifting industry safety standards, AML laws, KYC frameworks, GDPR directives, and fiscal policies.",
    detailedDescription: "Stay compliant across all operating jurisdictions. We perform comprehensive audits of your processing standards to isolate and remediate non-compliance vectors, ensuring you avoid heavy fines, litigation, or regulatory shutdowns.",
    keyBenefits: [
      "Mitigates severe statutory fine exposures and compliance lawsuits.",
      "Standardizes multi-jurisdictional data-privacy and governance practices.",
      "Maintains flawless institutional licensure and operational certificates."
    ],
    subServices: ["GDPR & CCPA Audits", "AML/KYC System Reviews", "ESG Regulatory Alignment", "Board Compliance Reports"]
  },

  // Tax Advisory
  {
    id: "tax-planning",
    title: "Strategic Corporate Tax Planning",
    category: "Tax Advisory",
    description: "Sophisticated tax planning and structuring designed to rightfully minimize liabilities while maintaining full regulatory compliance.",
    detailedDescription: "We analyze corporate structures, investments, and cross-border transactions to identify legitimate avenues for tax optimization. Our tax architects align your investment strategy with local and global tax incentive plans.",
    keyBenefits: [
      "Significantly reduces structural corporate and high-net-worth tax liabilities.",
      "Maximizes access to government tax credits, R&D allowances, and grants.",
      "Provides strategic structure for mergers, acquisitions, and restructuring."
    ],
    subServices: ["Cross-border Corporate Structuring", "Research & Development Tax Credit Optimizations", "M&A Tax Due Diligence", "Transfer Pricing Advisory"]
  },
  {
    id: "tax-compliance",
    title: "Tax compliance & Auditing Preparation",
    category: "Tax Advisory",
    description: "Flawless filing, return preparation, and defense coordination against federal, state, and international tax regulatory agency reviews.",
    detailedDescription: "We manage the complexities of modern corporate tax filings. From sales tax to complex corporate VAT and tax returns, our structured preparation pipelines guarantee pinpoint calculation accuracy.",
    keyBenefits: [
      "Ensures zero audit-triggers in tax reports and corporate filings.",
      "Smooth corporate representation with tax agencies.",
      "Dramatically reduces paperwork overhead through digitized ledger systems."
    ],
    subServices: ["VAT / Sales Tax Filing Systems", "Corporate Tax Return Computations", "Tax Audit Representation & Negotiations", "Withholding Tax Clearances"]
  },

  // Business Advisory
  {
    id: "corporate-strategy",
    title: "Corporate Strategy & Performance Optimization",
    category: "Business Advisory",
    description: "Data-driven consulting focused on operational expansion, post-merger integration, system optimizations, and enterprise valuation.",
    detailedDescription: "We collaborate with executive leadership to redefine expansion plans, streamline back-office operations, integrate corporate entities smoothly, and design performance dashboards that track critical growth milestones.",
    keyBenefits: [
      "Drives sustainable operational profit improvement through cost rationalization.",
      "Ensures transparent dashboard visibility over key corporate metrics.",
      "Guarantees friction-free corporate integration post-M&A."
    ],
    subServices: ["Post-Merger Integration (PMI)", "Cost Rationalization Programs", "Performance Management Systems Key Metrics", "Digital Enterprise Architecture"]
  },

  // Forensic Services
  {
    id: "fraud-investigation",
    title: "Forensic Audit & Asset Recovery Support",
    category: "Forensic",
    description: "Discreet and deep investigative examination of records to uncover internal white-collar fraud, embezzlement, or asset diversion.",
    detailedDescription: "Our forensic accountants deploy specialized digital tooling to trace diverted capital, reconstruct records, and provide ironclad documentation for litigation support or insurance recoupment, upholding strict confidentiality.",
    keyBenefits: [
      "Traces diverted assets or stolen inventory to point of compromise.",
      "Provides highly secure, objective documentation standard for trial court cases.",
      "Re-establishes internal control mechanisms to prevent future fraud incidents."
    ],
    subServices: ["Asset Tracing Services", "Discreet Fraud Diagnostic Exams", "Whistleblower Event Verification", "Corporate Embezzlement Audits"]
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: "t1",
    name: "Marcus Vance, CPA",
    role: "Managing Partner & Corporate Governance Lead",
    bio: "Marcus has over 22 years of experience providing corporate audit, statutory assurance, and governance advice to Fortune 500 corporations and multinational industrial groups. Formerly a regional director at a Big Four audit firm.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    certifications: ["Certified Public Accountant (CPA)", "Certificate in Corporate Governance (Insead)", "Fellow Chartered Accountant (FCA)"]
  },
  {
    id: "t2",
    name: "Sarah Jenkins, CIA, CRMA",
    role: "Head of Risk, Compliance & Internal Control Review",
    bio: "Sarah is a global authority on internal audit frameworks, GDPR protocol integrations, and anti-money laundering compliance. She consults governments, commercial banking operations, and tech-sector scaleups.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    certifications: ["Certified Internal Auditor (CIA)", "Certification in Risk Management Assurance (CRMA)", "GDPR Practitioner Certified"]
  },
  {
    id: "t3",
    name: "Elena Rostova, CFE",
    role: "Director of Forensic Services & Litigation Support",
    bio: "Elena specializes in complex corporate asset reconstruction, whistle-blower incident triaging, and litigation reporting. Her investigative work has successfully recovered millions in diverted assets for global corporations and NGOs.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    certifications: ["Certified Fraud Examiner (CFE)", "Forensic Accounting Certificate", "Member of Association of Certified Fraud Examiners"]
  },
  {
    id: "t4",
    name: "Michael Wong, CFA",
    role: "Head of Financial & Transaction Advisory",
    bio: "Michael leads merger and acquisition evaluations, corporate tax structures, and business valuation strategies. He helps startups configure their capitalization tables and advises board executives on strategic capital placements.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    certifications: ["Chartered Financial Analyst (CFA)", "Chartered Accountant (CA)", "M&A Deal Expert (Harvard Executive Program)"]
  }
];

export const industriesData: IndustryCard[] = [
  {
    id: "financial-services",
    name: "Financial Services",
    icon: "Briefcase",
    shortDesc: "Banking, Asset Management, Venture Capital, and Insurance.",
    complianceBrief: "Heavily bound by strict Basel structures, AML/KYC requirements, SOC reports, and central bank audits.",
    challenges: [
      "Navigating shifting federal capital-adequacy directives.",
      "Combating digital payment fraud & safeguarding customer account ledgers.",
      "Standardizing automated KYC/AML data pipelines without slowing customer growth."
    ]
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Logistics",
    icon: "Settings",
    shortDesc: "Global manufacturing chains, export/import, heavy machinery, automotive.",
    complianceBrief: "Subject to environmental carbon audits, customs verification, transfer-pricing taxation, and localized resource regulations.",
    challenges: [
      "Evaluating supply-chain partner stability and logistics contingencies.",
      "Optimizing complex cross-border VAT and tariffs during shipping.",
      "Quantifying raw materials inventory variance across warehouse hubs."
    ]
  },
  {
    id: "healthcare",
    name: "Healthcare & Life Sciences",
    icon: "Activity",
    shortDesc: "Hospital operators, pharma makers, digital medical tech, clinical groups.",
    complianceBrief: "Requires strict adherence to HIPAA, local health agency certifications, data privacy regulations, and trial verification protocols.",
    challenges: [
      "Protecting patients' records against system breaches and maintaining file encryption.",
      "Auditing medical trials and inventory chains.",
      "Aligning with government medicare/medicaid public billing and claim schemas."
    ]
  },
  {
    id: "technology",
    name: "Technology, SaaS & Startups",
    icon: "Cpu",
    shortDesc: "Global software services, hardware tech, fintech platforms, AI developers.",
    complianceBrief: "Adapting to intellectual property filings, SOC 2 Type II certifications, multi-state digital sales taxation, and GDPR requirements.",
    challenges: [
      "Managing complex international sales-tax compliance for digital subscriptions.",
      "Securing client trust with independent technical, system-level security assurance.",
      "Valuing and legalizing intellectual property portfolios across legal jurisdictions."
    ]
  },
  {
    id: "real-estate",
    name: "Real Estate & Construction",
    icon: "Home",
    shortDesc: "Commercial developers, asset management funds, real estate trusts.",
    complianceBrief: "Highly exposed to complex tax deductions, asset depreciation laws, complex leasing rules, and local development permits.",
    challenges: [
      "Accurately computing cost depreciation and real estate valuation under IFRS.",
      "Ensuring contractor financial transparency in major development projects.",
      "Navigating tax audits related to large transactions and capital gains."
    ]
  },
  {
    id: "non-profit",
    name: "Non-Profit Organizations & NGOs",
    icon: "Heart",
    shortDesc: "International development trusts, charity foundations, global advocacy groups.",
    complianceBrief: "Strict enforcement of public donor transparency requirements, double-entry ledger audits, and statutory tax-exempt certifications.",
    challenges: [
      "Maintaining non-profit status through perfect compliance with public guidelines.",
      "Auditing project outcomes to assure corporate stakeholders of program integrity.",
      "Controlling project disbursements across several geographic project sites safely."
    ]
  }
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: "cs-1",
    title: "Fortifying Internal Controls & GDPR Integrity for a FinTech Scaleup",
    clientType: "FinTech Platform",
    industry: "Financial Services",
    serviceCategory: "Risk & Compliance",
    challenge: "A rapidly-growing digital payments platform was expanding across 4 European countries but lacked integrated compliance frameworks. This led to a key regulator threatening to halt transaction processing operations.",
    approach: "Apex Advisory mapped the firm's data flows, performed a Gap analysis versus GDPR/AML requirements, redesigned the board's internal audit procedures, and deployed automated transaction-flagging scripts.",
    solution: "We established a centralized Risk Register, trained compliance officers, and conducted testing on internal server controls over client transaction ledgers.",
    result: "Successfully secured operational clearance in all target jurisdictions, avoided a potential €4.2 Million regulatory penalty, and enhanced digital audit track systems for transaction safety.",
    metrics: [
      { label: "Compliance Index", value: "100%" },
      { label: "Regulatory Penalty Avoided", value: "€4.2M" },
      { label: "Audit Readiness Time", value: "-45%" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "cs-2",
    title: "Restructuring Cross-Border Taxation and Saving Millions in M&A",
    clientType: "Heavy Equipment Manufacturer",
    industry: "Manufacturing",
    serviceCategory: "Tax Advisory",
    challenge: "A mid-market automotive parts fabricator was being acquired by an industrial trust. The transaction structure risked creating large double-taxation exposures across multiple jurisdictions.",
    approach: "Apex Advisory worked alongside transaction counsel to evaluate transfer-pricing documents and designed a tax-compliant restructuring plan.",
    solution: "We utilized legitimate cross-border double-taxation treaties, optimized intellectual property licensing, and secured advanced tax rulings.",
    result: "Allowed the transaction to close smoothly while legitimately bypassing substantial unnecessary corporate withholding taxes, optimizing balance-sheet strength.",
    metrics: [
      { label: "Direct Tax Saved", value: "$3.1M" },
      { label: "Valuation Improvement", value: "+14%" },
      { label: "Transition Time", value: "4 Weeks" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "cs-3",
    title: "Forensic Investigation Uncovers $1.8M Vendor Procurement Fraud",
    clientType: "Healthcare Provider Group",
    industry: "Healthcare",
    serviceCategory: "Forensic Services",
    challenge: "A hospital group noticed unexplained procurement cost increases over three consecutive quarters in its medical equipment supply division.",
    approach: "Elena Rostova's forensic audit response team executed comprehensive data analytics on all vendor files, communications, and wire transfers using advanced data forensics.",
    solution: "We isolated a fraudulent collusion loop involving two senior procurement managers and fabricated supplier profiles charging premium rates.",
    result: "Delivered court-admissible forensic findings to authorities. The corrupt personnel were prosecuted, and the insurance claim secured full asset recovery.",
    metrics: [
      { label: "Stolen Funds Identified", value: "$1.8M" },
      { label: "Involved Perpetrators", value: "3 Pros." },
      { label: "Risk Mitigation Index", value: "High" }
    ],
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400"
  }
];

export const blogPostsData: BlogPost[] = [
  {
    id: "blog-1",
    title: "Understanding the New statutory Corporate Governance Code Adjustments",
    excerpt: "New regulatory updates require substantial adjustments in board structures and risk registers. Discover what this means for your organization before next filings.",
    content: `The global regulatory landscape is experiencing its most significant transformation in a generation. With newly introduced Statutory Corporate Governance directives, regulatory boards are expanding their mandate beyond simple financial checking.

Under the new directives, companies must perform regular independent audits of their operational workflows and ESG reporting lines. Non-compliance could result in executive liability and severe administrative penalties.

To navigate this change, we recommend:
1. Conducting a comprehensive internal control gap evaluation.
2. Standardizing data processing lines for all reporting departments.
3. Engaging experienced risk assurance partners to deliver independent statutory audit files.

Taking a proactive approach helps protect company leadership from compliance failures and positions the company as a trustworthy actor to global investors and potential buyers.`,
    category: "Corporate Governance",
    author: {
      name: "Marcus Vance, CPA",
      role: "Managing Partner",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100"
    },
    date: "June 2, 2026",
    readTime: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600",
    tags: ["Governance", "Compliance", "Statutory Audit"]
  },
  {
    id: "blog-2",
    title: "Best Practices to Streamline Internal Control Assessments Efficiently",
    excerpt: "Preparing for external audits doesn't have to disrupt your business operations. Our checklist helps your teams build reliable verification models.",
    content: `Many growing corporations view internal control assessments as an expensive bottleneck. However, having weak operational controls usually leads to inventory leakages, IT vulnerabilities, and eventual external auditing delays.

An effective internal control model should operate continuously. By introducing process automation into your general ledger registers, your team can review operational compliance in real-time.

Key actions to implement immediately:
- Establish unambiguous segregation of financial and administrative duties.
- Keep digital footprints of all purchase approvals and invoice adjustments.
- Regularly run internal stress tests to evaluate cybersecurity vulnerabilities.

Partnering with professional audit specialists ensures your internal controls are verified against international best practices, giving investors peace of mind.`,
    category: "Risk Management",
    author: {
      name: "Sarah Jenkins, CIA",
      role: "Head of Risk Advisory",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
    },
    date: "May 28, 2026",
    readTime: "5 min read",
    imageUrl: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=600",
    tags: ["Internal Controls", "Risk Management", "Operations"]
  },
  {
    id: "blog-3",
    title: "Avoiding Audit Traps In Mid-Market Corporate Tax filings",
    excerpt: "Tax authorities are increasing audit frequency for fast-growing companies. Learn the top flags and how to prepare documentation.",
    content: `Mid-market corporate enterprises are face growing pressure from tax authorities. As tax codes adjust to cover international SaaS frameworks, standard accounting software often fails to calculate exact tax liabilities.

Common audit triggers include:
- Unsubstantiated structural transfer pricing between associated branches.
- Over-estimating research and technology expansion tax credits.
- Weak digital documentation for claiming foreign withholding tax deductions.

To avoid costly litigation, companies should maintain comprehensive digital accounting records that explain every transaction clearly, ensuring audits are clean, efficient, and cost-effective.`,
    category: "Tax Updates",
    author: {
      name: "Michael Wong, CFA",
      role: "Financial Advisory",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100"
    },
    date: "May 15, 2026",
    readTime: "9 min read",
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
    tags: ["Tax Planning", "Compliance", "Corporate Strategy"]
  }
];

export const jobOpeningsData: JobOpening[] = [
  {
    id: "job-1",
    title: "Senior Statutory Audit Associate",
    department: "Audit & Assurance",
    location: "London, UK (Hybrid)",
    type: "Full-time",
    experienceLevel: "Senior (4-7 Years Experience)",
    description: "Join our core Assurance team and lead statutory and external financial audits for middle-market clients, multinational manufacturers, and growing startups.",
    responsibilities: [
      "Lead field audit teams, coordinating audit plans with corporate financial directors directly.",
      "Review client financial records, reporting methodologies, and control frameworks for IFRS statutory compliance.",
      "Draft comprehensive statutory audit opinions and management letter recommendations for board reviews.",
      "Mentor and guide junior audit associates through specialized corporate auditing techniques."
    ],
    requirements: [
      "Certified Public Accountant (CPA), ACA, ACCA or equivalent chartered certification.",
      "Minimum 4 years of external audit experience at a reputable accounting or auditing firm.",
      "Outstanding knowledge of IFRS and UK GAAP auditing frameworks.",
      "Strong analytical mind with solid skill using advanced accounting analytical tools."
    ],
    benefits: [
      "Highly competitive salary with performance-based quarterly bonuses.",
      "Comprehensive medical, dental, and health savings insurance plans.",
      "Clear, structured partnership-track progression path.",
      "Fully covered continuing professional education and license membership fees."
    ]
  },
  {
    id: "job-2",
    title: "Enterprise Risk Consultant",
    department: "Consulting & Risk",
    location: "London, UK / Remote",
    type: "Full-time",
    experienceLevel: "Mid-Level (3-5 Years Experience)",
    description: "Empower our corporate clients by testing operational resilience, reviewing regulatory AML setups, and building enterprise risk frameworks.",
    responsibilities: [
      "Perform intensive operational risk diagnostics across diversified client entities.",
      "Design custom GDPR, compliance safety guidelines, and corporate risk mitigation schedules.",
      "Build risk registers and draft detailed executive advisory slide packages for board of directors.",
      "Audit IT disaster recovery systems and back-office policy compliance."
    ],
    requirements: [
      "Bachelor's degree in Business Administration, Finance, or Management Information Systems.",
      "Certified Internal Auditor (CIA) or Certified Information Systems Auditor (CISA) credentials highly preferred.",
      "3+ years experience in risk consulting, internal audit, or legal corporate alignment.",
      "Ability to translate complex regulations into practical, step-by-step procedures."
    ],
    benefits: [
      "Flexible hybrid and fully remote work models supported.",
      "Professional certification sponsorship and study-leave allowance.",
      "Annual company-funded professional development retreat.",
      "Generous pension contribution and matching options."
    ]
  }
];
