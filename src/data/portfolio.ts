/**
 * All personal content lives here. Sourced from the original ./portfolio site
 * and the design brief, so copy edits never require touching components.
 */

export const PROFILE = {
  name: "Pheng Mengheak",
  /** Short name shown as "a.k.a." under the big name. */
  nickname: "Heak",
  title: "Backend Developer",
  tagline: "Backend Developer • AI Engineer • Microservices & Distributed Systems",
  /** Second role from the CV, shown beside the title in the hero. */
  role2: "AI Engineer: Mastering Local LLM",
  /** One-sentence pitch under the name in the hero. */
  pitch: "I build secure Spring Boot microservices, event-driven systems with Kafka, and local AI (RAG) pipelines.",
  city: "Phnom Penh",
  timezone: "UTC+7",
  location: "Phnom Penh, Cambodia (UTC+7)",
  email: "pheng.mengheak21@gmail.com",
  resume: "/documents/PHENG_MENGHEAK_CV.pdf",
  /** Editorial waist-up portrait; the hero falls back to `photoFallback` until this file exists. */
  photo: "/images/heak-editorial.png",
  photoFallback: "/images/heak-cutout.png",
  site: "https://pmengheak.vercel.app",
} as const;

export const BIO = [
  "I started on the infrastructure side: as an IT intern at Proseth Solutions I supported payment-integration infrastructure for Bakong-connected financial services, ran Linux servers behind Nginx, managed Docker containers, and kept PostgreSQL backed up and healthy. That work pointed me toward backend engineering, where I build the services that sit on top of that data.",
  "Today I build Java and Spring Boot microservices with a focus on PostgreSQL design, transactional concurrency, and secure APIs (OAuth2, JWT, Keycloak). I've integrated Bakong KHQR payments and engineered schema-validated local LLM and RAG workflows. After the Basic Course at Korea Software HRD Center I was selected for its Advanced Course in Spring microservices, Android, and local AI engineering, alongside my MIS degree at SETEC Institute.",
];

/** Candid photo shown under the "About me" heading. */
export const ABOUT_PHOTO = {
  src: "/pmegheak.jpg",
  alt: "Pheng Mengheak smiling and holding the KSHRD Champions trophy on a football pitch",
  caption: "KSHRD Champions · Winner of the month",
  /** Action shots pinned beside the trophy photo as taped prints. `ball` is where the ball sits in each
   *  photo (fractions of its width and height); kicks take turns starting from there. */
  prints: [
    {
      src: "/images/heak-football-action.webp",
      alt: "Pheng Mengheak in a blue shirt controlling the ball during a night football game",
      caption: "Game night",
      ball: { x: 0.31, y: 0.63 },
    },
    {
      src: "/images/heak-football-gen14.webp",
      alt: "Pheng Mengheak dribbling the ball in the KSHRD 14th generation team kit",
      caption: "Gen 14 squad",
      ball: { x: 0.63, y: 0.92 },
    },
  ],
};

export const FACTS = [
  { value: "4", label: "Full-stack projects" },
  { value: "2025", label: "Systems internship" },
  { value: "UTC+7", label: "Phnom Penh" },
];

export type Channel = {
  id: "email" | "telegram" | "github" | "linkedin";
  label: string;
  handle: string;
  href: string;
};

export const CHANNELS: Channel[] = [
  { id: "email", label: "Email", handle: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { id: "telegram", label: "Telegram", handle: "@pmengheak", href: "https://t.me/pmengheak" },
  { id: "github", label: "GitHub", handle: "github.com/heakknight", href: "https://github.com/heakknight" },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/pheng-mengheak",
    href: "https://www.linkedin.com/in/pheng-mengheak-598442354/",
  },
];

export type EducationItem = {
  org: string;
  short: string;
  logo: string;
  role: string;
  period: string;
  current: boolean;
  note: string;
  tracks?: string[];
};

