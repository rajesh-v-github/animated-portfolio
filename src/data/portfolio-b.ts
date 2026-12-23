/**
 * Portfolio B — Rajesh Vuppula
 *
 * Independent content source for the second domain. Keep this file free of
 * React/browser imports so it can also be used by the resume PDF generator.
 */

export const portfolioB = {
  id: "b" as const,
  themeColor: "#070316",

  siteConfig: {
    url: process.env.NEXT_PUBLIC_SITE_B_URL ?? "",
    title: "Rajesh Vuppula - Tech Lead & Developer",
    description:
      "Portfolio of Rajesh Vuppula, a Technology Lead with 14+ years of experience across enterprise Java platforms, React and Next.js, AWS cloud architecture, commerce systems, and engineering leadership.",
  },

  profile: {
    name: "Rajesh Vuppula",
    firstName: "Rajesh",
    lastName: "Vuppula",
    initials: "RV",
    title: "Tech Lead — Java/J2EE & React/NextJS",
    roleLine: "Technology Lead · Enterprise Java · React/Next.js · AWS",
    location: "Hyderabad, India",
    yearsOfExperience: 15,
    phone: "+91-8019100196",
    phoneHref: "tel:+918019100196",
    email: "rajeshhitek18@gmail.com",
    emailHref: "mailto:rajeshhitek18@gmail.com",
    github: "https://github.com/rajesh-v-github",
    linkedin: "https://www.linkedin.com/in/rajeshvuppula",
    resumeUrl: "/Rajesh-Vuppula-Resume.pdf",
    photoUrl: "/rajesh-vuppula.jpg",
    heroSummary:
      "Technology leader with 14+ years of experience engineering scalable enterprise platforms, modernizing commerce systems, and leading full-stack delivery across Java, React, Next.js, and AWS.",
    summary:
      "Technology Lead with 14+ years of experience across enterprise Java/J2EE platforms, React and Next.js applications, AWS cloud services, commerce modernization, and technical leadership. Experienced in translating complex business requirements into maintainable architectures, leading cross-functional delivery, and building reliable systems that scale.",
    focusAreas: [
      "Enterprise architecture",
      "Cloud & serverless",
      "Full-stack engineering",
      "Technical leadership",
    ],
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Leadership", href: "#leadership" },
    { label: "Contact", href: "#contact" },
  ],

  metrics: [
    {
      value: "14+",
      label: "Years of experience",
      description: "Enterprise software, commerce platforms, and full-stack delivery.",
    },
    {
      value: "5",
      label: "Career chapters",
      description: "Production support, Java engineering, commerce, cloud, and leadership.",
    },
    {
      value: "3",
      label: "Core domains",
      description: "Digital asset workflows, enterprise commerce, and cloud-native applications.",
    },
    {
      value: "End-to-end",
      label: "Ownership mindset",
      description: "Requirements, architecture, delivery, deployment, and production support.",
    },
  ],

  deliveryWorkflow: [
    {
      title: "Requirement Analysis",
      description: "Business needs mapped to system behavior",
      icon: "Search",
    },
    {
      title: "Architecture & Design",
      description: "Java/J2EE patterns, services, and data flow",
      icon: "Layers",
    },
    {
      title: "Build & Integration",
      description: "Spring, SOAP/REST, JMS, Node.js, and React",
      icon: "Code2",
    },
    {
      title: "Test & Deploy",
      description: "JUnit, Maven, Jenkins, and UAT/production releases",
      icon: "Rocket",
    },
    {
      title: "Production Support",
      description: "Unix/Linux monitoring, cron jobs, and release stability",
      icon: "Activity",
    },
  ],

  about: {
    eyebrow: "About",
    title: "Engineering clarity for complex enterprise systems.",
    paragraphs: [
      "I am a Technology Lead with a strong foundation in Java/J2EE and more than a decade of experience building and supporting enterprise applications. My work spans Unix production support, Spring-based platforms, digital asset workflows, global commerce systems, and modern React/Next.js applications.",
      "I enjoy working at the intersection of architecture and delivery: understanding business rules, designing maintainable solutions, mentoring engineers, and guiding applications from legacy foundations toward cloud-native and modern web platforms.",
      "In recent years, my focus has expanded to AWS Lambda, Serverless framework, Vercel, React Three Fiber, AI-assisted development, and open-source product building—while keeping reliability, scalability, and team enablement at the center.",
    ],
    focus: [
      {
        title: "Architecture & System Design",
        description:
          "Designing maintainable Java services, integration layers, commerce workflows, and modern full-stack applications.",
      },
      {
        title: "Cloud & Platform Engineering",
        description:
          "Practical AWS experience with Lambda, serverless deployments, CI/CD, and modern Vercel-based delivery.",
      },
      {
        title: "Leadership & Delivery",
        description:
          "Leading client website development, coordinating cross-functional work, and turning ambiguous requirements into shipped software.",
      },
      {
        title: "Modernization",
        description:
          "Migrating legacy platforms including ATG, Mozu, and Kibo while introducing React, Next.js, and reusable component systems.",
      },
    ],
  },

  expertise: [
    {
      id: "languages",
      label: "Languages & Frameworks",
      tagline: "Strong Java foundation with modern full-stack range.",
      skills: [
        "Java",
        "J2EE",
        "Spring",
        "Spring Boot",
        "Hibernate",
        "Microservices",
        "Python 3.13",
        "SQL",
      ],
    },
    {
      id: "frontend",
      label: "Web & Frontend",
      tagline: "Enterprise UI, commerce storefronts, and cinematic web experiences.",
      skills: [
        "React",
        "Next.js",
        "React Three Fiber",
        "JavaScript",
        "HTML5",
        "CSS",
        "Node.js",
        "Builder.io",
      ],
    },
    {
      id: "cloud",
      label: "Cloud & DevOps",
      tagline: "Cloud-native delivery with pragmatic operational experience.",
      skills: [
        "AWS",
        "AWS Lambda",
        "Serverless Framework",
        "Vercel",
        "Jenkins",
        "Maven",
        "Ant",
        "Git/GitHub",
      ],
    },
    {
      id: "platforms",
      label: "Platforms & Commerce",
      tagline: "Deep experience with mission-critical enterprise commerce systems.",
      skills: [
        "Oracle ATG",
        "Mozu",
        "Kibo",
        "Kibo UCP",
        "Arc.js",
        "Builder.io",
        "Bronto",
        "Klaviyo",
      ],
    },
    {
      id: "integration",
      label: "Integration & Data",
      tagline: "Reliable service integration across SOAP, REST, GraphQL, and databases.",
      skills: [
        "REST",
        "SOAP/WSDL",
        "GraphQL",
        "JMS",
        "JDBC",
        "Oracle",
        "MySQL",
        "PL/SQL",
      ],
    },
    {
      id: "engineering",
      label: "Engineering Practices",
      tagline: "Production-minded engineering from requirements through support.",
      skills: [
        "System Design",
        "Agile/Scrum",
        "JUnit",
        "Log4j",
        "Unix/Linux",
        "Production Support",
        "Code Review",
        "Technical Leadership",
      ],
    },
  ],

  education: [
    {
      id: "mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "Balaji Institute of Technology & Science, Warangal",
      university: "Jawaharlal Nehru Technological University (JNTU), Hyderabad",
      year: "2012",
    },
    {
      id: "bsc",
      degree:
        "Bachelor of Science (B.Sc.) — Mathematics, Physics & Computer Science",
      institution: "SVS Degree & PG College, Hanamkonda, Warangal",
      university: "Kakatiya University",
      year: "2009",
    },
  ],

  certifications: [
    {
      name: "Complete Python Bootcamp: Go from zero to hero in Python 3",
      issuer: "Udemy",
      instructor: "Jose Portilla",
      completed: "December 2018",
      durationHours: 24,
      credentialId: "UC-ZZ0K03VY",
      credentialUrl: "https://ude.my/UC-ZZ0K03VY",
    },
  ],

  experience: [
    {
      id: "soranotech-open-source",
      company: "Soranotech India Pvt Ltd.",
      role: "Self-Learning & Open Source Projects",
      period: "Aug 2026 – Present",
      client: "Independent engineering",
      summary:
        "Building modern full-stack and cinematic web products while expanding practical AI, Python, React, and React Three Fiber experience.",
      responsibilities: [
        "Built an AI-powered commerce platform using Python 3.13, AI tool integration, and React.",
        "Delivered customer, admin, and support experiences on Vercel.",
        "Built a 3D animated portfolio using React and React Three Fiber.",
      ],
      technologies: [
        "Python 3.13",
        "React",
        "React Three Fiber",
        "AI Tools",
        "Vercel",
        "GitHub",
      ],
    },
    {
      id: "soranotech-tech-lead",
      company: "Soranotech India Pvt Ltd.",
      role: "Java/J2EE Developer · Technology Lead",
      period: "Sept 2020 – Jul 2026",
      client: "Calendars",
      summary:
        "Led development of modern client websites while supporting and modernizing a large enterprise commerce platform.",
      responsibilities: [
        "Led development of new client websites using React and Next.js.",
        "Built reusable React components with Builder.io CMS integration.",
        "Developed Java utilities and AWS Lambda jobs for inventory, order, and fulfillment data.",
        "Migrated the platform from legacy Kibo toward Kibo UCP and configured Arc.js backend actions.",
        "Implemented Node.js custom routes and deployed Next.js applications through Vercel.",
        "Created transactional and marketing email templates using Bronto and Klaviyo.",
      ],
      technologies: [
        "Java",
        "React",
        "Next.js",
        "Node.js",
        "AWS Lambda",
        "Serverless",
        "Kibo",
        "Builder.io",
        "Vercel",
      ],
    },
    {
      id: "ebix-calendars",
      company: "Ebix Software India Pvt Ltd.",
      role: "Java/J2EE Developer",
      period: "June 2015 – Sept 2020",
      client: "Calendars",
      summary:
        "Delivered commerce and digital workflow capabilities across ATG and Mozu-based enterprise platforms.",
      responsibilities: [
        "Implemented services across inventory, fulfillment, and order domains.",
        "Migrated application technology from Oracle ATG to Mozu.",
        "Built Node.js and Hyper Templating front-end experiences.",
        "Identified and resolved application defects across commerce workflows.",
      ],
      technologies: [
        "Java",
        "JSP",
        "Oracle",
        "SOAP",
        "ATG",
        "Mozu",
        "Node.js",
        "JavaScript",
      ],
    },
    {
      id: "ebix-rr-donnelly",
      company: "Ebix Software India Pvt Ltd.",
      role: "Java/J2EE Developer",
      period: "June 2015 – Sept 2020",
      client: "RR Donnelly",
      summary:
        "Engineered digital image processing workflows and asynchronous integrations for enterprise content platforms.",
      responsibilities: [
        "Designed, implemented, and tested new digital image processing workflows.",
        "Migrated front-end capabilities from legacy versions to upgraded platforms.",
        "Used JMS for asynchronous business data exchange between J2EE and legacy systems.",
      ],
      technologies: ["Java", "JSP", "Spring", "Hibernate", "Oracle", "SOAP", "JMS", "JUnit"],
    },
    {
      id: "pb-java-developer",
      company: "PB Systems India Pvt Ltd.",
      role: "Java/J2EE Developer",
      period: "Feb 2013 – May 2015",
      client: "RR Donnelly",
      summary:
        "Built Spring-based enterprise applications with secure service integration and automated deployment practices.",
      responsibilities: [
        "Worked across analysis, design, implementation, and testing using Agile/Scrum.",
        "Implemented MVC, Business Delegate, DTO, DAO, and factory patterns.",
        "Built Spring IOC, MVC, Batch, Boot, and Security capabilities.",
        "Integrated SOAP services and deployed Maven-built artifacts through Jenkins.",
        "Performed JUnit testing and created deployment scripts.",
      ],
      technologies: [
        "Java",
        "Spring",
        "Spring MVC",
        "Spring Boot",
        "Oracle",
        "Maven",
        "Jenkins",
        "JUnit",
        "SOAP",
      ],
    },
    {
      id: "pb-production-support",
      company: "PB Systems India Pvt Ltd.",
      role: "Production Support Engineer",
      period: "Apr 2012 – Feb 2013",
      client: "RR Donnelly",
      summary:
        "Supported production Unix/Linux infrastructure and digital content workflows with a strong operational foundation.",
      responsibilities: [
        "Maintained Unix/Linux servers supporting the Media Compass content platform.",
        "Monitored disk usage and automated operational tasks with shell scripts and cron jobs.",
        "Supported file system mounts, migrations, and UAT/production deployments.",
      ],
      technologies: ["Unix/Linux", "Shell Script", "JBoss", "Cron", "Production Support"],
    },
  ],

  projects: [
    {
      id: "resumemuseai",
      category: "personal",
      name: "ResumeMuseAI",
      type: "AI resume builder",
      year: "2026",
      description:
        "A 100% free resume builder for creating, managing, and exporting resumes in the browser, with no sign-in or registration.",
      highlights: [
        "Independently designed, built, and launched as a live web application",
        "21 templates with PDF and DOCX export",
        "Guided creation with live preview and multiple versions saved on-device",
        "DOCX/ODT import plus AI wording and job-description tailoring suggestions applied after user review",
      ],
      links: [
        { label: "Live site", url: "https://resumemuseai.vercel.app/" },
      ],
    },
    {
      id: "ai-commerce",
      category: "personal",
      name: "OfficeGear — AI Commerce Platform",
      type: "Open-source proof of concept",
      year: "2026",
      description:
        "An AI-powered e-commerce platform built for a prospective client project, with customer, admin, and support areas.",
      highlights: [
        "Python backend with AI tool integration for ticket insights and support-reply drafting",
        "React customer storefront covering catalog, cart, demo checkout, and order status",
        "Access-restricted admin and support portals",
        "Frontend and backend deployed on Vercel",
      ],
      links: [
        { label: "Storefront", url: "https://officegear-ai-commerce.vercel.app/" },
        { label: "Admin", url: "https://officegear-ai-commerce.vercel.app/admin" },
        { label: "Support", url: "https://officegear-ai-commerce.vercel.app/support" },
      ],
    },
    {
      id: "animated-portfolio",
      category: "personal",
      name: "Cinematic 3D Portfolio",
      type: "React + React Three Fiber",
      year: "2026",
      description:
        "An animated portfolio combining WebGL, motion design, and a structured professional narrative.",
      highlights: [
        "React Three Fiber cinematic 3D background",
        "Framer Motion interface animations",
        "Responsive, accessible interface that respects reduced-motion settings",
        "Domain-aware architecture that serves multiple portfolios from one codebase",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/rajesh-v-github/animated-portfolio",
        },
      ],
    },
    {
      id: "enterprise-commerce",
      category: "professional",
      name: "Enterprise Commerce Modernization",
      type: "Java · Kibo · React · AWS",
      year: "2020 – 2026",
      description:
        "Modernization of a large commerce platform spanning legacy Kibo, Kibo UCP, React/Next.js storefronts, and serverless backend jobs.",
      highlights: [
        "Led full-stack delivery across legacy Kibo, Kibo UCP, and React/Next.js storefronts",
        "React and Next.js development of new client websites deployed on Vercel",
        "Java utilities and AWS Lambda jobs for inventory, order, and fulfillment data",
        "Migration from legacy Kibo toward Kibo UCP with Arc.js backend actions",
        "Builder.io CMS content and Bronto/Klaviyo email templates",
      ],
      links: [],
    },
    {
      id: "client-websites",
      category: "professional",
      name: "React & Next.js Client Websites",
      type: "React · Next.js · Vercel",
      year: "2020 – 2026",
      description:
        "Led React/Next.js development of new client websites, from reusable component systems to production deployment.",
      highlights: [
        "Reusable, component-based React interfaces with Builder.io CMS content",
        "Node.js backend services and custom routes integrated with web frontends",
        "Transactional and marketing email templates using Bronto and Klaviyo",
        "Production deployments on Vercel",
      ],
      links: [],
    },
    {
      id: "atg-mozu-migration",
      category: "professional",
      name: "Commerce Migration & Digital Workflows",
      type: "Java · ATG · Mozu · JMS",
      year: "2015 – 2020",
      description:
        "Migrated a commerce application from Oracle ATG to Mozu while delivering backend services and digital content workflows.",
      highlights: [
        "Migrated the commerce application from Oracle ATG to the Mozu platform",
        "Backend services across inventory, fulfillment, and order domains",
        "Storefronts built with Node.js and Hypr templating",
        "Digital image processing workflows and JMS asynchronous integrations",
      ],
      links: [],
    },
  ],

  leadership: [
    {
      title: "Lead by making complexity clear.",
      description:
        "I focus on turning business requirements into understandable architecture, practical delivery plans, and maintainable systems.",
    },
    {
      title: "Modernize without losing reliability.",
      description:
        "My approach to modernization respects existing production systems while introducing better frameworks, cloud services, and developer experience.",
    },
    {
      title: "Own the full engineering journey.",
      description:
        "From Unix production support to modern React applications, I bring an operational mindset to design, delivery, deployment, and support.",
    },
  ],

  contact: {
    eyebrow: "Let’s build something scalable.",
    title: "Open to technology leadership and architecture opportunities.",
    description:
      "If you are building enterprise platforms, modernizing commerce systems, or need technical leadership across Java, React, and AWS, let’s connect.",
  },
};
