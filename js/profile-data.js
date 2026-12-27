/**
 * Single source of truth for all editable portfolio content.
 * Update personal details, links, projects, or contact endpoint here —
 * the UI hydrates directly from window.PORTFOLIO_DATA.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Radhe Patel",
    initials: "RP",
    role: "Software Developer & Full Stack Engineer",
    greeting: "Hi, I'm Radhe Patel.",
    headline: "Building Digital Experiences Through Code.",
    heroDescription:
      "Software Developer focused on Flutter, modern web platforms, and the end-to-end craft of Full Stack Engineers — turning practical ideas into fast, reliable digital products.",
    availability: "Available for opportunities",
    location: "Surat, Gujarat, India",
    portrait: "images/radhe-portrait.jpg",
    portraitAlt: "Portrait of Radhe Patel at Uka Tarsadia University",
    email: "radhepatel485@gmail.com",
    phone: "+91 6353648316",
    whatsapp: "https://wa.me/916353648316",
    siteUrl: "https://radhepatel.netlify.app/",
    year: 2026
  },

  /**
   * Update `linkedin` with your exact profile URL (e.g. "https://www.linkedin.com/in/your-handle").
   * While empty, the UI avoids fake links and prompts cleanly via toast.
   */
  socials: {
    github: "https://github.com/Radhepatel19",
    githubHandle: "github.com/Radhepatel19",
    linkedin: "https://in.linkedin.com/in/radhe-patel-613946258",
    linkedinLabel: "LinkedIn Profile",
    email: "radhepatel485@gmail.com"
  },

  /**
   * Contact form configuration.
   * - Defaults to Netlify Forms (`netlify: true`) when deployed on Netlify.
   * - Alternatively, set `endpoint` (e.g. Formspree URL) OR `web3formsKey`
   *   to handle submissions from any static host.
   */
  contact: {
    heading: "Have an Idea? Let's Build Something Great.",
    netlify: true,
    formName: "contact",
    endpoint: "",
    web3formsKey: ""
  },

  navigation: [
    { id: "about", label: "About", index: "01" },
    { id: "skills", label: "Skills", index: "02" },
    { id: "projects", label: "Projects", index: "03" },
    { id: "journey", label: "Journey", index: "04" },
    { id: "certifications", label: "Certifications", index: "05" },
    { id: "contact", label: "Contact", index: "06" }
  ],

  about: {
    lead: "I care about clean architecture, thoughtful interfaces, and software that solves everyday problems reliably.",
    paragraphs: [
      "I'm a BCA graduate from SDJ International College (VNSGU) and currently pursuing my MCA at SRIMCA, Uka Tarsadia University. My journey started with curiosity about how digital tools work behind the scenes and evolved into a strong focus on building end-to-end applications.",
      "I specialize in Full Stack Engineers practices, Kotlin, Flutter, and modern web technologies — combining clean frontend experiences with structured REST APIs and relational databases. Whether architecting a civic management platform or a property discovery app, I focus on maintainability, clarity, and real-world utility."
    ],
    stats: [
      { value: "MCA", label: "SRIMCA, UTU (Pursuing)" },
      { value: "BCA", label: "SDJ Int'l College, VNSGU" },
      { value: "6+", label: "Verified Certifications" }
    ]
  },

  skillCategories: [
    {
      index: "01",
      title: "Mobile Development",
      subtitle: "Cross-platform & engineering foundations",
      items: [
        { name: "Full Stack Engineers", icon: "layers" },
        { name: "Kotlin", icon: "code" },
        { name: "Java", icon: "coffee" },
        { name: "Flutter", icon: "smartphone" },
        { name: "Dart", icon: "zap" }
      ]
    },
    {
      index: "02",
      title: "Frontend Development",
      subtitle: "Responsive, accessible web interfaces",
      items: [
        { name: "HTML", icon: "fileCode" },
        { name: "CSS", icon: "palette" },
        { name: "JavaScript", icon: "terminal" },
        { name: "React", icon: "atom" }
      ]
    },
    {
      index: "03",
      title: "Backend Development",
      subtitle: "APIs, server logic & scalable services",
      items: [
        { name: "Node.js", icon: "server" },
        { name: "Express.js", icon: "route" },
        { name: "REST APIs", icon: "webhook" },
        { name: "ASP.NET Core", icon: "cpu" }
      ]
    },
    {
      index: "04",
      title: "Database & Tools",
      subtitle: "Data modeling, version control & workflow",
      items: [
        { name: "PostgreSQL", icon: "database" },
        { name: "MongoDB", icon: "boxes" },
        { name: "Firebase", icon: "flame" },
        { name: "Git", icon: "gitBranch" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "braces" }
      ]
    }
  ],

  /**
   * Update `repoUrl` on each project when you want to link directly
   * to a specific repository instead of your main GitHub profile.
   */
  projects: [
    {
      id: "sdgvs",
      index: "01",
      badge: "Civic Platform · Full-Stack",
      title: "SDGVS",
      subtitle: "Smart Digital Gramin Vikas System",
      description:
        "A comprehensive digital village management platform connecting citizens and local governance. Streamlines government schemes, grievance tracking, community voting, farmer advisory, and transparent village development progress.",
      highlights: [
        "Unified modules for schemes, complaints, voting & farmer advisory",
        "REST API architecture backed by PostgreSQL & MERN workflows",
        "Cloud media handling powered by Cloudinary for field attachments"
      ],
      technologies: ["Flutter", "MERN", "REST API", "PostgreSQL", "Cloudinary"],
      repoUrl: "https://github.com/Radhepatel19",
      repoLabel: "Explore on GitHub",
      architecture: {
        overview:
          "Built with a Flutter client consuming a modular REST API layer so villagers and administrators share real-time visibility across schemes, complaints, polls, and agricultural updates.",
        modules: [
          "Government Schemes Directory with eligibility highlights",
          "Complaint Submission & status lifecycle tracking",
          "Community Voting polls for village infrastructure priorities",
          "Farmer Advisory feed with seasonal crop guidance",
          "Development Tracker summarizing project milestones"
        ],
        stackNotes:
          "Flutter client · MERN & REST API backend · PostgreSQL relational records · Cloudinary asset delivery."
      }
    },
    {
      id: "roofscout",
      index: "02",
      badge: "Real Estate · Cross-Platform",
      title: "RoofScout",
      subtitle: "Real Estate Application",
      description:
        "A modern cross-platform application designed for discovering and exploring property listings with clean navigation, structured filtering, and responsive listing details backed by a relational API.",
      highlights: [
        "Fast property discovery feed with structured category filtering",
        "Clean detail views tailored for seamless mobile exploration",
        "Express.js & PostgreSQL backend powering listing queries"
      ],
      technologies: ["Flutter", "Node.js", "Express.js", "PostgreSQL"],
      repoUrl: "https://github.com/Radhepatel19",
      repoLabel: "Explore on GitHub",
      architecture: {
        overview:
          "Designed around a focused Flutter interface connected to a Node.js and Express.js REST service querying structured property records in PostgreSQL.",
        modules: [
          "Property Discovery Feed with quick type filters",
          "Search & attribute filtering (category, configuration, status)",
          "Detailed Property Sheets with structured specifications",
          "Saved / Bookmark toggle for shortlisted listings"
        ],
        stackNotes:
          "Flutter client · Node.js + Express.js API · PostgreSQL normalized listings schema."
      }
    }
  ],

  timeline: [
    {
      status: "Currently Pursuing",
      isCurrent: true,
      title: "MCA – Master of Computer Applications",
      organization: "SRIMCA, Uka Tarsadia University (UTU)",
      period: "Present",
      description:
        "Deepening expertise in software architecture, full-stack engineering, database design, and modern application development practices."
    },
    {
      status: "Graduated",
      isCurrent: false,
      title: "BCA – Bachelor of Computer Applications",
      organization: "SDJ International College, VNSGU",
      period: "2022 – 2025",
      description:
        "Built strong fundamentals in programming languages, object-oriented design, data structures, web technologies, and relational database management."
    },
    {
      status: "Continuous Craft",
      isCurrent: false,
      title: "Full Stack Engineers – Professional Development Journey",
      organization: "Independent Projects & Applied Learning",
      period: "Ongoing",
      description:
        "Hands-on journey designing and shipping end-to-end applications — combining Flutter, React, Node.js, Express.js, ASP.NET Core, and PostgreSQL with clean engineering standards."
    }
  ],

  certifications: [
    {
      title: "Git",
      detail: "Distributed Version Control",
      issuer: "VNSGU",
      category: "Dev Workflow",
      icon: "gitBranch"
    },
    {
      title: "Generative AI",
      detail: "Modern AI Concepts",
      issuer: "VNSGU",
      category: "AI & ML",
      icon: "sparkles"
    },
    {
      title: "Technical Analysis for Trading",
      detail: "Market Charts & Indicators",
      issuer: "VNSGU",
      category: "Analytics",
      icon: "trendingUp"
    },
    {
      title: "Excel Beyond Basics",
      detail: "Advanced Data Workflows",
      issuer: "VNSGU",
      category: "Productivity",
      icon: "table"
    },
    {
      title: "Logic Development & Query Building",
      detail: "Problem Solving & SQL",
      issuer: "VNSGU",
      category: "Databases",
      icon: "database"
    },
    {
      title: "Fundamentals of Laravel Framework",
      detail: "MVC Web Architecture",
      issuer: "VNSGU",
      category: "Backend",
      icon: "layers"
    }
  ]
};