export const EDUCATION: EducationItem[] = [
  {
    org: "Korea Software HRD Center",
    short: "KSHRD",
    logo: "/logos/kshrd.png",
    role: "Full-Stack Software Engineering & AI Development",
    period: "02/2026 – Present",
    current: true,
    note: "Completed the 5-month full-time Basic Course and was selected for the Advanced Course.",
    tracks: ["Spring Microservices & Enterprise Java", "Android · Kotlin, Compose & MVVM", "Local AI · Ollama, vLLM & RAG"],
  },
  {
    org: "SETEC Institute",
    short: "SETEC",
    logo: "/logos/setec.png",
    role: "Bachelor of Management Information Systems",
    period: "2024 – Present",
    current: true,
    note: "Java & C#, data structures, relational database design (Oracle & SQL Server), system analysis, networking, and Linux administration.",
  },
  {
    org: "PUC Institute of Foreign Languages",
    short: "PUC",
    logo: "/logos/puc.png",
    role: "Diploma in Academic English",
    period: "2023 – 2025",
    current: false,
    note: "1,128-hour full-time programme: academic reading, structured writing, listening, and workplace communication.",
  },
];

export const EXPERIENCE = [
  {
    org: "Proseth Solutions Co., Ltd.",
    logo: "/logos/proseth.jpg",
    logoSize: { width: 899, height: 222 },
    /** Shown as the open file in the card's editor title bar. */
    file: "proseth.log",
    role: "IT Intern · Systems & Infrastructure Support",
    period: "05/2025 – 12/2025",
    location: "Phnom Penh, KH",
    highlights: [
      "Supported payment-integration infrastructure and transaction-monitoring workflows for Bakong-connected financial services",
      "Administered Linux servers, configuring Nginx reverse proxies and managing Docker containers for application hosting",
      "Maintained PostgreSQL databases: automated backups, query verification, and performance monitoring",
    ],
    tags: ["Linux", "Nginx", "Docker", "PostgreSQL", "Bakong"],
  },
  {
    org: "Korea Software HRD Center",
    logo: "/logos/kshrd.png",
    logoSize: { width: 728, height: 890 },
    file: "kshrd.log",
    role: "Full-Stack Software Engineering & AI · Advanced Course",
    period: "02/2026 – Present",
    location: "Phnom Penh, KH",
    highlights: [
      "Spring microservices: API Gateway, Service Discovery, OpenFeign, Config Server, Circuit Breaker, and distributed tracing",
      "Event-driven messaging with Kafka and RabbitMQ, plus WebSocket real-time features",
      "Local AI engineering: Ollama & vLLM serving, LangChain, LlamaIndex, Spring AI, RAG evaluation, and agent tool-calling",
      "Native Android with Kotlin, Jetpack Compose, and MVVM; Docker Compose deployments",
    ],
    tags: ["Spring Cloud", "Kafka", "Spring AI", "Android"],
  },
];

export const LANGUAGES = [
  { name: "Khmer", level: "Native", percent: 100 },
  { name: "English", level: "Working proficiency", percent: 80 },
  { name: "Korean", level: "Basic", percent: 30 },
];

export const AI_ARCHITECTURE = [
  {
    id: "ollama",
    title: "Local LLMs & RAG",
    summary: "Ollama-served models, RAG pipelines, and schema-validated tool-calling that keep data on your own hardware.",
  },
  {
    id: "spring-cloud",
    title: "Spring Cloud / Microservices",
    summary: "Gateways, discovery, circuit breakers, and OAuth2-secured services that scale independently.",
  },
  {
    id: "messaging",
    title: "Event-Driven Messaging",
    summary: "Kafka and RabbitMQ for decoupled, resilient services that communicate through events.",
  },
] as const;

export const CORE_SKILLS = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "JPA / Hibernate",
  "Microservices",
  "REST APIs",
  "PostgreSQL",
  "Kafka",
  "RabbitMQ",
  "Keycloak",
  "JWT / OAuth2",
  "Docker",
  "AWS",
  "Nginx",
  "GitHub Actions",
  "Linux / Bash",
  "Ollama",
  "FastAPI",
  "Kotlin / Compose",
  "Git",
  "Kubernetes",
  "Jenkins",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "React",
  "Next.js",
];

/** Rendered as app-icon tiles in the capabilities bar. */
export const STACK = ["Java", "Spring", "PostgreSQL", "Docker", "Linux", "Git"] as const;

