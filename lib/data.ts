import {
  Activity,
  Code2,
  CreditCard,
  Cloud,
  Database,
  Github,
  GitBranch,
  Globe,
  Layers,
  Linkedin,
  Mail,
  Server,
  ShieldCheck,
} from "lucide-react";

import type {
  AchievementGroup,
  Competency,
  ContactChannel,
  HeroStat,
  PlatformCapability,
  ProcessStep,
  RoleAccess,
  StackGroup,
  TechCategory,
} from "./types";

export const brand = {
  name: "David Nyarko",
  title: "Senior Full-Stack Software Engineer",
  secondaryTitles: ["Backend Engineer", "Technical Architect", "Cloud Solutions Engineer"],
  tagline:
    "Building scalable SaaS platforms, enterprise APIs, and cloud-native applications that power modern businesses.",
  email: "davidnyarko101@gmail.com",
  site: "portfolio-delta-two-tcydxt7qpm.vercel.app",
  github: "github.com/DavidKofiNyarko",
  linkedin: "linkedin.com/in/davidnyarko",
  year: 2025,
};

export const heroStackGroups: StackGroup[] = [
  { label: "Frontend", items: ["React", "Next.js", "TypeScript"] },
  { label: "Backend", items: ["Golang", "Node.js", "NestJS"] },
  { label: "Database", items: ["PostgreSQL", "Supabase"] },
  { label: "Infrastructure", items: ["Docker", "Vercel", "Railway", "Render"] },
];

export const heroStats: HeroStat[] = [
  { value: "6+", label: "Years Experience" },
  { value: "12+", label: "Projects Delivered" },
  { value: "5+", label: "Cloud Deployments" },
  { value: "3", label: "Production APIs" },
];

export const engineeringPhilosophy: string[] = [
  "Architecture before code — design systems that scale from day one",
  "Clean, maintainable code that serves teams across time",
  "Documentation as a first-class engineering deliverable",
  "Security and observability built in, never bolted on",
];

export const professionalValues: { title: string; desc: string }[] = [
  {
    title: "Technical Excellence",
    desc: "Delivering production-grade software with enterprise-level quality standards.",
  },
  {
    title: "Stakeholder Transparency",
    desc: "Clear communication of technical decisions, timelines, and trade-offs.",
  },
  {
    title: "Continuous Delivery",
    desc: "Iterative, measurable progress that generates business value at every milestone.",
  },
  {
    title: "System Thinking",
    desc: "Holistic view of software — from data model to deployment pipeline.",
  },
  {
    title: "Ownership Culture",
    desc: "Taking full responsibility from requirements through post-deployment monitoring.",
  },
];

export const industriesServed: string[] = [
  "Media & Broadcasting",
  "Financial Services",
  "Healthcare",
  "Agriculture & Investment",
  "SaaS",
  "E-commerce",
];

export const missionStatement =
  "To architect and engineer software systems that remove operational friction, accelerate business growth, and create lasting technical value for organizations across every industry.";

