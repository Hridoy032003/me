// Single source of truth for the site. Edit this file to change content.

// Production domain, used for canonical URLs, sitemap and structured data
// (hridoy.biz redirects to www, so these must use www)
export const siteUrl = "https://www.hridoy.biz";

export const profile = {
  name: "Hridoy Sarkar",
  role: "Full-Stack Developer",
  experienceYears: "1.5+",
  tagline: "I design and deliver scalable, production-ready web applications with React, Next.js and Node.js.",
  about:
    "Full-Stack Developer with 1.5+ years of production experience building scalable applications with TypeScript, React, Next.js, Node.js and PostgreSQL. I currently work with CrossEven on a US telehealth platform and with EnactOn Technologies, focusing on API development, performance optimisation, automated testing, third-party integrations and production debugging.",
  email: "hridoy03102003@gmail.com",
  location: "Surat, India",
  socials: {
    linkedin: "https://in.linkedin.com/in/hridoysarkar",
  },
};

export type Job = {
  role: string;
  company: string;
  period: string;
  location?: string;
  points: string[];
  stack: string[];
  // Headline results, shown as large figures (keep to three)
  metrics?: { value: string; label: string }[];
};

export const experience: Job[] = [
  {
    role: "Full Stack Engineer",
    company: "CrossEven",
    period: "May 2026 — Present",
    location: "USA (Remote)",
    points: [
      "Build and ship end-to-end features for a production telehealth platform serving 20k+ patients and providers across virtual consultations, scheduling and health-record workflows.",
      "Built type-safe API workflows with GraphQL, tRPC and TanStack Query, reducing unnecessary client-server round trips and improving data-load performance by 30%.",
      "Developed end-to-end and integration test suites with Playwright, increasing automated test coverage to 50% and improving regression detection across critical workflows.",
    ],
    stack: ["GraphQL", "tRPC", "TanStack Query", "Playwright"],
    metrics: [
      { value: "20k+", label: "Patients and providers" },
      { value: "30%", label: "Better data-load performance" },
      { value: "50%", label: "Automated test coverage" },
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "EnactOn Technologies Pvt. Ltd.",
    period: "June 2025 — Present",
    location: "Surat, India",
    points: [
      "Build and deliver production full-stack features with React, Next.js, Node.js, REST APIs and relational databases for applications serving 60k+ users.",
      "Optimised frontend rendering and backend services, reducing page-load and API response times by up to 80%.",
      "Shipped 20+ production features and resolved 30+ defects across frontend, backend, API and database layers through root-cause debugging.",
      "Integrated 10+ third-party APIs and services, supporting external data synchronisation and production workflows.",
    ],
    stack: ["React", "Next.js", "Node.js", "REST APIs"],
    metrics: [
      { value: "80%", label: "Up to this much faster loads and APIs" },
      { value: "20+", label: "Production features shipped" },
      { value: "10+", label: "Third-party integrations" },
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Memo Technolab LLP",
    period: "3-month engagement",
    points: [
      "Developed and maintained full-stack applications across API integrations, database design, feature development and production issue resolution.",
    ],
    stack: [],
  },
];

export const education = [
  {
    degree: "B.Tech in Information Technology",
    school: "Parul Institute of Engineering and Technology, Vadodara",
    period: "2021 — 2025",
  },
];

export const services = [
  { title: "Full-stack development", text: "End-to-end web apps with React, Next.js and Node.js, from database to interface.", tags: ["React", "Next.js", "Node.js", "TypeScript"] },
  { title: "Backend & APIs", text: "Scalable REST APIs, third-party integrations and payments built to grow with your product.", tags: ["REST", "GraphQL", "tRPC"] },
  { title: "SaaS & admin platforms", text: "Multi-tenant platforms, CMS and admin panels with role-based access control.", tags: ["Multi-tenant", "Role-based access", "CMS"] },
  { title: "Performance optimisation", text: "Faster rendering, cleaner code and fewer bugs in products that are already live.", tags: ["Rendering", "API response times", "Debugging", "Testing"] },
  { title: "SEO", text: "Technical SEO, page structure and content fixes that help people find your site on Google.", tags: ["Technical SEO", "On-page SEO", "Structured data"] },
  { title: "Meta ads & digital marketing", text: "Facebook and Instagram ad campaigns, with landing pages and tracking that show which ads bring leads.", tags: ["Facebook ads", "Instagram ads", "Landing pages", "Lead tracking"] },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "SQL"] },
  { group: "Frontend", items: ["React.js", "Next.js", "TanStack Query"] },
  { group: "Backend", items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "tRPC"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  { group: "Testing", items: ["Playwright", "Integration Testing", "End-to-End Testing"] },
  { group: "DevOps", items: ["Docker", "GitHub Actions", "CI/CD", "Linux", "Vercel"] },
  { group: "Marketing", items: ["Meta Ads", "SEO", "Landing Pages", "Conversion Tracking"] },
  { group: "Tools", items: ["Git", "GitHub", "Postman", "Sentry", "Firebase Analytics", "Supabase"] },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  year?: string;
  role: string;
  live?: string;
  // Public product domain, if the project has its own besides the hridoy.biz one
  product?: string;
  repo?: string;
  // Solid cover colour used until you add a screenshot
  color: string;
  // Optional: path under /public, e.g. "/projects/my-site.png"
  image?: string;
  highlights: string[];
};

// To add a project: copy one block, and put its screenshot in /public/projects
export const projects: Project[] = [
  {
    slug: "sonicflow",
    title: "SonicFlow",
    summary: "A published music sharing platform with 50+ users.",
    description:
      "A music sharing platform, live at sonicflows.app, where artists upload or record original music, listeners discover new tracks and communities grow around them. It has 50+ users.",
    tags: ["Next.js", "Tailwind CSS", "Redis", "50+ users"],
    role: "Side Project",
    live: "https://www.sonicflows.app/",
    color: "#9333ea",
    image: "/projects/sonicflow.png",
    highlights: [
      "Published on its own domain, with 50+ users",
      "In-browser recording and MP3, WAV or WebM uploads",
      "Real-time like counts powered by Redis, plus track comments",
      "Persistent audio player and dedicated artist profiles",
    ],
  },
  {
    slug: "omegley",
    title: "Omegley",
    summary: "Free random video, voice and text chat, live at omegley.in.",
    description:
      "A browser-based random chat product that matches two people for anonymous one-to-one video, voice and text conversations over WebRTC, with no sign-up or download needed to chat.",
    tags: ["Next.js", "WebRTC", "Real-time chat", "Peer-to-peer"],
    role: "Side Project",
    live: "https://rendomchat.hridoy.biz/",
    product: "https://www.omegley.in/",
    color: "#312e81",
    image: "/projects/omegley.png",
    highlights: [
      "Instant random matching with one click to skip",
      "Peer-to-peer video and voice with a built-in text chat",
      "No account needed to chat, and no recording of conversations",
      "Referral rewards for signed-up members",
    ],
  },
  {
    slug: "spendwise",
    title: "Spendwise",
    summary: "Ad performance forecasting for Google Ads, Meta Ads and CSV data.",
    description:
      "A side project that brings campaign history, near-term forecasts and accuracy checks together, so you can see what may be changing before deciding what to do with an ad budget.",
    tags: ["Side project", "SaaS", "Google Ads", "Meta Ads", "Forecasting"],
    role: "Side Project",
    live: "https://spandwise.hridoy.biz/",
    color: "#174c3c",
    image: "/projects/spendwise.png",
    highlights: [
      "Five-day forecasts for CPA, spend, conversions and ROAS, with ranges",
      "Backtests that compare forecasts against held-out history",
      "Data from Google Ads, Meta Ads or CSV import",
      "Workspaces with project-scoped roles and Google sign-in",
    ],
  },
  {
    slug: "startover",
    title: "StartOver",
    summary: "Marketing site for an independent design and development studio.",
    description:
      "A marketing website for a freelance design and development studio. It presents services, growth marketing, the working process, selected work and engagement options, and turns visitors into project enquiries.",
    tags: ["Marketing site", "Freelance", "Web design", "Lead generation"],
    role: "Side Project",
    live: "https://freelance.hridoy.biz/",
    color: "#04936a",
    image: "/projects/startover.png",
    highlights: [
      "Service pages covering design, development and growth marketing",
      "A clear four-step process from discovery to launch",
      "Selected work and three ways to engage",
      "Project enquiry form for new leads",
    ],
  },
  {
    slug: "freelance-crm",
    title: "Freelance CRM",
    summary: "A lightweight CRM for solo freelancers.",
    description:
      "A simple CRM built for solo freelancers to capture leads, manage clients and generate professional quotations from one workspace.",
    tags: ["Next.js", "CRM", "SaaS", "Freelance"],
    role: "Side Project",
    live: "https://freelanc-crm.hridoy.biz/",
    color: "#0f766e",
    image: "/projects/freelance-crm.png",
    highlights: [
      "Lead capture",
      "Client management",
      "Professional quotation generation",
      "Sign-in protected workspace",
    ],
  },
];

export const stats = [
  { label: "Years of experience", value: profile.experienceYears },
  { label: "Featured projects", value: String(projects.length) },
  { label: "Companies", value: String(experience.length) },
];