/** Tool tiles in the About sheet: what each one is used for, in plain words. */
/** Tools shown as app-icon tiles; `logo` is a full-colour file in /public, otherwise a drawn icon is used. */
export const TOOLS: { name: string; use: string; logo?: string }[] = [
  { name: "Java", use: "Main language", logo: "/java.png" },
  { name: "Spring", use: "REST APIs and microservices", logo: "/spring.png" },
  { name: "PostgreSQL", use: "Schemas, transactions, pgvector", logo: "/postgresql.png" },
  { name: "Docker", use: "Containers and Compose deploys", logo: "/docker.png" },
  { name: "Kafka", use: "Event-driven messaging" },
  { name: "Keycloak", use: "OAuth2, OIDC and MFA", logo: "/keycloak.png" },
  { name: "Ollama", use: "Local LLMs and RAG", logo: "/ollama-logo.svg" },
  { name: "Linux / Bash", use: "Servers, Nginx, scripting", logo: "/linux.png" },
];

/** Skills grouped by area for the About sheet. */
export type SkillGroup = {
  id: "backend" | "microservices" | "data" | "devops" | "ai" | "frontend";
  area: string;
  /** One plain line on what the group is for. */
  blurb: string;
  items: string[];
};

/** Skills in the six areas used on the CV. Each item's icon and brand colour live in components/poster/skill-icons.ts. */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "backend",
    area: "Backend & Architecture",
    blurb: "Secure REST services in Java and Spring",
    items: ["Java", "Spring Boot", "Spring Security", "JPA / Hibernate", "REST APIs", "MyBatis", "Maven"],
  },
  {
    id: "microservices",
    area: "Microservices & Messaging",
    blurb: "Services that talk through gateways and events",
    items: ["Spring Cloud", "API Gateway", "Kafka", "RabbitMQ", "WebSocket"],
  },
  {
    id: "data",
    area: "Databases & Security",
    blurb: "Data modelling, transactions and sign-in",
    items: ["PostgreSQL", "pgvector", "SQL & data modelling", "Keycloak", "OAuth2 / OIDC", "JWT"],
  },
  {
    id: "devops",
    area: "DevOps & Deployment",
    blurb: "Containers, servers and CI/CD pipelines",
    items: ["Docker", "Kubernetes", "Linux (Ubuntu)", "Nginx", "Git", "GitHub Actions", "Jenkins", "AWS"],
  },
  {
    id: "ai",
    area: "AI & Agentic Engineering",
    blurb: "Local LLMs, RAG pipelines and agents",
    items: ["Ollama", "vLLM", "RAG pipelines", "LangChain", "LlamaIndex", "Hugging Face", "Agent tool-calling", "Python", "FastAPI"],
  },
  {
    id: "frontend",
    area: "Frontend & Mobile",
    blurb: "Web interfaces and native Android apps",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "Tailwind CSS", "React", "Next.js", "Kotlin", "Jetpack Compose"],
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  /** Short uppercase tag shown beside the card number. */
  category: string;
  description: string;
  /** Where the project came from, e.g. a programme or team context. */
  context?: string;
  /** Case-study bullets: my own work on a team project. */
  contributions?: string[];
  /** Case-study bullets: how the system is put together. */
  architecture?: string[];
  /** Case-study bullets: persistence, transactions, and API surface. */
  dataApi?: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  /** Fill in with a public repo / live demo and the card renders the link. */
  repoUrl?: string;
  demoUrl?: string;
  /** Set while the project is still being built; the card and case study show an "In development" badge. */
  inDevelopment?: boolean;
};

