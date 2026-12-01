import type { Company } from './types';

export const experience: Company[] = [
  {
    name: 'EzyEV Technologies Pvt. Ltd.',
    roles: [
      {
        title: 'Founding Engineer',
        start: '2026-06',
        end: 'present',
        location: 'Pune, India',
        summary:
          'End-to-end product development across backend services, data pipelines, payments, authentication and cloud infrastructure.',
        highlights: [
          'Built an internal reporting system with Node.js, BullMQ, Redis, cron jobs and Apache Kafka, integrating IoT APIs to calculate rider kilometres travelled and energy consumption for business reports.',
          'Migrated 200+ Supabase client-side queries to dedicated backend APIs, establishing a centralised, API-driven architecture and improving control over business logic and data access.',
          'Integrated Razorpay payment infrastructure covering order creation, payment verification and webhook handling, enabling secure payment processing for riders and business accounts.',
          'Optimised the Supabase Edge Functions that handle rider battery swaps, reducing execution time by roughly 60%.',
          'Implemented end-to-end JWT authentication, session management and role-based access control across frontend and backend.',
          'Implemented cursor-based pagination for high-volume PostgreSQL / Supabase queries, enabling efficient data retrieval and responsive frontend data views.',
          'Deployed backend services on AWS EC2, integrated Amazon S3 for document storage and set up GitHub Actions CI/CD pipelines for automated builds and deployments.',
        ],
        stack: [
          'Node.js',
          'TypeScript',
          'PostgreSQL',
          'Supabase',
          'Redis',
          'BullMQ',
          'Apache Kafka',
          'Razorpay',
          'AWS',
          'GitHub Actions',
          'Supabase Edge Functions',
          'Cron Jobs',
          'JWT',
          'Amazon S3',
        ],
      },
      {
        title: 'Software Engineer Intern',
        start: '2025-12',
        end: '2026-05',
        location: 'Pune, India',
        highlights: [
          'Contributed to full-stack development using React, Next.js, Node.js and TypeScript, building product features for the company’s multi-tenant platform.',
          'Developed and maintained backend APIs and fixed application bugs.',
          'Collaborated with engineering and operations teams to deliver production features.',
        ],
        stack: ['React', 'Next.js', 'Node.js', 'TypeScript'],
      },
    ],
  },
];