export const competencies: Competency[] = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    items: [
      "React & Next.js architecture",
      "TypeScript system design",
      "Component library development",
      "Performance optimization",
      "Responsive UI systems",
    ],
  },
  {
    icon: Server,
    title: "Backend Engineering",
    items: [
      "Golang service development",
      "Node.js & NestJS APIs",
      "Microservice architecture",
      "REST API design",
      "Background job processing",
    ],
  },
  {
    icon: Layers,
    title: "System Architecture",
    items: [
      "Clean Architecture",
      "SOLID principles",
      "Repository pattern",
      "Domain-driven design",
      "API-first development",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    items: [
      "Docker containerization",
      "Vercel / Railway / Render",
      "CI/CD pipelines",
      "Environment management",
      "Zero-downtime deployments",
    ],
  },
  {
    icon: Database,
    title: "Database Engineering",
    items: [
      "PostgreSQL schema design",
      "Supabase integration",
      "Query optimization",
      "Data migration strategies",
      "Connection pooling",
    ],
  },
  {
    icon: CreditCard,
    title: "Payment Systems",
    items: [
      "Paystack integration",
      "Webhook verification",
      "Transaction management",
      "Idempotency patterns",
      "Reconciliation systems",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Authentication & Security",
    items: [
      "JWT implementation",
      "Role-based access control",
      "API key management",
      "Rate limiting",
      "OWASP compliance",
    ],
  },
  {
    icon: GitBranch,
    title: "API Development",
    items: [
      "RESTful API design",
      "API versioning strategy",
      "OpenAPI / Swagger docs",
      "Rate limiting & throttling",
      "SDK development",
    ],
  },
  {
    icon: Activity,
    title: "DevOps & Monitoring",
    items: [
      "Log aggregation",
      "Health check endpoints",
      "Alerting pipelines",
      "Performance monitoring",
      "Incident response planning",
    ],
  },
];

export const techStack: TechCategory[] = [
  {
    title: "Frontend",
    accent: "blue",
    items: [
      { name: "React 18", desc: "Component architecture, hooks, state management" },
      { name: "Next.js 14", desc: "SSR, SSG, App Router, API routes" },
      { name: "TypeScript", desc: "Strict typing, interfaces, generics" },
      { name: "Tailwind CSS", desc: "Utility-first responsive design system" },
    ],
  },
  {
    title: "Backend",
    accent: "violet",
    items: [
      { name: "Golang", desc: "High-performance services, concurrency patterns" },
      { name: "Node.js", desc: "Runtime, event loop, async/await patterns" },
      { name: "NestJS", desc: "Modular architecture, decorators, DI container" },
      { name: "REST APIs", desc: "Resource design, versioning, documentation" },
    ],
  },
  {
    title: "Database",
    accent: "emerald",
    items: [
      { name: "PostgreSQL", desc: "Schema design, indexing, query optimization" },
      { name: "Supabase", desc: "Real-time, auth, storage, row-level security" },
      { name: "SQL", desc: "Complex queries, migrations, constraints" },
      { name: "ORM / Query Builders", desc: "TypeORM, Prisma, sqlx" },
    ],
  },
  {
    title: "Infrastructure",
    accent: "amber",
    items: [
      { name: "Docker", desc: "Containerization, multi-stage builds, Compose" },
      { name: "Vercel", desc: "Edge deployment, preview environments, serverless" },
      { name: "Railway", desc: "Managed containers, environment management" },
      { name: "Render", desc: "Web services, static sites, cron jobs" },
    ],
  },
  {
    title: "Auth & Security",
    accent: "red",
    items: [
      { name: "JWT", desc: "Token creation, validation, refresh strategies" },
      { name: "RBAC", desc: "Role hierarchies, permission matrices" },
      { name: "API Keys", desc: "Key generation, hashing, revocation" },
      { name: "Middleware Guards", desc: "Request validation, rate limiting" },
    ],
  },
  {
    title: "Integrations",
    accent: "cyan",
    items: [
      { name: "Paystack", desc: "Payment processing, webhooks, reconciliation" },
      { name: "Twilio", desc: "SMS delivery, OTP flows, status callbacks" },
      { name: "Resend", desc: "Transactional email, template management" },
      { name: "Webhooks", desc: "Signature verification, retry queues, logging" },
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "Discovery",
    desc: "Stakeholder interviews, requirements gathering, business constraint mapping, and use-case documentation to align on scope before a single line of code is written.",
  },
  {
    num: "02",
    title: "Planning",
    desc: "Sprint roadmap creation, dependency identification, risk assessment, and milestone definition with measurable deliverables at each phase.",
  },
  {
    num: "03",
    title: "Architecture",
    desc: "System design, service boundary definition, API contract specification, and technology selection grounded in long-term scalability and operational simplicity.",
  },
  {
    num: "04",
    title: "Database Design",
    desc: "Entity-relationship modeling, schema normalization, index strategy, migration planning, and data integrity constraint definition.",
  },
  {
    num: "05",
    title: "Development",
    desc: "Feature implementation following Clean Architecture patterns, code reviews, pair programming on complex modules, and continuous integration against the main branch.",
  },
  {
    num: "06",
    title: "Testing",
    desc: "Unit, integration, and end-to-end test coverage. Load testing for API endpoints. Security scanning and vulnerability assessment before staging promotion.",
  },
  {
    num: "07",
    title: "Deployment",
    desc: "Containerized, environment-parity deployments. Blue-green or rolling release strategies with automated rollback capabilities and deployment verification gates.",
  },
  {
    num: "08",
    title: "Monitoring",
    desc: "Health check endpoints, structured log aggregation, error alerting, and performance dashboards established from day one of production traffic.",
  },
  {
    num: "09",
    title: "Maintenance",
    desc: "Dependency updates, security patching, performance tuning, feature iteration, and ongoing technical documentation to keep the system production-ready.",
  },
];

export const architecturePrinciples: { title: string; body: string; tag: string }[] = [
  {
    title: "Clean Architecture",
    body: "Systems designed with strict separation between domain logic, application services, and infrastructure adapters. Business rules have zero dependency on frameworks, databases, or external APIs.",
    tag: "DESIGN",
  },
  {
    title: "SOLID Principles",
    body: "Every module follows Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion — ensuring code that is predictable to extend and safe to modify.",
    tag: "PRINCIPLES",
  },
  {
    title: "Repository Pattern",
    body: "Data access abstracted behind repository interfaces, enabling in-memory implementations for testing and seamless database migration without touching business logic.",
    tag: "DATA",
  },
  {
    title: "REST Maturity",
    body: "APIs designed to Richardson Maturity Level 2: proper HTTP verbs, resource-oriented URLs, standard status codes, and content negotiation — APIs clients can predict without reading documentation.",
    tag: "API",
  },
  {
    title: "Horizontal Scalability",
    body: "Stateless services, externalized session management, and database connection pooling enable scaling horizontally without architectural changes — from 100 to 100,000 requests per minute.",
    tag: "SCALABILITY",
  },
  {
    title: "Security by Design",
    body: "Authentication, authorization, input validation, and audit logging designed into the architecture from day one. Security is not retrofitted — it is a first-class design constraint.",
    tag: "SECURITY",
  },
  {
    title: "Maintainability",
    body: "Consistent naming conventions, structured logging, comprehensive API documentation, and deployment runbooks ensure any senior engineer can own the system within a single day of onboarding.",
    tag: "QUALITY",
  },
  {
    title: "Cloud Native",
    body: "Twelve-factor application methodology: environment-parity deployments, externalized configuration, ephemeral containers, and health-check endpoints compatible with any cloud orchestration platform.",
    tag: "CLOUD",
  },
];

export const deploymentTopology: string[] = [
  "React / Next.js Frontend",
  "CDN Edge Network (Vercel)",
  "REST API Layer (NestJS / Golang)",
  "Business Logic & Services",
  "PostgreSQL Database",
  "Cloud Infrastructure",
];

export const platformCapabilities: PlatformCapability[] = [
  {
    platform: "Vercel",
    accent: "blue",
    features: [
      "Edge network with global CDN",
      "Instant preview deployments on pull requests",
      "Serverless function support",
      "Built-in performance analytics",
    ],
  },
  {
    platform: "Railway",
    accent: "violet",
    features: [
      "Managed container deployments",
      "Automatic TLS certificate provisioning",
      "Private networking between services",
      "Managed PostgreSQL databases",
    ],
  },
  {
    platform: "Render",
    accent: "emerald",
    features: [
      "Web services and background workers",
      "Persistent disk for stateful applications",
      "Cron job scheduling",
      "Zero-downtime deploys",
    ],
  },
  {
    platform: "Docker",
    accent: "amber",
    features: [
      "Multi-stage builds for minimal images",
      "Docker Compose for local parity",
      "Environment-agnostic containers",
      "Automated vulnerability scanning",
    ],
  },
];

export const achievements: AchievementGroup[] = [
  {
    category: "Production Applications",
    items: [
      {
        label: "Omni Media Platform",
        detail: "Full-stack SaaS platform consolidating 4 legacy systems for a regional broadcaster",
      },
      {
        label: "AgriPath Investment Portal",
        detail: "End-to-end investor management platform serving 200+ investors across multiple farm portfolios",
      },
      {
        label: "Kent Community Hospital HMS",
        detail: "Healthcare management system replacing paper workflows across 3 clinical departments",
      },
    ],
  },
  {
    category: "Enterprise Software",
    items: [
      {
        label: "Omni Media API",
        detail: "Clean Architecture REST API with 40+ endpoints serving web, mobile, and third-party clients",
      },
      {
        label: "Role-Based Access Control",
        detail: "Multi-tenant RBAC system deployed across 4 production applications with hierarchical permissions",
      },
      {
        label: "Modular NestJS Architecture",
        detail: "Reusable service layer pattern implemented across 3 independent API services",
      },
    ],
  },
  {
    category: "Cloud Deployments",
    items: [
      {
        label: "Multi-Platform Deployment",
        detail: "Production deployments orchestrated across Vercel, Railway, and Render with environment parity",
      },
      {
        label: "Docker Containerization",
        detail: "All API services containerized with multi-stage builds and Docker Compose local environments",
      },
      {
        label: "Zero-Downtime Releases",
        detail: "Rolling deployment strategy with automated health checks and rollback capabilities",
      },
    ],
  },
  {
    category: "API & Integration Work",
    items: [
      {
        label: "Paystack Payment Engine",
        detail: "Standalone payment microservice handling secure processing, webhooks, and transaction management",
      },
      {
        label: "Buzz Notification Service",
        detail: "Multi-channel notification platform integrating Resend and Twilio with template management",
      },
      {
        label: "OpenAPI Documentation",
        detail: "Full Swagger specifications across all APIs enabling seamless third-party integration",
      },
    ],
  },
];

export const highlightStats = [
  { value: "6+", label: "Production Apps" },
  { value: "40+", label: "API Endpoints Built" },
  { value: "4", label: "Cloud Platforms" },
  { value: "3", label: "Payment Integrations" },
  { value: "6", label: "Industries Served" },
];

export const engagementTypes: string[] = [
  "Full-time senior engineering roles",
  "Fractional Technical Lead",
  "Contract development engagements",
  "Architecture consulting & reviews",
  "API design & documentation audits",
  "Team technical mentorship",
];

export const contactChannels: ContactChannel[] = [
  { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
  { icon: Github, label: "GitHub", value: brand.github, href: `https://${brand.github}` },
  { icon: Linkedin, label: "LinkedIn", value: brand.linkedin, href: `https://${brand.linkedin}` },
  { icon: Globe, label: "Portfolio", value: brand.site, href: `https://${brand.site}` },
];

export const rbacMatrix: RoleAccess[] = [
  { role: "Super Admin", perms: ["Full system access", "User management", "Platform config"] },
  { role: "Portfolio Manager", perms: ["Farm management", "Investor allocation", "Report generation"] },
  { role: "Investor", perms: ["Own portfolio view", "Statement downloads", "Farm updates"] },
  { role: "Auditor", perms: ["Read-only access", "Compliance exports", "Transaction history"] },
];
