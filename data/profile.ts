export const profile = {
  name: "Praise Daniel",
  alias: "Dwonder / dwonder5",
  title: "Software Engineer",
  headline: "Platforms, Not Pages.",
  summary:
    "I'm a Nigerian software engineer who builds full-stack and backend systems for real operations: ordering and payments, streaming, review workflows, admin dashboards, APIs and AI integrations. I take a product from idea to architecture, build, deployment and improvement.",
  location: "Nigeria",
  email: "danes0463@gmail.com",
  phone: "09162146467",
  github: "https://github.com/ghostfire12-arch",
  availability: "Open to freelance builds, product work, system recovery and AI integration",
  metrics: [
    { value: "6+", label: "Production systems" },
    { value: "5", label: "Core industries" },
    { value: "30+", label: "Backend files per major platform" },
    { value: "100%", label: "Client-owned systems" }
  ]
};

export const stackMarquee = [
  "PHP",
  "Laravel",
  "Node.js",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "MySQL",
  "PostgreSQL",
  "Flutter",
  "FFmpeg",
  "HLS",
  "Docker",
  "Linux",
  "Git"
];

export const projects = [
  {
    name: "QC Studio",
    type: "Video & Text Quality Control Platform",
    status: "Flagship System",
    href: "https://httnmagazineorder.org/qc-platform",
    preview: "/project-previews/qc-studio.png",
    summary:
      "A production-grade review platform for media teams: multi-role auth, timestamp comments, FFmpeg/HLS processing, Bunny CDN delivery, REST APIs, chunked uploads, and an AI assistant powered through a secure PHP proxy.",
    impact:
      "Turns chaotic media review into a controlled approval workflow for creators, reviewers, supervisors, and directors.",
    stack: ["PHP 8", "MySQL", "HLS.js", "FFmpeg", "Bunny CDN", "Groq AI", "REST API", "RBAC"],
    architecture: ["Creator upload", "Transcode queue", "CDN delivery", "Review timeline", "Supervisor approval", "Director sign-off"],
    color: "teal"
  },
  {
    name: "LMMS TV / falf.tv",
    type: "Health Streaming Television Platform",
    status: "Media Platform",
    href: "https://falf.tv/",
    preview: "/project-previews/falf-tv.png",
    summary:
      "A full OTT-style streaming site for multiple organizational arms with health programmes, multilingual video versions, live stream priority logic, schedules, donation flow, testimony modules, and admin content control.",
    impact:
      "Gives a health media organization its own owned streaming infrastructure instead of depending entirely on generic video platforms.",
    stack: ["PHP", "MySQL", "HLS.js", "REST API", "Live stream", "Schedule engine", "Admin CMS"],
    architecture: ["Program library", "Language versions", "Live priority", "Schedule engine", "Public player", "Admin dashboard"],
    color: "amber"
  },
  {
    name: "HTTN Magazine Distribution",
    type: "Ministry Ordering & Notification System",
    status: "Workflow Platform",
    href: "https://httnmagazineorder.org/",
    preview: "/project-previews/httn.png",
    summary:
      "A zone-based magazine ordering and approval system with KingsChat OAuth, zonal pastor notifications, rep approval workflows, order tracking, and manager dashboards.",
    impact:
      "Transforms a manual ministry distribution process into a traceable, role-aware operating system.",
    stack: ["PHP", "MySQL", "KingsChat API", "OAuth", "Approval workflow", "Notifications"],
    architecture: ["Rep request", "Zone lookup", "Pastor notification", "Approval state", "Order tracking", "Manager dashboard"],
    color: "violet"
  },
  {
    name: "PremierCare Diagnostics",
    type: "Medical Admin System Rebuild",
    status: "Recovery Build",
    href: "https://premiercarediagnostics.com/",
    preview: "/project-previews/premiercare.png",
    summary:
      "A complete admin backend recovery for a diagnostics site: patients, bookings, doctors, services, blog publishing, HMO management, packages, appointments, and testimonials.",
    impact:
      "Restored a broken healthcare backend into an operational business system with structured content and booking control.",
    stack: ["PHP", "MySQL", "TinyMCE", "Quill", "CRUD", "Medical workflows"],
    architecture: ["Patient records", "Service catalog", "Booking flow", "Doctor profiles", "Content editor", "Admin controls"],
    color: "sky"
  },
  {
    name: "Rhapsody Order Portal",
    type: "Publication Ordering & Payments Platform",
    status: "Business App",
    summary:
      "A digital ordering platform built around publication ordering, customer management, payment workflows and administrative operations.",
    impact:
      "Moves ordering, payment checks and fulfilment into one place that staff and customers both use.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "APIs"],
    architecture: ["Customer account", "Order", "Payment", "Verification", "Admin fulfilment"],
    color: "teal"
  },
  {
    name: "WorkEthics",
    type: "Workplace Ethics Platform",
    status: "Business App",
    summary:
      "A digital platform built around workplace ethics, organizational workflows and day-to-day business functionality, with user management behind it.",
    impact: "Gives an organization one system for its people and its processes.",
    stack: ["Web technologies", "Database systems", "APIs"],
    architecture: ["User accounts", "Workflows", "Business rules", "Administration"],
    color: "sky"
  },
  {
    name: "Logistics & Transportation Systems",
    type: "Operations Software",
    status: "Exploration",
    summary:
      "Digital solutions for transportation, logistics, vehicle services and the operational workflows around them.",
    impact: "Explores how booking, service management and operations can run from a single system.",
    stack: ["Service management", "Business operations", "Web and mobile"],
    architecture: ["Request", "Dispatch", "Service", "Operations view"],
    color: "amber"
  },
  {
    name: "Pre-Order Commerce Platform",
    type: "Custom Commerce System",
    status: "Business App",
    summary:
      "A luxury pre-order commerce experience with product browsing, Paystack payment integration, order tracking, and client-specific visual direction.",
    impact:
      "Gives import and specialty retail businesses a tailored alternative to generic storefront constraints.",
    stack: ["PHP", "MySQL", "Paystack", "Order tracking", "Responsive UI"],
    architecture: ["Catalog", "Pre-order form", "Payment gateway", "Order status", "Admin fulfilment"],
    color: "teal"
  }
];

