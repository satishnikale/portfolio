import type { SocialLink } from './types';

/**
 * Canonical origin. Prefers NEXT_PUBLIC_SITE_URL; on Vercel it falls back to the production
 * domain so canonical links, the sitemap and Open Graph never point at localhost.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')
).replace(/\/$/, '');

export const site = {
  url: siteUrl,
  name: 'Satish Nikale',
  shortName: 'SN',
  title: 'Full-Stack Software Engineer',
  role: 'Founding Engineer',
  company: 'EzyEV Technologies',
  location: 'Pune, Maharashtra, India',
  shortLocation: 'Pune, India',
  email: 'satishnikale7@gmail.com',
  description:
    'Satish Nikale is a full-stack software engineer and Founding Engineer at EzyEV Technologies, Pune, building scalable web apps and APIs with React, Next.js, Node.js and PostgreSQL.',
  /**
   * Google Drive share link to your resume PDF, e.g.
   * https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing
   * Sharing must be "Anyone with the link". Leave empty to hide every resume button.
   */
  resumeDriveUrl: 'https://drive.google.com/file/d/1cXf9w_TLIdvhomlZQbNWEEJKSNfi-7gx/view?usp=sharing',
  availability: {
    openToRoles: true,
    openToFreelance: true,
  },
  keywords: [
    'Satish Nikale',
    'Satish Nikale portfolio',
    'Satish Nikale software engineer',
    'Full-Stack Developer Pune',
    'Software Engineer Pune',
    'Backend Developer Pune',
    'Founding Engineer',
    'Founding Engineer EzyEV',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'TypeScript Developer',
    'Express.js Developer',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Apache Kafka',
    'BullMQ',
    'Supabase',
    'Razorpay integration',
    'AWS EC2 S3',
    'REST API development',
    'WebSockets',
    'MCA Sinhgad Institute of Management',
    'Hire full-stack developer India',
  ],
} as const;

export const socials: SocialLink[] = [
  {
    platform: 'github',
    label: 'GitHub',
    handle: 'satishnikale',
    href: 'https://github.com/satishnikale',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    handle: 'satishnikale',
    href: 'https://www.linkedin.com/in/satishnikale/',
  },
  {
    platform: 'email',
    label: 'Email',
    handle: site.email,
    href: `mailto:${site.email}`,
  },
];

/** Coding profiles: not shown as buttons, but linked from structured data (schema.org `sameAs`). */
export const profiles = [
  { label: 'LeetCode', href: 'https://leetcode.com/u/satishnikale/' },
  { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/profile/satishnikale' },
] as const;

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;
