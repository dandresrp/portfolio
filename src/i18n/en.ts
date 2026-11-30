import type { TranslationKeys } from './es';

const en: TranslationKeys = {
  // ─── Meta / SEO ────────────────────────────────────────────────────
  meta: {
    title:       'Diego Rios — Full-Stack Developer',
    description: 'Full-stack developer in San Pedro Sula, Honduras. I build NestJS APIs, web apps with React/Next.js and Vue/Nuxt, and mobile apps with React Native (Expo) and Flutter.',
  },

  // ─── Navbar ────────────────────────────────────────────────────────
  nav: {
    about:    'About',
    projects: 'Projects',
    services: 'Services',
    contact:  'Contact',
    langLabel: 'ES',
    langHref:  '/',
  },

  // ─── Hero ──────────────────────────────────────────────────────────
  hero: {
    title:    'Full-Stack Developer',
    subtitle: 'Backend, Web & Mobile',
    description:
      'I build APIs, mobile apps and web apps that businesses use in their daily operations, from a sales app that works without signal to AI assistants that answer customers on WhatsApp.',
    techStack: ['TypeScript', 'NestJS', 'GraphQL', 'PostgreSQL', 'MongoDB', 'React Native', 'Flutter', 'Next.js', 'Nuxt', 'Docker'],
    cta: {
      primary:      'View projects',
      primaryHref:  '#projects',
      secondary:    'Get in touch',
      secondaryHref: '#contact',
    },
  },

  // ─── About ─────────────────────────────────────────────────────────
  about: {
    label:    'About',
    title:    'Software that businesses use every day.',
    paragraphs: [
      'I\'m a full-stack developer in San Pedro Sula, Honduras, with nearly two years of professional experience across backend, web and mobile.',
      'Since February 2025 I have worked on a B2B sales platform for one of Honduras\'s leading distributors. I led the rewrite of its field-sales app from Flutter to React Native, which 40 sales reps now use all day, and I work on the NestJS and GraphQL API, the SAP integration and the Nuxt back-office.',
      'I also work freelance for a consulting firm. I am the only engineer on its SaaS, where companies answer their customers on WhatsApp with AI assistants, and I built all of it with NestJS, Next.js and PostgreSQL.',
      'I have also worked on e-commerce backends, multitenant systems and marketing integrations. Several of those projects were for clients in the United States, and I worked with them in English (C1 level). I have finished all my Systems Engineering classes at UNAH and only the required internship is left before I graduate.',
    ],
    stats: [
      { label: 'Experience', value: 'Nearly 2 years' },
      { label: 'Projects',   value: '5+' },
      { label: 'Focus',      value: 'Backend · Web · Mobile' },
    ],
  },

  // ─── Projects ──────────────────────────────────────────────────────
  projects: {
    label:    'Projects',
    title:    'Selected work.',
    subtitle: 'Real production projects. Each one with a concrete problem and a deliberate technical solution.',
  },

  // ─── Services ──────────────────────────────────────────────────────
  services: {
    label:    'Services',
    title:    'How I can help you.',
    items: [
      {
        number: '01',
        title:  'APIs & Integrations',
        description: 'REST and GraphQL APIs with NestJS, with authentication, validation and documentation. I also connect them to ERPs like SAP, payment gateways, email platforms and other third-party services.',
      },
      {
        number: '02',
        title:  'Mobile Applications',
        description: 'iOS and Android apps with React Native (Expo) or Flutter, including apps that keep working offline and sync when the signal comes back.',
      },
      {
        number: '03',
        title:  'Web Applications',
        description: 'Dashboards, admin back-offices and customer portals with React/Next.js or Vue/Nuxt, connected to your API.',
      },
      {
        number: '04',
        title:  'AI Assistants',
        description: 'Assistants that answer from a company\'s own documents using RAG and pgvector, connected to channels like WhatsApp and running on OpenAI, Anthropic or Google models.',
      },
      {
        number: '05',
        title:  'SaaS / Multitenant Systems',
        description: 'Platforms for many clients with data kept separate per company, roles, billing and per-tenant configuration.',
      },
      {
        number: '06',
        title:  'DevOps & CI/CD',
        description: 'Docker containers, CI/CD pipelines with GitHub Actions and deployments on Google Cloud Platform (GCP). On mobile, builds through EAS and over-the-air updates without waiting on a store review.',
      },
    ],
  },

  // ─── CTA ───────────────────────────────────────────────────────────
  cta: {
    title:      'Working on something interesting?',
    subtitle:   'I enjoy connecting with people who build things. Feel free to reach out.',
    button:     'Get in touch',
    buttonHref: '#contact',
  },

  // ─── Contact ───────────────────────────────────────────────────────
  contact: {
    label:    'Contact',
    title:    'Let\'s talk.',
    subtitle: 'Whether it\'s about a project, an idea, or just to connect.',
    email:    'darp_0703@outlook.com',
    whatsapp: '+504 9886-6603',
    whatsappHref: 'https://wa.me/50498866603',
    github:   'github.com/dandresrp',
    githubHref: 'https://github.com/dandresrp',
    linkedin: 'linkedin.com/in/dandresrp',
    linkedinHref: 'https://linkedin.com/in/dandresrp',
    links: {
      email:    'Send email',
      whatsapp: 'WhatsApp',
      github:   'GitHub',
      linkedin: 'LinkedIn',
    },
    confidentiality:
      'For confidentiality reasons, I cannot share source code from commercial projects, but I can explain architecture and technical decisions on a call.',
  },

  // ─── Footer ────────────────────────────────────────────────────────
  footer: {
    copy: `© ${new Date().getFullYear()} Diego Rios. All rights reserved.`,
  },
};

export default en;
