import type { Locale } from './ui';

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Project {
  id:           string;
  title:        string;
  description:  string;
  tasks:        string[];
  technologies: string[];
  impact?:      string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const projectsEs: Project[] = [
  {
    id:          'b2b-field-sales',
    title:       'Plataforma B2B de ventas en campo',
    description: 'Plataforma de ventas para uno de los distribuidores líderes de Honduras, con una app móvil para los vendedores, una API, un back-office administrativo y un portal de clientes, todo integrado con SAP. Por ella pasa el grueso de las ventas del distribuidor.',
    tasks: [
      'Lideré la reescritura de la app de ventas de Flutter a React Native en cinco semanas, y hoy la usan 40 vendedores todo el día en tablets Android y iPads',
      'Hice que la app funcione sin señal con una base SQLite local sincronizada con PowerSync, y lo que captura el vendedor queda en cola y se envía después sin duplicarse',
      'Armé el lado del servidor de esa sincronización, con tokens de PowerSync y reglas por vendedor para que cada dispositivo reciba solo sus clientes, facturas y precios',
      'Escribí los flujos de pago de la app hacia SAP, con pagos parciales, recargos, carga de comprobantes y correcciones cuando Contabilidad rechaza un pago',
      'En el back-office en Nuxt hice la firma digital de contratos con segundo factor, un mapa de la flota en vivo con reproducción de rutas y la revisión de pagos del equipo de crédito',
      'Publico versiones con EAS y corrijo producción con actualizaciones over-the-air, sin esperar la revisión de la tienda',
    ],
    technologies: ['React Native', 'Expo', 'PowerSync', 'SQLite', 'NestJS', 'GraphQL', 'MongoDB', 'Nuxt', 'SAP'],
    impact:       '40 vendedores registran con ella cientos de pedidos y pagos, con o sin señal.',
  },
  {
    id:          'ai-support-saas',
    title:       'SaaS de atención al cliente con IA',
    description: 'SaaS de una firma consultora donde las empresas atienden a sus clientes por WhatsApp con asistentes de IA. Soy el único ingeniero del proyecto y trabajo en él como freelance.',
    tasks: [
      'Construí y desplegué todo el producto, desde la API y el worker en NestJS hasta el dashboard en Next.js y React, sobre PostgreSQL y Docker',
      'Implementé cuentas por empresa, roles, conversaciones, traspaso a un agente humano, facturación y registros de auditoría',
      'Los asistentes responden con los documentos de cada empresa a través de un pipeline RAG con embeddings, búsqueda en pgvector y evaluación de la recuperación',
      'Cada asistente puede usar modelos de OpenAI, Anthropic o Google',
      'Conecté la API de WhatsApp Cloud con webhooks firmados e idempotentes, colas en BullMQ y actualizaciones en vivo',
    ],
    technologies: ['NestJS', 'Next.js', 'React', 'PostgreSQL', 'pgvector', 'BullMQ', 'Docker', 'WhatsApp Cloud API'],
  },
  {
    id:          'ecommerce-backend',
    title:       'Ecommerce Backend',
    description: 'Backend para plataforma de ecommerce con integraciones de marketing y gestión de órdenes.',
    tasks: [
      'APIs REST con NestJS para productos, órdenes y usuarios',
      'Integración con plataformas de email marketing (SendGrid, Mailgun)',
      'Manejo de órdenes, inventario y estados de pedido',
      'Autenticación con JWT y control de roles',
    ],
    technologies: ['NestJS', 'PostgreSQL', 'MySQL', 'SendGrid', 'Mailgun'],
    impact:       'Automatización de flujos de marketing y mejora en el tracking de conversiones.',
  },
  {
    id:          'sistema-multitenant',
    title:       'Sistema Multitenant SaaS',
    description: 'Plataforma SaaS con arquitectura multitenant para múltiples clientes en una sola instancia.',
    tasks: [
      'Diseño e implementación de arquitectura multi-tenant',
      'Separación de datos por cliente con Prisma y PostgreSQL',
      'Sistema de roles y permisos por organización',
      'Onboarding automatizado de nuevos tenants',
    ],
    technologies: ['NestJS', 'PostgreSQL', 'Prisma'],
    impact:       'Varios clientes en una sola instancia, cada uno con sus datos separados de los demás.',
  },
  {
    id:          'cdn-storage',
    title:       'CDN / Sistema de Almacenamiento',
    description: 'Sistema de almacenamiento de archivos tipo S3 con MinIO para gestión de assets en producción.',
    tasks: [
      'Configuración y administración de servidor MinIO',
      'API de carga, descarga y eliminación de archivos',
      'Integración con el backend principal vía presigned URLs',
      'Gestión de buckets y políticas de acceso',
    ],
    technologies: ['MinIO', 'Node.js', 'NestJS'],
  },
  {
    id:          'app-mobile',
    title:       'Aplicaciones Móviles',
    description: 'Apps móviles multiplataforma (iOS y Android) conectadas a APIs y servicios en la nube.',
    tasks: [
      'Desarrollo de interfaces con Flutter',
      'Integración con APIs REST del backend',
      'Notificaciones push con Firebase Cloud Messaging',
      'Autenticación con Firebase Auth',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    id:          'crm-php',
    title:       'CRM en PHP (Sistema Legacy)',
    description: 'Mantenimiento y optimización de sistema CRM construido en PHP con base de datos MySQL.',
    tasks: [
      'Identificación y corrección de bugs críticos',
      'Optimización de consultas SQL lentas',
      'Refactoring de módulos para mejorar mantenibilidad',
      'Documentación de funcionalidades existentes',
    ],
    technologies: ['PHP', 'MySQL'],
  },
];

const projectsEn: Project[] = [
  {
    id:          'b2b-field-sales',
    title:       'B2B Field-Sales Platform',
    description: 'Sales platform for one of Honduras\'s leading distributors, with a field-sales mobile app, an API, an admin back-office and a customer portal, all integrated with SAP. It carries the core of the distributor\'s sales.',
    tasks: [
      'Led the five-week rewrite of the field-sales app from Flutter to React Native, which 40 sales reps now use all day on Android tablets and iPads',
      'Made the app work without signal with a local SQLite database synced through PowerSync, so whatever a rep captures is queued and sent later, never twice',
      'Built the server side of that sync, with PowerSync tokens and per-seller sync rules so each device only receives that rep\'s customers, invoices and prices',
      'Wrote the payment flows from the app to SAP, including partial payments, surcharges, proof uploads and corrections after Accounting rejects a payment',
      'Built digital contract signing with a second-factor check, a live fleet map with route playback and the credit team\'s payment review in the Nuxt back-office',
      'Ship releases through EAS and patch production over the air, without waiting on a store review',
    ],
    technologies: ['React Native', 'Expo', 'PowerSync', 'SQLite', 'NestJS', 'GraphQL', 'MongoDB', 'Nuxt', 'SAP'],
    impact:       '40 sales reps capture hundreds of orders and payments with it, with or without signal.',
  },
  {
    id:          'ai-support-saas',
    title:       'AI Customer-Support SaaS',
    description: 'A consulting firm\'s SaaS where companies answer their customers on WhatsApp with AI assistants. I am the only engineer on it and work on it as a freelancer.',
    tasks: [
      'Built and deployed the whole product, from the NestJS API and background worker to the Next.js and React dashboard, on PostgreSQL and Docker',
      'Implemented tenant accounts, roles, conversations, human handoff, billing and audit logs',
      'Assistants answer from each company\'s own documents through a RAG pipeline with embeddings, pgvector search and retrieval evaluation',
      'Each assistant can run on OpenAI, Anthropic or Google models',
      'Connected the WhatsApp Cloud API with signed, idempotent webhooks, BullMQ queues and live updates',
    ],
    technologies: ['NestJS', 'Next.js', 'React', 'PostgreSQL', 'pgvector', 'BullMQ', 'Docker', 'WhatsApp Cloud API'],
  },
  {
    id:          'ecommerce-backend',
    title:       'Ecommerce Backend',
    description: 'Backend for an e-commerce platform with marketing integrations and order management.',
    tasks: [
      'REST APIs with NestJS for products, orders, and users',
      'Integration with email marketing platforms (SendGrid, Mailgun)',
      'Order management, inventory tracking, and status handling',
      'JWT authentication and role-based access control',
    ],
    technologies: ['NestJS', 'PostgreSQL', 'MySQL', 'SendGrid', 'Mailgun'],
    impact:       'Automated marketing workflows and improved conversion tracking.',
  },
  {
    id:          'sistema-multitenant',
    title:       'Multitenant SaaS System',
    description: 'SaaS platform with multitenant architecture supporting multiple clients in a single instance.',
    tasks: [
      'Design and implementation of multi-tenant architecture',
      'Data isolation per client using Prisma and PostgreSQL',
      'Organization-level roles and permissions system',
      'Automated onboarding for new tenants',
    ],
    technologies: ['NestJS', 'PostgreSQL', 'Prisma'],
    impact:       'Several clients on one instance, each with its data kept separate from the rest.',
  },
  {
    id:          'cdn-storage',
    title:       'CDN / Storage System',
    description: 'S3-compatible file storage system using MinIO for production asset management.',
    tasks: [
      'MinIO server setup and administration',
      'File upload, download, and deletion API',
      'Integration with the main backend via presigned URLs',
      'Bucket management and access policies',
    ],
    technologies: ['MinIO', 'Node.js', 'NestJS'],
  },
  {
    id:          'app-mobile',
    title:       'Mobile Applications',
    description: 'Cross-platform mobile apps (iOS & Android) connected to APIs and cloud services.',
    tasks: [
      'UI development with Flutter',
      'Integration with backend REST APIs',
      'Push notifications with Firebase Cloud Messaging',
      'Authentication with Firebase Auth',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    id:          'crm-php',
    title:       'PHP CRM (Legacy System)',
    description: 'Maintenance and optimization of a legacy CRM system built in PHP with a MySQL database.',
    tasks: [
      'Identification and fix of critical bugs',
      'Optimization of slow SQL queries',
      'Module refactoring to improve maintainability',
      'Documentation of existing functionality',
    ],
    technologies: ['PHP', 'MySQL'],
  },
];

// ─── Export ──────────────────────────────────────────────────────────────────

const projectsByLocale: Record<Locale, Project[]> = {
  es: projectsEs,
  en: projectsEn,
};

export function getProjects(locale: Locale): Project[] {
  return projectsByLocale[locale] ?? projectsEs;
}
