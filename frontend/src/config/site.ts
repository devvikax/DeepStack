export const siteConfig = {
  availability: {
    isOpen: true,
    badgeText: "We're open to new projects",
    footerText: "Currently open to new projects",
    statusText: "Active & Available"
  },
  contact: {
    email: "hello@deepstack.tech",
    responseTime: "We respond within 24 hours on business days",
    calendlyUrl: "https://calendly.com/deepstack-tech/consult",
    githubUrl: "https://github.com/deepstackhq",
    linkedinUrl: "https://linkedin.com/company/deepstack-technologies",
    twitterUrl: "https://x.com/deepstack_tech"
  },
  founders: [
    {
      id: "vikas-patel",
      name: "Vikas Patel",
      title: "Co-Founder & Chief AI Officer",
      oneLiner: "I build AI systems that actually understand business context, not just benchmarks.",
      skills: ["Machine Learning", "LLMs", "Python", "LangChain", "System Design"],
      linkedin: "https://linkedin.com/in/vikas-patel-ai",
      yearsTogether: "Working together since 2022"
    },
    {
      id: "suryansh-singh",
      name: "Suryansh Singh",
      title: "Co-Founder & CTO",
      oneLiner: "My job is to make sure what we build today doesn't become technical debt tomorrow.",
      skills: ["Backend Architecture", "Node.js", "PostgreSQL", "Docker", "AWS"],
      linkedin: "https://linkedin.com/in/suryansh-singh-cto",
      yearsTogether: "Working together since 2022"
    },
    {
      id: "ayush-kashyap",
      name: "Ayush Kashyap",
      title: "Co-Founder & Head of Frontend Engineering",
      oneLiner: "Fast, accessible, and beautiful — I refuse to pick two.",
      skills: ["React", "Next.js", "TypeScript", "Performance", "Accessibility"],
      linkedin: "https://linkedin.com/in/ayush-kashyap-frontend",
      yearsTogether: "Working together since 2022"
    },
    {
      id: "shivam-jaiswal",
      name: "Shivam Jaiswal",
      title: "Co-Founder & Chief Design Officer",
      oneLiner: "Design is the first product decision. Everything downstream depends on getting it right.",
      skills: ["UI/UX Design", "Figma", "Design Systems", "Motion", "Brand"],
      linkedin: "https://linkedin.com/in/shivam-jaiswal-design",
      yearsTogether: "Working together since 2022"
    },
    {
      id: "sameer-kumar",
      name: "Sameer Kumar",
      title: "Co-Founder & COO",
      oneLiner: "I turn project chaos into repeatable delivery systems.",
      skills: ["Operations", "Client Relations", "Agile", "Product Strategy", "Business Development"],
      linkedin: "https://linkedin.com/in/sameer-kumar-ops",
      yearsTogether: "Working together since 2022"
    }
  ],
  services: [
    {
      id: 1,
      name: "Business Website Development",
      category: "web",
      iconName: "Globe",
      description: "Custom-designed, SEO-optimized websites that convert visitors into customers.",
      deliverable: "Responsive site + CMS + analytics",
      mostRequested: false
    },
    {
      id: 2,
      name: "E-Commerce Development",
      category: "web",
      iconName: "ShoppingBag",
      description: "End-to-end stores with payment integration, inventory, and conversion-optimized UX.",
      deliverable: "Shopify / custom build + payment gateway",
      mostRequested: false
    },
    {
      id: 3,
      name: "SaaS Product Development",
      category: "saas",
      iconName: "Layers",
      description: "Full-cycle SaaS: from product strategy and design to multi-tenant architecture and launch.",
      deliverable: "MVP → production SaaS",
      mostRequested: true
    },
    {
      id: 4,
      name: "AI Solutions",
      category: "ai",
      iconName: "Brain",
      description: "Custom AI features: chatbots, recommendation engines, document intelligence, and LLM integrations.",
      deliverable: "Deployed AI feature or standalone AI product",
      mostRequested: true
    },
    {
      id: 5,
      name: "Automation Systems",
      category: "automation",
      iconName: "Zap",
      description: "Business process automation using AI pipelines, RPA, and API integrations.",
      deliverable: "Automated workflow reducing manual ops",
      mostRequested: false
    },
    {
      id: 6,
      name: "Cloud Deployment & DevOps",
      category: "automation",
      iconName: "Cloud",
      description: "CI/CD pipelines, containerized deployments, infrastructure-as-code, and uptime monitoring.",
      deliverable: "Production-ready cloud infrastructure",
      mostRequested: false
    },
    {
      id: 7,
      name: "Hosting & Maintenance",
      category: "web",
      iconName: "Server",
      description: "Managed hosting, performance monitoring, security patches, and ongoing feature support.",
      deliverable: "SLA-backed monthly maintenance plan",
      mostRequested: false
    },
    {
      id: 8,
      name: "Cybersecurity Services",
      category: "saas",
      iconName: "Shield",
      description: "Security audits, penetration testing, OWASP compliance, and secure architecture reviews.",
      deliverable: "Security report + remediation plan",
      mostRequested: false
    },
    {
      id: 9,
      name: "MERN Stack Development",
      category: "web",
      iconName: "Code",
      description: "Full-stack web applications using MongoDB, Express, React, and Node.js.",
      deliverable: "Scalable full-stack web app",
      mostRequested: false
    }
  ],
  projects: [
    {
      slug: "playsphere-ai",
      name: "PlaySphere AI",
      tagline: "An AI-powered gaming companion platform that personalizes recommendations, tracks stats, and connects players.",
      status: "Beta",
      tech: ["Next.js", "FastAPI", "PostgreSQL", "Gemini API", "Redis", "Vercel"],
      impact: "Personalized game recommendations with <200ms response time across 1,000+ beta users.",
      role: "Full product — concept, design, engineering, deployment.",
      category: "ai"
    },
    {
      slug: "dataforge",
      name: "DataForge",
      tagline: "A no-code data pipeline builder that lets non-technical teams clean, transform, and visualize data without SQL.",
      status: "In Development",
      tech: ["React", "Node.js", "MongoDB", "Python", "Docker", "AWS"],
      impact: "Target: cut data prep time by 60% for SMB analytics teams.",
      role: "Full product — UX architecture and frontend engineering.",
      category: "saas"
    },
    {
      slug: "ai-knowledge-assistant",
      name: "AI Knowledge Assistant",
      tagline: "An LLM-powered internal knowledge base assistant that answers employee questions from company documents in real time.",
      status: "Live",
      tech: ["LangChain", "OpenAI", "Supabase", "FastAPI", "React", "Railway"],
      impact: "Deployed for 2 clients; reduced internal support tickets by 45%.",
      role: "Full product — design through production deployment.",
      category: "ai"
    },
    {
      slug: "stealth-product",
      name: "[Stealth Product — NDA]",
      tagline: "A B2B SaaS platform in the FinTech space. Details available under NDA.",
      status: "In Development",
      tech: ["React", "Node.js", "PostgreSQL", "Docker", "AWS", "OAuth"],
      impact: "Quantified results and details redacted due to non-disclosure agreement.",
      role: "Full product development under strict NDA compliance.",
      category: "saas"
    }
  ],
  techStack: [
    {
      category: "Frontend",
      items: [
        { name: "React", tooltip: "Our default view library for dynamic web UIs." },
        { name: "Next.js", tooltip: "Used for production UIs. Rationale: default to Next.js over CRA because of its ISR capabilities and built-in API routes — critical for SaaS dashboards." },
        { name: "TypeScript", tooltip: "Provides strict type safety, which prevents 95% of common runtime errors." },
        { name: "Tailwind CSS", tooltip: "Used for rapid utility-first styling with design system token consistency." }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", tooltip: "For scalable server-side systems." },
        { name: "Express", tooltip: "Standard lightweight router for Node REST UIs." },
        { name: "FastAPI", tooltip: "Our default Python framework due to its automatic OpenAPI docs and type validations." },
        { name: "Python", tooltip: "Used for data pipelines, AI pipelines, and mathematical tasks." }
      ]
    },
    {
      category: "Databases",
      items: [
        { name: "PostgreSQL", tooltip: "Our primary relational database choice. We use it for transactions and analytical queries." },
        { name: "MongoDB", tooltip: "Used for unstructured document stores, flexible catalog schemas, or quick logging." },
        { name: "Firebase", tooltip: "Ideal for fast prototyping, real-time syncing, and basic auth requirements." },
        { name: "Supabase", tooltip: "Open-source Firebase alternative we default to when SQL capabilities are required." },
        { name: "Redis", tooltip: "In-memory database for session store, rate limiting, and temporary caching." }
      ]
    },
    {
      category: "AI & ML",
      items: [
        { name: "OpenAI", tooltip: "State-of-the-art LLMs for reasoning, text processing, and function calling." },
        { name: "Gemini", tooltip: "For multimodal reasoning and large-context inputs." },
        { name: "LangChain", tooltip: "A framework to chain prompts, LLMs, and memory structures." },
        { name: "HuggingFace", tooltip: "For hosting open models, embedding models, and pipeline configurations." }
      ]
    },
    {
      category: "Infrastructure",
      items: [
        { name: "Docker", tooltip: "Containerization tool to guarantee 'works on my machine' locally and in production." },
        { name: "AWS", tooltip: "For enterprise hosting, S3 storage, and serverless Lambda configurations." },
        { name: "Vercel", tooltip: "Zero-config deployment platform with automated CDN distribution." },
        { name: "Railway", tooltip: "For quick microservice deployments with automatic database provisioning." },
        { name: "GitHub Actions", tooltip: "CI/CD configurations for automated unit testing and formatting checks." },
        { name: "Nginx", tooltip: "Reverse proxy server, SSL configuration, and custom load balancer." }
      ]
    }
  ],
  process: [
    {
      id: "01",
      name: "Discovery",
      deliverable: "A 60-minute scoping call, requirements doc, and project scope agreement",
      duration: "1–2 days"
    },
    {
      id: "02",
      name: "Planning",
      deliverable: "Technical architecture document, sprint plan, and timeline",
      duration: "3–5 days"
    },
    {
      id: "03",
      name: "Design",
      deliverable: "Figma prototypes with 2 revision rounds before dev begins",
      duration: "1–2 weeks"
    },
    {
      id: "04",
      name: "Development",
      deliverable: "Weekly demo calls, staging environment access, Slack updates",
      duration: "3–6 weeks"
    },
    {
      id: "05",
      name: "Testing",
      deliverable: "QA report, cross-browser and device testing, performance audit",
      duration: "3–5 days"
    },
    {
      id: "06",
      name: "Deployment",
      deliverable: "Live launch checklist, domain/DNS setup, monitoring configured",
      duration: "1–2 days"
    },
    {
      id: "07",
      name: "Support",
      deliverable: "30-day free post-launch support, then monthly maintenance available",
      duration: "Ongoing"
    }
  ],
  stats: [
    { value: "10+", label: "Projects delivered", description: "Across 3 countries" },
    { value: "100%", label: "Client satisfaction", description: "Retention to date" },
    { value: "6 wks", label: "Avg. delivery time", description: "MVP to production" },
    { value: "5", label: "Founders", description: "With complementary expertise" }
  ],
  testimonials: [
    {
      quote: "DeepStack delivered our SaaS MVP two weeks ahead of schedule. The codebase was incredibly clean and their AI integration works flawlessly.",
      clientName: "Rohan Sharma",
      clientTitle: "Founder, PlaySphere AI",
      rating: 5
    },
    {
      quote: "The team operates like product owners, not just contractors. They challenged our scope assumptions and built a much simpler, higher-converting product.",
      clientName: "Sarah Chen",
      clientTitle: "Director of Innovation, FinFlow",
      rating: 5
    }
  ],
  whyChoseDetails: {
    "Next.js": "We default to Next.js over CRA because of its ISR (Incremental Static Regeneration) capabilities and built-in API routes — critical for SaaS dashboards.",
    "PostgreSQL": "We choose PostgreSQL for robust transactional security, excellent JSON support, and vector search expansions (pgvector) for AI tasks.",
    "FastAPI": "FastAPI enables type-safe Python API endpoints that align perfectly with ML frameworks and run asynchronous request handlers at scale."
  }
};