/** The first entry is rendered as the full-width featured card. */
export const PROJECTS: Project[] = [
  {
    id: "insighthub",
    title: "InsightHub",
    subtitle: "AI-Powered Learning Assistant",
    category: "AI Learning",
    context: "Final Project · KSHRD 14th Generation",
    description:
      "Private B2B AI learning platform for schools that turns lecture material—PPTX, PDF, Word, audio, and video/YouTube—into cited summaries, quizzes, flashcards, and a multilingual AI tutor, powered by a fully local RAG pipeline across web and Android clients.",
    contributions: [
      "Architected the multi-module Spring Boot backend and its Keycloak (OAuth2/OIDC, JWT) security: MFA/2-step verification, password policies, and audit logs",
      "Engineered the Admin Dashboard frontend (Next.js/TypeScript) and backend APIs, including bulk Excel student import with validation, preview, and automated welcome emails",
      "Engineered the local RAG pipeline (FastAPI + Ollama) on PostgreSQL/pgvector, with strict classroom/workspace scope filtering and slide, page, and timestamp source citations",
    ],
    tech: ["Java", "Spring Boot", "Keycloak", "PostgreSQL / pgvector", "FastAPI", "Ollama", "Next.js", "Android"],
    image: "/projects/InsightHub.png",
    imageAlt: "InsightHub at a glance: the web app on a laptop, the Android app on a phone, the AI tutor answering with slide, page and timestamp citations, and the lecture file types it reads",
    demoUrl: "https://insighthub.kshrd.app",
  },
  {
    id: "snappos",
    title: "SnapPOS",
    subtitle: "Retail POS engine & KHQR payments",
    description:
      "Multi-branch point-of-sale and inventory platform with real-time stock control, Bakong KHQR payments, role-based security, and SnapTrack—a mobile PWA for branch stock transfers and supplier receiving. I led the backend architecture.",
    category: "Retail POS",
    architecture: [
      "Layered Spring Boot service (controller → service → repository) behind a Next.js + Tailwind cashier client",
      "Multi-branch model with role-based security for cashiers and managers",
      "SnapTrack PWA for branch-to-branch stock transfers and supplier receiving",
      "Dockerized services for repeatable local and server deployments",
    ],
    dataApi: [
      "PostgreSQL inventory with ACID transactions and pessimistic locking on hot stock",
      "Real-time stock control across branches",
      "Bakong/KHQR payment payload generation with webhook verification",
    ],
    tech: ["Spring Boot", "PostgreSQL", "Docker", "Next.js", "Tailwind CSS"],
    image: "/projects/snappos.png",
    imageAlt: "SnapPOS at a glance: the cashier screen on a laptop, the SnapTrack stock-transfer app on a phone, a KHQR payment ticket and three branch shops",
  },
  {
    id: "cortex",
    title: "Cortex Platform",
    subtitle: "EdTech community & AI study assistant",
    description:
      "Full-stack EdTech learning community where students ask technical questions, collaborate through real-time group chat and video calls, and get help from a conversational AI study assistant.",
    category: "EdTech",
    architecture: [
      "Spring Boot REST backend consumed by a Next.js client",
      "Real-time group chat and video calls for study groups",
      "Conversational AI study assistant built into the learning flow",
      "Containerized with Docker",
    ],
    dataApi: [
      "PostgreSQL with connection pooling",
      "Curriculum indexing and structured knowledge navigation",
      "Course-material search endpoints",
    ],
    tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Next.js"],
    image: "/projects/cortex.png",
    imageAlt: "Cortex at a glance: the web app on a laptop, Cortex Copilot explaining Spring Boot and Java on a phone, and a study-group video call",
  },
  {
    id: "gamehub",
    title: "GameHub",
    subtitle: "Video game discovery & catalog",
    description:
      "Game discovery app with a React client consuming a custom Spring Boot REST API for genres, catalog search, and game details.",
    category: "Catalog",
    architecture: [
      "React + TypeScript client decoupled from a custom Spring Boot REST API",
      "Tailwind CSS UI for browsing genres, search results, and game details",
    ],
    dataApi: [
      "REST endpoints for genres, catalog search, and game details",
      "Genre filtering and sorting by relevance, release date, and rating",
    ],
    tech: ["React", "TypeScript", "Spring Boot", "REST API", "Tailwind CSS"],
    image: "/projects/gamehub.png",
    imageAlt: "GameHub at a glance: the game catalog on a laptop, genre filters and sort options, a search bar and a game details card",
  },
  {
    id: "rokkangea",
    title: "Rok Kangea",
    subtitle: "Job recruitment platform for Cambodia",
    category: "Recruitment",
    context: "SETEC Institute · Year III project",
    inDevelopment: true,
    description:
      "Web and mobile hiring platform that connects job seekers and employers in Cambodia, with an AI match score on every job, Google Meet interviews booked from recruiters' calendars, real-time chat, and Kangea AI, a chat assistant that searches open jobs in everyday language.",
    architecture: [
      "One REST and WebSocket API shared by the web app and the mobile app",
      "Keycloak realm with OIDC login, Google and GitHub sign-in, and Candidate, Recruiter and Admin roles",
      "A Google integration service for Calendar and Meet: free-slot checks, Meet links and encrypted tokens",
      "Event-driven processing with Kafka or RabbitMQ for notifications, search indexing and calendar sync",
    ],
    dataApi: [
      "Full-text search index for filtered job search, plus a vector index for match scores and Kangea AI",
      "Applicant pipeline with custom stages, scorecards and an activity log of every change",
      "Resumes, logos and recordings in MinIO/S3, served through presigned URLs",
      "Notifications through Firebase FCM, email and a Telegram bot, and KHQR payments for employer plans",
    ],
    tech: ["Keycloak", "WebSockets", "Google Meet API", "Kafka", "Firebase FCM", "RAG", "KHQR"],
    image: "/projects/rokkangea-web.webp",
    imageAlt: "Rok Kangea design: job search with AI match scores and the Kangea AI chat on a laptop, and the mobile home screen on a phone",
  },
];

