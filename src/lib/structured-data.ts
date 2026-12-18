import { education } from '@/content/background';
import { experience } from '@/content/experience';
import { projects } from '@/content/projects';
import { profiles, site, socials } from '@/content/site';
import { skills } from '@/content/skills';
import type { Project } from '@/content/types';

const personId = `${site.url}/#person`;
const websiteId = `${site.url}/#website`;

const [firstName, ...rest] = site.name.split(' ');

function person() {
  const current = experience[0];
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    givenName: firstName,
    familyName: rest.join(' '),
    url: site.url,
    image: `${site.url}/opengraph-image`,
    email: `mailto:${site.email}`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'professional inquiries',
      email: site.email,
      url: `${site.url}/#contact`,
      availableLanguage: 'English',
    },
    description: site.description,
    jobTitle: [site.title, site.role],
    worksFor: { '@type': 'Organization', name: current?.name ?? site.company },
    hasOccupation: {
      '@type': 'Occupation',
      name: site.title,
      occupationLocation: { '@type': 'City', name: 'Pune' },
      skills: skills.flatMap((group) => group.items).join(', '),
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
    alumniOf: education.map((entry) => ({
      '@type': 'CollegeOrUniversity',
      name: entry.institution,
      address: entry.location,
    })),
    hasCredential: education.map((entry) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: entry.degree,
      recognizedBy: { '@type': 'CollegeOrUniversity', name: entry.institution },
    })),
    knowsAbout: [
      'Full-stack development',
      'Backend engineering',
      'REST API design',
      'Event-driven architecture',
      ...new Set(skills.flatMap((group) => group.items)),
    ],
    sameAs: [
      ...socials.filter((social) => social.platform !== 'email').map((social) => social.href),
      ...profiles.map((profile) => profile.href),
    ],
  };
}

/** Home page graph: ProfilePage → Person, plus the WebSite and the project list. */
export function homeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: 'en-IN',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#profile`,
        url: site.url,
        name: `${site.name} — ${site.title}`,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
      person(),
      {
        '@type': 'ItemList',
        name: `Projects by ${site.name}`,
        itemListElement: projects.map((project, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: project.name,
          description: project.description,
          ...(project.highlights.length > 0 && { url: `${site.url}/projects/${project.slug}` }),
        })),
      },
    ],
  };
}

/** Kept for backwards compatibility: the bare Person node. */
export function personJsonLd() {
  return { '@context': 'https://schema.org', ...person() };
}

/** Case-study page graph: the project as a CreativeWork plus a breadcrumb trail. */
export function projectJsonLd(project: Project) {
  const url = `${site.url}/projects/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': project.links.github ? 'SoftwareSourceCode' : 'CreativeWork',
        '@id': `${url}#project`,
        name: project.name,
        headline: project.name,
        description: project.description,
        url,
        image: `${site.url}/opengraph-image`,
        author: { '@type': 'Person', '@id': personId, name: site.name, url: site.url },
        keywords: project.stack.join(', '),
        abstract: project.highlights.join(' '),
        ...(project.links.github && { codeRepository: project.links.github }),
        ...(project.links.live && { sameAs: project.links.live }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${site.url}/#projects` },
          { '@type': 'ListItem', position: 3, name: project.name, item: url },
        ],
      },
    ],
  };
}

/** Serialises JSON-LD safely for inlining inside a <script> tag. */
export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
