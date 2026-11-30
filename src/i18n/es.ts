const es = {
  // ─── Meta / SEO ────────────────────────────────────────────────────
  meta: {
    title:       'Diego Rios — Full-Stack Developer',
    description: 'Desarrollador full-stack en San Pedro Sula, Honduras. Hago APIs con NestJS, aplicaciones web con React/Next.js y Vue/Nuxt, y apps móviles con React Native (Expo) y Flutter.',
  },

  // ─── Navbar ────────────────────────────────────────────────────────
  nav: {
    about:    'Sobre mí',
    projects: 'Proyectos',
    services: 'Servicios',
    contact:  'Contacto',
    langLabel: 'EN',
    langHref:  '/en/',
  },

  // ─── Hero ──────────────────────────────────────────────────────────
  hero: {
    title:    'Full-Stack Developer',
    subtitle: 'Backend, Web y Móvil',
    description:
      'Desarrollo APIs, apps móviles y aplicaciones web que las empresas usan en su operación diaria, desde una app de ventas que funciona sin señal hasta asistentes con IA que atienden clientes por WhatsApp.',
    techStack: ['TypeScript', 'NestJS', 'GraphQL', 'PostgreSQL', 'MongoDB', 'React Native', 'Flutter', 'Next.js', 'Nuxt', 'Docker'],
    cta: {
      primary:   'Ver proyectos',
      primaryHref: '#proyectos',
      secondary:   'Contactar',
      secondaryHref: '#contacto',
    },
  },

  // ─── About ─────────────────────────────────────────────────────────
  about: {
    label:    'Sobre mí',
    title:    'Software que los negocios usan todos los días.',
    paragraphs: [
      'Soy desarrollador full-stack en San Pedro Sula, Honduras, con casi dos años de experiencia profesional en backend, web y móvil.',
      'Desde febrero de 2025 trabajo en una plataforma de ventas B2B para uno de los distribuidores líderes de Honduras. Lideré la reescritura de la app de ventas en campo de Flutter a React Native, que hoy usan 40 vendedores todo el día, y trabajo en la API con NestJS y GraphQL, la integración con SAP y el back-office en Nuxt.',
      'Además trabajo como freelance para una firma consultora. Soy el único ingeniero de su SaaS, donde las empresas atienden a sus clientes por WhatsApp con asistentes de IA, y lo construí completo con NestJS, Next.js y PostgreSQL.',
      'En otros proyectos he trabajado en backends de ecommerce, sistemas multitenant e integraciones de marketing, algunos con clientes de Estados Unidos. Terminé todas las clases de Ingeniería en Sistemas en la UNAH y solo me falta la práctica profesional para graduarme. Trabajo en inglés (C1) con equipos y clientes de otros países.',
    ],
    stats: [
      { label: 'Experiencia', value: 'Casi 2 años' },
      { label: 'Proyectos',   value: '5+' },
      { label: 'Enfoque',     value: 'Backend · Web · Móvil' },
    ],
  },

  // ─── Projects ──────────────────────────────────────────────────────
  projects: {
    label:    'Proyectos',
    title:    'Trabajo seleccionado.',
    subtitle: 'Proyectos reales en producción. Cada uno con un problema concreto y una solución técnica deliberada.',
  },

  // ─── Services ──────────────────────────────────────────────────────
  services: {
    label:    'Servicios',
    title:    'En qué puedo ayudarte.',
    items: [
      {
        number: '01',
        title:  'APIs e integraciones',
        description: 'APIs REST y GraphQL con NestJS, con autenticación, validación y documentación. También las conecto con ERPs como SAP, pasarelas de pago, plataformas de email y otros servicios externos.',
      },
      {
        number: '02',
        title:  'Aplicaciones móviles',
        description: 'Apps para iOS y Android con React Native (Expo) o Flutter, incluso apps que siguen funcionando sin conexión y sincronizan cuando vuelve la señal.',
      },
      {
        number: '03',
        title:  'Aplicaciones web',
        description: 'Dashboards, back-offices administrativos y portales de clientes con React/Next.js o Vue/Nuxt, conectados a tu API.',
      },
      {
        number: '04',
        title:  'Asistentes con IA',
        description: 'Asistentes que responden con los documentos de cada empresa usando RAG y pgvector, conectados a canales como WhatsApp y con modelos de OpenAI, Anthropic o Google.',
      },
      {
        number: '05',
        title:  'Sistemas SaaS / Multitenant',
        description: 'Plataformas para varios clientes con datos separados por empresa, roles, facturación y configuración por tenant.',
      },
      {
        number: '06',
        title:  'DevOps & CI/CD',
        description: 'Contenedores Docker, pipelines de CI/CD con GitHub Actions y despliegues en Google Cloud Platform (GCP). En móvil, builds con EAS y actualizaciones OTA sin esperar la revisión de la tienda.',
      },
    ],
  },

  // ─── CTA ───────────────────────────────────────────────────────────
  cta: {
    title:    '¿Tienes un proyecto interesante?',
    subtitle: 'Me gusta conectar con gente que construye cosas. Escríbeme.',
    button:   'Ponerse en contacto',
    buttonHref: '#contacto',
  },

  // ─── Contact ───────────────────────────────────────────────────────
  contact: {
    label:    'Contacto',
    title:    'Hablemos.',
    subtitle: 'Ya sea para hablar de un proyecto, una idea, o simplemente conectar.',
    email:    'darp_0703@outlook.com',
    whatsapp: '+504 9886-6603',
    whatsappHref: 'https://wa.me/50498866603',
    github:   'github.com/dandresrp',
    githubHref: 'https://github.com/dandresrp',
    linkedin: 'linkedin.com/in/dandresrp',
    linkedinHref: 'https://linkedin.com/in/dandresrp',
    links: {
      email:    'Enviar email',
      whatsapp: 'WhatsApp',
      github:   'GitHub',
      linkedin: 'LinkedIn',
    },
    confidentiality:
      'Por confidencialidad, no puedo compartir código fuente de proyectos comerciales, pero puedo explicar arquitectura y decisiones técnicas en una llamada.',
  },

  // ─── Footer ────────────────────────────────────────────────────────
  footer: {
    copy: `© ${new Date().getFullYear()} Diego Rios. Todos los derechos reservados.`,
  },
};

export default es;
export type TranslationKeys = typeof es;
