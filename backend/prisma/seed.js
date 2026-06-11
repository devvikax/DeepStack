const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const pg = require('pg');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '..', '.env') });

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Start seeding database...');

  // 1. Create Default Admin
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'deepstack2026!';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.admin.upsert({
    where: { username: adminUsername },
    update: { passwordHash },
    create: {
      username: adminUsername,
      passwordHash,
    },
  });
  console.log(`👤 Seeded admin user: ${admin.username} (Password: ${adminPassword})`);

  // 2. Seed Site Settings
  const settings = await prisma.siteSettings.upsert({
    where: { id: 'global' },
    update: {},
    create: {
      id: 'global',
      heroTitle: 'We Build AI-Powered Software That Works in the Real World',
      heroSub: 'DeepStack Technologies is a software engineering and AI solutions company. We design, build, and scale SaaS products, business websites, automation systems, and intelligent applications — from prototype to production.',
      aboutStory: 'DeepStack Technologies was founded by five engineers and designers who saw a gap in how AI and software services were being delivered to growing businesses — either overpriced agencies with slow turnaround, or freelancers with no system. We built the alternative: a focused team that ships production-grade software with the discipline of a product company and the agility of a startup.',
      aboutPhilosophy: "We don't just write code — we architect systems",
      contactEmail: 'hello@deepstack.tech',
      contactResponse: 'We respond within 24 hours on business days',
      calendlyUrl: 'https://calendly.com/deepstack-tech/consult',
      availabilityOpen: true,
      availabilityBadge: "We're open to new projects",
    },
  });
  console.log('⚙️ Seeded global site settings.');

  // 3. Seed Services (9 items)
  const servicesData = [
    {
      id: 1,
      name: 'Business Website Development',
      category: 'web',
      iconName: 'Globe',
      description: 'Custom-designed, SEO-optimized websites that convert visitors into customers.',
      deliverable: 'Responsive site + CMS + analytics',
      mostRequested: false,
      displayOrder: 1,
    },
    {
      id: 2,
      name: 'E-Commerce Development',
      category: 'web',
      iconName: 'ShoppingBag',
      description: 'End-to-end stores with payment integration, inventory, and conversion-optimized UX.',
      deliverable: 'Shopify / custom build + payment gateway',
      mostRequested: false,
      displayOrder: 2,
    },
    {
      id: 3,
      name: 'SaaS Product Development',
      category: 'saas',
      iconName: 'Layers',
      description: 'Full-cycle SaaS: from product strategy and design to multi-tenant architecture and launch.',
      deliverable: 'MVP → production SaaS',
      mostRequested: true,
      displayOrder: 3,
    },
    {
      id: 4,
      name: 'AI Solutions',
      category: 'ai',
      iconName: 'Brain',
      description: 'Custom AI features: chatbots, recommendation engines, document intelligence, and LLM integrations.',
      deliverable: 'Deployed AI feature or standalone AI product',
      mostRequested: true,
      displayOrder: 4,
    },
    {
      id: 5,
      name: 'Automation Systems',
      category: 'automation',
      iconName: 'Zap',
      description: 'Business process automation using AI pipelines, RPA, and API integrations.',
      deliverable: 'Automated workflow reducing manual ops',
      mostRequested: false,
      displayOrder: 5,
    },
    {
      id: 6,
      name: 'Cloud Deployment & DevOps',
      category: 'automation',
      iconName: 'Cloud',
      description: 'CI/CD pipelines, containerized deployments, infrastructure-as-code, and uptime monitoring.',
      deliverable: 'Production-ready cloud infrastructure',
      mostRequested: false,
      displayOrder: 6,
    },
    {
      id: 7,
      name: 'Hosting & Maintenance',
      category: 'web',
      iconName: 'Server',
      description: 'Managed hosting, performance monitoring, security patches, and ongoing feature support.',
      deliverable: 'SLA-backed monthly maintenance plan',
      mostRequested: false,
      displayOrder: 7,
    },
    {
      id: 8,
      name: 'Cybersecurity Services',
      category: 'saas',
      iconName: 'Shield',
      description: 'Security audits, penetration testing, OWASP compliance, and secure architecture reviews.',
      deliverable: 'Security report + remediation plan',
      mostRequested: false,
      displayOrder: 8,
    },
    {
      id: 9,
      name: 'MERN Stack Development',
      category: 'web',
      iconName: 'Code',
      description: 'Full-stack web applications using MongoDB, Express, React, and Node.js.',
      deliverable: 'Scalable full-stack web app',
      mostRequested: false,
      displayOrder: 9,
    },
  ];

  for (const s of servicesData) {
    await prisma.service.upsert({
      where: { id: s.id },
      update: s,
      create: s,
    });
  }
  console.log('🛠️ Seeded 9 services.');

  // 4. Seed Founders (5 items)
  const foundersData = [
    {
      name: 'Vikas Patel',
      title: 'Co-Founder & Chief AI Officer',
      oneLiner: 'I build AI systems that actually understand business context, not just benchmarks.',
      skills: 'Machine Learning,LLMs,Python,LangChain,System Design',
      linkedin: 'https://linkedin.com/in/vikas-patel-ai',
      github: 'https://github.com/vikaspatel-ai',
      yearsTogether: 'Working together since 2022',
      displayOrder: 1,
    },
    {
      name: 'Suryansh Singh',
      title: 'Co-Founder & CTO',
      oneLiner: "My job is to make sure what we build today doesn't become technical debt tomorrow.",
      skills: 'Backend Architecture,Node.js,PostgreSQL,Docker,AWS',
      linkedin: 'https://linkedin.com/in/suryansh-singh-cto',
      github: 'https://github.com/suryansh-cto',
      yearsTogether: 'Working together since 2022',
      displayOrder: 2,
    },
    {
      name: 'Ayush Kashyap',
      title: 'Co-Founder & Head of Frontend Engineering',
      oneLiner: 'Fast, accessible, and beautiful — I refuse to pick two.',
      skills: 'React,Next.js,TypeScript,Performance,Accessibility',
      linkedin: 'https://linkedin.com/in/ayush-kashyap-frontend',
      github: 'https://github.com/ayush-frontend',
      yearsTogether: 'Working together since 2022',
      displayOrder: 3,
    },
    {
      name: 'Shivam Jaiswal',
      title: 'Co-Founder & Chief Design Officer',
      oneLiner: 'Design is the first product decision. Everything downstream depends on getting it right.',
      skills: 'UI/UX Design,Figma,Design Systems,Motion,Brand',
      linkedin: 'https://linkedin.com/in/shivam-jaiswal-design',
      github: 'https://github.com/shivam-design',
      yearsTogether: 'Working together since 2022',
      displayOrder: 4,
    },
    {
      name: 'Sameer Kumar',
      title: 'Co-Founder & COO',
      oneLiner: 'I turn project chaos into repeatable delivery systems.',
      skills: 'Operations,Client Relations,Agile,Product Strategy,Business Development',
      linkedin: 'https://linkedin.com/in/sameer-kumar-ops',
      github: 'https://github.com/sameer-ops',
      yearsTogether: 'Working together since 2022',
      displayOrder: 5,
    },
  ];

  for (let i = 0; i < foundersData.length; i++) {
    const f = foundersData[i];
    await prisma.founder.upsert({
      // Match by name for seeding
      where: { id: `f-${i}` },
      update: f,
      create: {
        id: `f-${i}`,
        ...f,
      },
    });
  }
  console.log('👥 Seeded 5 founders.');

  // 5. Seed Projects (4 items)
  const projectsData = [
    {
      slug: 'playsphere-ai',
      name: 'PlaySphere AI',
      tagline: 'An AI-powered gaming companion platform that personalizes recommendations, tracks stats, and connects players.',
      status: 'Beta',
      tech: 'Next.js,FastAPI,PostgreSQL,Gemini API,Redis,Vercel',
      impact: 'Personalized game recommendations with <200ms response time across 1,000+ beta users.',
      role: 'Full product — concept, design, engineering, deployment.',
      category: 'ai',
      featured: true,
      visible: true,
      challenge: 'The client wanted a gaming hub that suggests relevant titles and tracks players\' live stats across steam and console APIs. The primary bottleneck was query latency — standard SQL lookups for complex recommendations took over 1.2s.',
      solution: 'We engineered a dual-layer caching strategy utilizing Redis and built a sub-200ms recommendation pipeline using FastAPI and the Gemini API for live multimodal query analysis. Vector embeddings were cached for quick retrieval.',
      architecture: JSON.stringify([
        'FastAPI middleware endpoint with async background workers',
        'Redis cluster for caching Steam profile statistics and recommendation arrays',
        'PostgreSQL database with JSONB structures to store user profiles dynamically',
        'Gemini 1.5 Flash integration for context-aware game tag mapping',
      ]),
      timeline: '6 weeks (delivered 2 weeks early)',
      clientInfo: 'PlaySphere Entertainment Inc.',
    },
    {
      slug: 'dataforge',
      name: 'DataForge',
      tagline: 'A no-code data pipeline builder that lets non-technical teams clean, transform, and visualize data without SQL.',
      status: 'In Development',
      tech: 'React,Node.js,MongoDB,Python,Docker,AWS',
      impact: 'Target: cut data prep time by 60% for SMB analytics teams.',
      role: 'Full product — UX architecture and frontend engineering.',
      category: 'saas',
      featured: false,
      visible: true,
      challenge: 'SMB product teams were spending up to 10 hours a week writing SQL queries and formatting reports. Existing no-code tools were too rigid or required complex engineering setups.',
      solution: 'We designed and built a highly intuitive, drag-and-drop pipeline interface in React that auto-compiles user selections into optimized Python pandas scripts, running safely inside sandboxed Docker containers.',
      architecture: JSON.stringify([
        'React frontend with custom dnd node editor pipeline canvas',
        'Node.js orchestrator managing isolated Docker sandboxes for execution',
        'Python parsing library converting canvas states to Pandas/Polars scripts',
        'AWS S3 ingestion layer for immediate spreadsheet preview rendering',
      ]),
      timeline: 'In active development (target 8 weeks)',
      clientInfo: 'DataForge Analytics LLC',
    },
    {
      slug: 'ai-knowledge-assistant',
      name: 'AI Knowledge Assistant',
      tagline: 'An LLM-powered internal knowledge base assistant that answers employee questions from company documents in real time.',
      status: 'Live',
      tech: 'LangChain,OpenAI,Supabase,FastAPI,React,Railway',
      impact: 'Deployed for 2 clients; reduced internal support tickets by 45%.',
      role: 'Full product — design through production deployment.',
      category: 'ai',
      featured: false,
      visible: true,
      challenge: 'Customer service and operations teams were losing time manually searching through scattered PDF contracts and internal guides, resulting in high internal ticket queues.',
      solution: 'We developed an intelligent internal assistant using LangChain and OpenAI. The platform ingests documents, shards them into vector vectors in Supabase (pgvector), and answers natural language queries with cited sources.',
      architecture: JSON.stringify([
        'LangChain Python pipeline for document chunking and metadata enrichment',
        'Supabase relational storage with pgvector extensions for semantic matches',
        'React client UI with markdown syntax highlighting and inline citations',
        'Railway cloud backend hosting the FastAPI LLM middleware',
      ]),
      timeline: '5 weeks (deployed to production)',
      clientInfo: 'Globex Corporates & Co.',
    },
    {
      slug: 'stealth-product',
      name: '[Stealth Product — NDA]',
      tagline: 'A B2B SaaS platform in the FinTech space. Details available under NDA.',
      status: 'In Development',
      tech: 'React,Node.js,PostgreSQL,Docker,AWS,OAuth',
      impact: 'Quantified results and details redacted due to non-disclosure agreement.',
      role: 'Full product development under strict NDA compliance.',
      category: 'saas',
      featured: false,
      visible: true,
      challenge: 'Project is currently under Non-Disclosure Agreement (NDA). Detailed challenge specs are redacted.',
      solution: 'We developed a secure, scalable B2B SaaS platform for the FinTech domain. Architectural details are locked to verify compliance.',
      architecture: JSON.stringify([
        'Redacted for compliance',
        'Secure sandbox environment',
        'SSO & Multi-factor enforcement',
      ]),
      timeline: 'Ongoing development',
      clientInfo: 'Confidential Client (NDA)',
    },
  ];

  for (const p of projectsData) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log('💻 Seeded 4 projects.');

  // 6. Seed Testimonials (2 items)
  const testimonialsData = [
    {
      id: 't-1',
      quote: 'DeepStack delivered our SaaS MVP two weeks ahead of schedule. The codebase was incredibly clean and their AI integration works flawlessly.',
      clientName: 'Rohan Sharma',
      clientTitle: 'Founder, PlaySphere AI',
      rating: 5,
      featured: true,
      approved: true,
    },
    {
      id: 't-2',
      quote: 'The team operates like product owners, not just contractors. They challenged our scope assumptions and built a much simpler, higher-converting product.',
      clientName: 'Sarah Chen',
      clientTitle: 'Director of Innovation, FinFlow',
      rating: 5,
      featured: true,
      approved: true,
    },
  ];

  for (const t of testimonialsData) {
    await prisma.testimonial.upsert({
      where: { id: t.id },
      update: t,
      create: t,
    });
  }
  console.log('💬 Seeded 2 testimonials.');

  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