export const ACHIEVEMENTS = [
  { period: "2023 – 2025", title: "PUC English Diploma", detail: "English Communication" },
  { period: "2024 – Present", title: "SETEC MIS Degree", detail: "B.Sc. Management Information Systems" },
  { period: "2026", title: "KSHRD Trainee Scholarship", detail: "Software Development · 3 tracks" },
];


export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** Shown in handwriting, like the dates elsewhere on the sheet. */
  date: string;
  /** One short line on what it covers. */
  detail: string;
  /** Headline number, e.g. training hours; omitted when the certificate gives none. */
  hours?: string;
  /** Preview rendered from the PDF's first page. */
  image: string;
  pdf: string;
};

/** Certificates, newest first. PDFs live in /public/documents; previews in /public/certificates. */
export const CERTIFICATES: Certificate[] = [
  {
    id: "kshrd-advanced",
    title: "Advanced Course, 14th Generation",
    issuer: "Korea Software HRD Center",
    date: "Dec 2026",
    detail: "AI Engineering: Mastering Local LLMs, plus Advanced Spring & Native Android",
    hours: "630 hours",
    image: "/certificates/kshrd-advanced.webp",
    pdf: "/documents/Pheng_Mengheak_KSHRD_Advanced_Course_Certificate.pdf",
  },
  {
    id: "kshrd-basic",
    title: "Basic Course, Software Experts Training",
    issuer: "Korea Software HRD Center",
    date: "Jul 2026",
    detail: "Full-time course: lectures, lab research and practice, tests and projects",
    hours: "810 hours",
    image: "/certificates/kshrd-basic.webp",
    pdf: "/documents/Pheng_Mengheak_KSHRD_Basic_Course_Certificate.pdf",
  },
  {
    id: "kshrd-coding-challenge",
    title: "Coding Challenge 2026",
    issuer: "Korea Software HRD Center",
    date: "Apr 2026",
    detail: "Built the HRD Community Platform, a full-stack app, with my team in 36 hours (6 to 7 April 2026)",
    hours: "36-hour build",
    image: "/certificates/kshrd-coding-challenge.webp",
    pdf: "/documents/Pheng_Mengheak_KSHRD_Coding_Challenge_2026_Certificate.pdf",
  },
  {
    id: "kubernetes",
    title: "Kubernetes for Developers",
    issuer: "Proseth Informatics",
    date: "Oct 2025",
    detail: "Training course in deploying and running applications on Kubernetes",
    image: "/certificates/kubernetes.webp",
    pdf: "/documents/Mengheak Pheng_certificate_Kubernetes.pdf",
  },
  {
    id: "udemy-web-developer",
    title: "The Web Developer Bootcamp 2025",
    issuer: "Udemy, taught by Colt Steele",
    date: "Oct 2025",
    detail: "Full-stack web course: HTML, CSS, JavaScript, Node.js, Express and MongoDB, built up through projects",
    hours: "74 hours",
    image: "/certificates/udemy-web-developer.webp",
    pdf: "/documents/Pheng_Mengheak_Udemy_Web_Developer_Bootcamp_Certificate.pdf",
  },
  {
    id: "oracle-mysql",
    title: "MySQL Implementation Certified Associate",
    issuer: "Oracle University",
    date: "Jul 2025",
    detail: "Oracle Certified Associate: passed Oracle's proctored exam on installing, configuring and running MySQL",
    hours: "Oracle certified",
    image: "/certificates/oracle-mysql.webp",
    pdf: "/documents/Pheng_Mengheak_Oracle_MySQL_Implementation_Associate_Certificate.pdf",
  },
  {
    id: "puc-diploma",
    title: "Intensive English for Academic Purposes",
    issuer: "PUC Institute of Foreign Languages",
    date: "May 2025",
    detail: "Diploma: full-time English proficiency programme with final examinations",
    hours: "1,128 hours",
    image: "/certificates/puc-diploma.webp",
    pdf: "/documents/Pheng_Mengheak_PUC_Certificate.pdf",
  },
];