export const capabilities = [
  {
    title: "Platform Architecture",
    level: "Advanced",
    copy:
      "File planning, auth boundaries, admin/public separation, REST contracts, workflow states, and deployable structures for real client systems.",
    signal: "System-first thinking"
  },
  {
    title: "PHP/MySQL Backend Systems",
    level: "Advanced",
    copy:
      "Session auth, RBAC, prepared queries, multi-table schemas, CRUD engines, diagnostic SQL, and production recovery in procedural and OOP PHP.",
    signal: "Reliable server logic"
  },
  {
    title: "Admin Dashboards & Workflows",
    level: "Advanced",
    copy:
      "KPI cards, data tables, approval queues, supervisor overrides, live managers, content controls, and operational views.",
    signal: "Business control surfaces"
  },
  {
    title: "Media & Streaming Technology",
    level: "Advanced",
    copy:
      "HLS players, FFmpeg conversions, CDN delivery, multilingual video management, live stream priority, schedules, and chunked uploads.",
    signal: "Owned media infrastructure"
  },
  {
    title: "API & AI Integrations",
    level: "Intermediate+",
    copy:
      "KingsChat OAuth, Paystack payments, Bunny CDN, Groq-powered assistants, secure PHP proxy patterns, and client-facing AI features.",
    signal: "Modern platform extension"
  },
  {
    title: "Payments & Ordering",
    level: "Advanced",
    copy:
      "Product ordering, payment flows, payment verification, order management and recurring-order concepts for businesses that take money online.",
    signal: "Revenue workflows"
  },
  {
    title: "Mobile with Flutter",
    level: "Intermediate",
    copy:
      "Cross-platform mobile apps in Flutter and Dart, connected to the same backends and APIs as the web products.",
    signal: "One product, every screen"
  },
  {
    title: "Frontend Product UI",
    level: "Intermediate+",
    copy:
      "Dark product interfaces, responsive dashboards, OTT layouts, design tokens, mobile navigation, and polished client presentation.",
    signal: "Utility with taste"
  }
];

export const services = [
  {
    title: "Custom Platform Build",
    price: "₦800K - ₦3M+",
    copy: "Full frontend, admin backend, database, role system, APIs, and deployment for organizations with complex workflows.",
    includes: ["Discovery architecture", "Database schema", "Admin dashboard", "Public interface", "Deployment"]
  },
  {
    title: "Streaming / Media Platform",
    price: "₦1.5M - ₦5M",
    copy: "Owned video platforms for ministries, health channels, content houses, and niche broadcasters.",
    includes: ["HLS player", "CDN integration", "Programme CMS", "Schedule engine", "Analytics-ready structure"]
  },
  {
    title: "AI Feature Integration",
    price: "₦150K - ₦500K",
    copy: "Add AI chat, analysis, support, or content tools to an existing PHP/MySQL platform through secure server-side integration.",
    includes: ["AI proxy", "Prompt design", "UI widget", "Context wiring", "Usage guardrails"]
  },
  {
    title: "System Recovery Sprint",
    price: "₦50K - ₦300K",
    copy: "Emergency debugging for broken PHP/MySQL systems, failed admins, API errors, hosting issues, and production regressions.",
    includes: ["Fault isolation", "Database checks", "Server diagnosis", "Patch delivery", "Recovery notes"]
  }
];

export const industries = [
  "Faith & ministry platforms",
  "Health streaming and diagnostics",
  "Creative production workflows",
  "Magazine and content distribution",
  "Commerce and pre-order systems",
  "AI-enhanced PHP products"
];

export const stackGroups = [
  {
    title: "Languages",
    items: ["PHP", "JavaScript", "TypeScript", "Python", "Dart", "C++"]
  },
  {
    title: "Frontend",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "Bootstrap"]
  },
  {
    title: "Backend and data",
    items: ["PHP", "Laravel", "Node.js", "REST APIs", "Authentication", "MySQL", "PostgreSQL", "SQLite"]
  },
  {
    title: "Mobile",
    items: ["Flutter", "Dart"]
  },
  {
    title: "Media",
    items: ["FFmpeg", "HLS", "Video processing", "CDN", "Streaming infrastructure"]
  },
  {
    title: "Infrastructure",
    items: ["Git", "GitHub", "Linux", "cPanel", "VPS", "Docker"]
  },
  {
    title: "AI and automation",
    items: ["AI APIs", "AI integrations", "Automation", "Developer tools"]
  }
];

export const testimonials = [
  {
    quote:
      "Praise turns vague operational problems into working platforms. He thinks in roles, workflows, databases, and business outcomes.",
    name: "Client Placeholder",
    role: "Media Operations Lead"
  },
  {
    quote:
      "The value is not just the interface. It is the backend control, recovery discipline, and the way the system matches how our team works.",
    name: "Client Placeholder",
    role: "Healthcare Administrator"
  },
  {
    quote:
      "He built what we could not buy: a custom workflow platform that fit our organization instead of forcing us into a template.",
    name: "Client Placeholder",
    role: "Ministry Project Owner"
  }
];
