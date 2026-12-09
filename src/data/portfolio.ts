/**
 * Single source of truth for every piece of content on the portfolio.
 *
 * Edit this file to update the site — no component changes are required.
 * The resume PDF generator (scripts/generate-resume.ts) reads from here too,
 * so keep this file free of React / browser imports.
 *
 * Items marked with "VERIFY" are reasonable inferences drawn from the
 * career summary. Please confirm them with Naveen before sharing widely.
 */

export type IconName =
  | "AppWindow"
  | "ArrowLeft"
  | "ArrowUp"
  | "ArrowUpRight"
  | "BadgeCheck"
  | "Blocks"
  | "BookOpen"
  | "Briefcase"
  | "Bug"
  | "Building2"
  | "Calendar"
  | "Check"
  | "CheckCircle2"
  | "ChevronRight"
  | "ClipboardCheck"
  | "ClipboardList"
  | "Compass"
  | "Copy"
  | "Database"
  | "Download"
  | "ExternalLink"
  | "Eye"
  | "FileSearch"
  | "FileSpreadsheet"
  | "FileText"
  | "Flag"
  | "Gauge"
  | "GraduationCap"
  | "Handshake"
  | "HardDrive"
  | "Laptop"
  | "Layers"
  | "Lightbulb"
  | "ListChecks"
  | "Mail"
  | "MapPin"
  | "Menu"
  | "MessagesSquare"
  | "Milestone"
  | "Monitor"
  | "MousePointerClick"
  | "PackageCheck"
  | "Phone"
  | "Presentation"
  | "Printer"
  | "Quote"
  | "RefreshCw"
  | "Rocket"
  | "Scale"
  | "ScanSearch"
  | "School"
  | "Search"
  | "Send"
  | "Server"
  | "ShieldCheck"
  | "Sparkles"
  | "SquareCode"
  | "Target"
  | "TrendingUp"
  | "Users"
  | "Workflow"
  | "Wrench"
  | "X";

export const siteConfig = {
  /** Public URL of the deployed site. Override with NEXT_PUBLIC_SITE_URL. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://naveen-kondayagunta-animated-portfolio.vercel.app",
  title: "Naveen Kondayagunta | Tech Lead – Quality Assurance",
  description:
    "Portfolio of Naveen Kondayagunta — Tech Lead in Quality Assurance with 10+ years of experience in manual, functional, regression and production validation across insurance and customer communication platforms.",
};

export const profile = {
  name: "Naveen Kondayagunta",
  firstName: "Naveen",
  lastName: "Kondayagunta",
  initials: "NK",
  title: "Tech Lead – Quality Assurance",
  roleLine: "Tech Lead – Quality Assurance | Senior QA Analyst",
  location: "Hyderabad, India",
  yearsOfExperience: 10,
  phone: "+91-9985147024",
  phoneHref: "tel:+919985147024",
  email: "naveen.20987@gmail.com",
  emailHref: "mailto:naveen.20987@gmail.com",
  /** Add the full LinkedIn profile URL here (e.g. "https://www.linkedin.com/in/..."). */
  linkedin: null as string | null,
  resumeUrl: "/Naveen-Kondayagunta-Resume.pdf",
  heroSummary:
    "Quality Assurance Tech Lead with 10+ years of experience protecting enterprise insurance and customer communication platforms — from requirement analysis and business rule validation through production sign-off.",
  specialties: [
    "Manual Testing",
    "Insurance Domain Validation",
    "Production Validation",
    "QA Leadership",
  ],
  summary:
    "Quality Assurance professional and Tech Lead with more than 10 years of experience in manual, functional, integration, system, regression and end-to-end testing, requirement analysis, test scenario and test case design, test data preparation, defect reporting, root cause analysis, business rule validation, content and visual validation, production validation, client coordination and release verification.",
  domains: ["Insurance", "Financial Services", "Customer Communications"],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export interface Metric {
  id: string;
  /** Numeric value to count up to. Omit for a text metric. */
  value?: number;
  suffix?: string;
  text?: string;
  label: string;
  description: string;
  icon: IconName;
  chips?: string[];
}

export const metrics: Metric[] = [
  {
    id: "years",
    value: 10,
    suffix: "+",
    label: "Years Experience",
    description: "Manual, functional, regression and production quality assurance.",
    icon: "Briefcase",
  },
  {
    id: "programs",
    value: 5,
    label: "Enterprise Programs",
    description: "Insurance, Medicare and configurable product programs delivered.",
    icon: "Layers",
  },
  {
    id: "defects",
    value: 1000,
    suffix: "+",
    label: "Defects Investigated",
    description: "Reported, triaged and driven to closure with root cause analysis.",
    icon: "Bug",
  },
  {
    id: "platforms",
    text: "Multiple",
    label: "Insurance Platforms",
    description: "Carrier, life insurance and Medicare communication systems.",
    icon: "ShieldCheck",
    chips: ["PMI", "Aetna", "AAA Life", "Hanover", "YGS"],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface Domain {
  name: string;
  description: string;
  icon: IconName;
}

export const about = {
  eyebrow: "About Me",
  title: "Quality leadership for",
  highlight: "mission-critical communications",
  paragraphs: [
    "I am a Quality Assurance professional and Tech Lead with more than 10 years of experience across manual, functional, integration, system, regression and end-to-end testing. My work sits where business rules, customer communications and release confidence meet.",
    "Over the years I have validated complex insurance and financial services programs — generated policy booklets, benefit and state-specific content, configurable product artwork and claims workflows — making sure that what reaches the customer is accurate, compliant and production-ready.",
    "As a Tech Lead I work closely with clients and cross-functional teams to analyse requirements, design test scenarios and data, manage the defect lifecycle, run group reviews and own release sign-off across staging and production.",
  ],
  domains: [
    {
      name: "Insurance",
      description: "Policy, benefit and claims workflows across carrier and life insurance programs.",
      icon: "ShieldCheck",
    },
    {
      name: "Financial Services",
      description: "Business-rule-driven systems where accuracy and compliance are non-negotiable.",
      icon: "Scale",
    },
    {
      name: "Customer Communications",
      description: "Generated documents, booklets and disclosures validated for content and layout.",
      icon: "FileSearch",
    },
  ] as Domain[],
  process: {
    title: "How I work",
    description: "A structured path from requirement to release — every gate evidence-driven.",
    steps: [
      {
        step: "01",
        title: "Requirement Analysis",
        description: "Translate business needs and insurance rules into clear, testable conditions.",
        icon: "Search",
      },
      {
        step: "02",
        title: "Test Design & Data",
        description: "Build scenarios, test cases and data that cover functional, integration and edge paths.",
        icon: "ClipboardList",
      },
      {
        step: "03",
        title: "Execution & Defects",
        description: "Run the suites, report defects with evidence and drive root cause analysis.",
        icon: "Bug",
      },
      {
        step: "04",
        title: "Regression & Production QA",
        description: "Validate generated documents, content and layouts across staging and production.",
        icon: "RefreshCw",
      },
      {
        step: "05",
        title: "Release Sign-off",
        description: "Coordinate with clients, run group reviews and certify release readiness.",
        icon: "Rocket",
      },
    ] as ProcessStep[],
  },
};

export type SkillCategoryId = "testing" | "databases" | "tools" | "platforms" | "professional";

export interface Skill {
  name: string;
  description: string;
  icon: IconName;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  tagline: string;
  icon: IconName;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "testing",
    label: "Testing",
    tagline: "Manual and functional quality engineering across the full test lifecycle.",
    icon: "ClipboardCheck",
    skills: [
      {
        name: "Manual Testing",
        description: "Hands-on exploratory and scripted testing of business-critical workflows.",
        icon: "MousePointerClick",
      },
      {
        name: "Functional Testing",
        description: "Verifying every feature against approved requirements and acceptance criteria.",
        icon: "CheckCircle2",
      },
      {
        name: "Integration Testing",
        description: "Validating data and behaviour across connected systems and interfaces.",
        icon: "Blocks",
      },
      {
        name: "System Testing",
        description: "End-to-end validation of the complete application in a production-like environment.",
        icon: "Server",
      },
      {
        name: "Regression Testing",
        description: "Protecting existing behaviour through every release and change cycle.",
        icon: "RefreshCw",
      },
      {
        name: "End-to-End Testing",
        description: "Tracing real customer journeys from entry point to final output.",
        icon: "Workflow",
      },
      {
        name: "Requirement Analysis",
        description: "Uncovering gaps, ambiguities and conflicts before a single test is written.",
        icon: "Search",
      },
      {
        name: "Test Planning",
        description: "Defining scope, approach, environments and entry/exit criteria for each release.",
        icon: "Compass",
      },
      {
        name: "Test Scenario Design",
        description: "Mapping business rules and user journeys into high-coverage test scenarios.",
        icon: "Lightbulb",
      },
      {
        name: "Test Case Design",
        description: "Writing precise, repeatable cases with clear preconditions and expected results.",
        icon: "ClipboardList",
      },
      {
        name: "Test Data Preparation",
        description: "Building realistic data sets that exercise business rules and edge conditions.",
        icon: "FileSpreadsheet",
      },
      {
        name: "Test Execution",
        description: "Disciplined execution with evidence capture and traceable results.",
        icon: "ListChecks",
      },
      {
        name: "Defect Management",
        description: "Owning the defect lifecycle from discovery and triage through verification.",
        icon: "Bug",
      },
      {
        name: "Defect Reporting",
        description: "Clear, reproducible defect reports that accelerate diagnosis and fix.",
        icon: "FileText",
      },
      {
        name: "Root Cause Analysis",
        description: "Looking beyond symptoms to prevent recurring defects.",
        icon: "ScanSearch",
      },
      {
        name: "Business Rule Validation",
        description: "Confirming complex insurance rules, calculations and state-specific variations.",
        icon: "Scale",
      },
      {
        name: "Visual Testing",
        description: "Checking layout, formatting and presentation of generated communications.",
        icon: "Eye",
      },
      {
        name: "Content Validation",
        description: "Verifying wording, disclaimers and variable content for accuracy and compliance.",
        icon: "FileSearch",
      },
      {
        name: "Production QA",
        description: "Validating live environments and production output after deployment.",
        icon: "Rocket",
      },
      {
        name: "Release Validation",
        description: "Final verification and sign-off before a release reaches customers.",
        icon: "BadgeCheck",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    tagline: "Data validation and test data preparation backed by SQL.",
    icon: "Database",
    skills: [
      {
        name: "Oracle",
        description: "Querying and validating enterprise data for test and production verification.",
        icon: "Database",
      },
      {
        name: "Microsoft SQL Server",
        description: "Writing SQL to prepare test data and verify backend records.",
        icon: "HardDrive",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    tagline: "Document composition, output management and scripting.",
    icon: "Wrench",
    skills: [
      {
        name: "PageFlex",
        description: "Variable-data document composition for customer communications.",
        icon: "FileText",
      },
      {
        name: "Inspire Design",
        description: "Design and layout of personalised, rules-driven documents.",
        icon: "Layers",
      },
      {
        name: "Product Pro",
        description: "Document production and output management workflows.",
        icon: "PackageCheck",
      },
      {
        name: "JavaScript",
        description: "Scripting support for test data, validation and workflow tasks.",
        icon: "SquareCode",
      },
    ],
  },
  {
    id: "platforms",
    label: "Platforms",
    tagline: "Operating environments and enterprise insurance platforms.",
    icon: "Monitor",
    skills: [
      {
        name: "Windows",
        description: "Primary desktop environment for test execution and document validation.",
        icon: "Laptop",
      },
      {
        name: "Unix",
        description: "Command-line access for logs, files and environment checks.",
        icon: "Server",
      },
      {
        name: "Insurance Platforms",
        description: "Carrier, life and Medicare communication systems across client programs.",
        icon: "AppWindow",
      },
    ],
  },
  {
    id: "professional",
    label: "Professional Skills",
    tagline: "Leadership, coordination and release ownership.",
    icon: "Users",
    skills: [
      {
        name: "Client Coordination",
        description: "Direct collaboration with client teams on scope, status and release decisions.",
        icon: "Handshake",
      },
      {
        name: "QA Leadership",
        description: "Guiding test strategy, reviews and quality standards across the team.",
        icon: "Users",
      },
      {
        name: "Group Reviews",
        description: "Facilitating walkthroughs of requirements, test cases and release readiness.",
        icon: "MessagesSquare",
      },
      {
        name: "Test Reporting",
        description: "Status, coverage and defect metrics communicated to stakeholders.",
        icon: "Presentation",
      },
      {
        name: "Release Sign-off",
        description: "Owning the quality decision that allows a release to go live.",
        icon: "Flag",
      },
      {
        name: "Production Readiness",
        description: "Verifying environments, data and outputs are ready for production use.",
        icon: "Milestone",
      },
      {
        name: "Release Verification",
        description: "Post-deployment checks that confirm the release behaves as expected.",
        icon: "Target",
      },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "sorano",
    role: "Tech Lead – Quality Assurance",
    company: "Sorano Technologies Pvt Ltd",
    period: "January 2020 – Present",
    duration: "6+ years",
    current: true,
    summary: "Leading quality assurance for enterprise insurance communication programs.",
    responsibilities: [
      "Insurance project validation",
      "Requirement analysis",
      "Business rule verification",
      "Generated document validation",
      "Functional testing",
      "Regression testing",
      "End-to-end testing",
      "Defect lifecycle management",
      "Client coordination",
      "Staging and production verification",
      "Group reviews",
      "Release sign-off",
    ],
    tags: [
      "Insurance QA",
      "Business Rules",
      "Production Validation",
      "Release Sign-off",
      "Client Coordination",
    ],
  },
  {
    id: "ebix",
    role: "Quality Analyst",
    company: "Ebix Software India Pvt Ltd",
    period: "June 2015 – January 2020",
    duration: "4.5 years",
    summary: "Validated insurance applications and customer communications.",
    responsibilities: [
      "Insurance application testing",
      "Test case preparation",
      "Functional validation",
      "Business rule validation",
      "Defect management",
      "Test reporting",
      "Production readiness verification",
    ],
    tags: ["Insurance Applications", "Test Design", "Defect Management", "Test Reporting"],
  },
  {
    id: "klce",
    role: "Lab Assistant",
    company: "Koneru Lakshmaiah College of Engineering",
    period: "December 2008 – August 2014",
    duration: "5.7 years",
    // VERIFY: the career brief lists only the title and dates for this role.
    summary: "Supported academic computing laboratories and practical sessions.",
    responsibilities: [],
    tags: ["Academic", "Computing Labs"],
  },
];

export interface Project {
  id: string;
  name: string;
  shortName: string;
  sector: string;
  type: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  outcome: string;
  icon: IconName;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "pmi",
    name: "Physicians Mutual Insurance (PMI)",
    shortName: "PMI",
    sector: "Insurance",
    type: "Insurance communication systems",
    description:
      "Validation of insurance communication systems that generate customer-facing booklets and policy documents, where business rules and variable content must be correct for every customer.",
    responsibilities: [
      "Business rule validation",
      "Generated booklet validation",
      "Customer communication validation",
      "Functional testing",
      "Production QA",
    ],
    technologies: [
      "Manual Testing",
      "Functional Testing",
      "Business Rule Validation",
      "Document Validation",
      "Production QA",
    ],
    // VERIFY: outcomes are qualitative summaries of the responsibilities above.
    outcome:
      "Customer-facing booklets and communications released with verified business rules, accurate content and production-ready output.",
    icon: "ShieldCheck",
    featured: true,
  },
  {
    id: "ygs",
    name: "YGS Group",
    shortName: "YGS",
    sector: "Configurable Products",
    type: "Configurable product validation",
    description:
      "Testing of configurable products and personalised artwork, ensuring that variable data is merged correctly and that production output matches the approved design.",
    responsibilities: [
      "Product testing",
      "Artwork validation",
      "Variable data validation",
      "Production verification",
    ],
    technologies: [
      "Manual Testing",
      "Product Testing",
      "Artwork Validation",
      "Variable Data",
      "Production Verification",
    ],
    outcome:
      "Configurable products and variable-data artwork validated end to end before production.",
    icon: "PackageCheck",
  },
  {
    id: "aetna",
    name: "Aetna",
    shortName: "Aetna",
    sector: "Medicare",
    type: "Medicare communication systems",
    description:
      "Validation of Medicare communication systems where benefit details, state-specific content and regulatory disclaimers must be accurate in every generated document.",
    responsibilities: [
      "Benefit validation",
      "State-specific content validation",
      "Disclaimer validation",
      "Layout validation",
      "Production proof validation",
    ],
    technologies: [
      "Manual Testing",
      "Benefit Validation",
      "Content Validation",
      "Layout Validation",
      "Production Proofing",
    ],
    outcome:
      "Medicare communications verified for benefit accuracy, state-specific content, disclaimers and layout across production proofs.",
    icon: "FileSearch",
  },
  {
    id: "aaa",
    name: "AAA Life Insurance",
    shortName: "AAA Life",
    sector: "Life Insurance",
    type: "Insurance application workflows",
    description:
      "End-to-end testing of insurance application workflows and the customer documents they generate, with a focus on business rule correctness.",
    responsibilities: [
      "Insurance application workflow testing",
      "Business rule validation",
      "Communication document validation",
    ],
    technologies: [
      "Manual Testing",
      "Workflow Testing",
      "Business Rule Validation",
      "Document Validation",
    ],
    outcome:
      "Application workflows and customer documents validated against business rules prior to release.",
    icon: "Workflow",
  },
  {
    id: "hanover",
    name: "Hanover",
    shortName: "Hanover",
    sector: "Insurance",
    type: "Claims management system",
    description:
      "Functional testing of claims management workflows, validating that customer data and claim states behave correctly across the system.",
    responsibilities: [
      "Claims management system testing",
      "Functional workflow testing",
      "Customer data validation",
    ],
    technologies: [
      "Manual Testing",
      "Functional Testing",
      "Claims Workflows",
      "Customer Data Validation",
    ],
    outcome:
      "Claims workflows and customer data validated for functional correctness across the claims management system.",
    icon: "ClipboardCheck",
  },
];

/** Tools and environments used across the programs above. */
export const programTools = [
  "PageFlex",
  "Inspire Design",
  "Product Pro",
  "Oracle",
  "Microsoft SQL Server",
  "JavaScript",
  "Windows",
  "Unix",
];

export type CapabilityLevel = "Expert" | "Advanced";

export interface Kpi {
  title: string;
  level: CapabilityLevel;
  /** Fill fraction of the progress ring (0–1). */
  score: number;
  years: string;
  description: string;
  icon: IconName;
}

export const dashboard = {
  eyebrow: "QA Excellence Dashboard",
  title: "Where I add the",
  highlight: "most value",
  description:
    "A capability view of the quality disciplines I have practiced across enterprise insurance and customer communication programs.",
  footnote:
    "Capability indicators are a self-assessment based on the responsibilities held across 10+ years in QA. They are not client-reported metrics.",
  kpis: [
    {
      title: "Functional Testing",
      level: "Expert",
      score: 0.96,
      years: "10+ yrs",
      description: "End-to-end validation of business workflows against approved requirements.",
      icon: "CheckCircle2",
    },
    {
      title: "Regression Testing",
      level: "Expert",
      score: 0.94,
      years: "10+ yrs",
      description: "Protecting existing behaviour through every release and change cycle.",
      icon: "RefreshCw",
    },
    {
      title: "Business Rule Validation",
      level: "Expert",
      score: 0.95,
      years: "10+ yrs",
      description: "Complex insurance rules, calculations and state-specific variations.",
      icon: "Scale",
    },
    {
      title: "Production Validation",
      level: "Advanced",
      score: 0.9,
      years: "10+ yrs",
      description: "Staging and production verification of live output before and after release.",
      icon: "Rocket",
    },
    {
      title: "Content Validation",
      level: "Expert",
      score: 0.93,
      years: "10+ yrs",
      description: "Wording, disclaimers, layout and variable content in generated documents.",
      icon: "FileSearch",
    },
    {
      title: "Insurance Domain Expertise",
      level: "Expert",
      score: 0.95,
      years: "10+ yrs",
      description: "Carrier, life and Medicare programs across customer communications.",
      icon: "ShieldCheck",
    },
  ] as Kpi[],
  gates: [
    "Requirement sign-off",
    "Test design review",
    "Execution complete",
    "Regression clean",
    "Production verification",
    "Release sign-off",
  ],
};

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

/**
 * Placeholder cards. Replace each item with a real quote and attribution
 * (with permission) before sharing the site publicly.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Add a short quote from a client or stakeholder describing how Naveen protected release quality on your program.",
    name: "Client Lead",
    role: "Insurance Program · Placeholder",
    initials: "CL",
  },
  {
    quote:
      "Add a short quote from a manager or teammate about Naveen’s ownership of business rule validation and production sign-off.",
    name: "Engineering Manager",
    role: "Quality Assurance · Placeholder",
    initials: "EM",
  },
  {
    quote:
      "Add a short quote from a delivery partner about Naveen’s communication, defect management and release coordination.",
    name: "Delivery Partner",
    role: "Program Delivery · Placeholder",
    initials: "DP",
  },
];

export interface EducationItem {
  degree: string;
  field: string;
  /** Add the institution name here if it should be shown. */
  institution?: string;
  /** Add the year or period here if it should be shown. */
  period?: string;
  description: string;
}

export const education: EducationItem[] = [
  {
    degree: "M.Tech",
    field: "Computer Science & Engineering",
    description: "Postgraduate degree in computer science and engineering.",
  },
  {
    degree: "B.Tech",
    field: "Computer Science & Engineering",
    description: "Undergraduate degree in computer science and engineering.",
  },
];

export const contact = {
  eyebrow: "Contact",
  title: "Let’s talk about",
  highlight: "quality",
  description:
    "Recruiting for a QA Tech Lead or Senior QA role? I’d be glad to discuss how I can help protect your releases.",
  formNote:
    "Submitting opens your email client with the message pre-filled — nothing is stored on this site.",
  subjectPlaceholder: "QA Tech Lead opportunity",
};
