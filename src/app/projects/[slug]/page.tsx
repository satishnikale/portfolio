import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectKindMeta, ProjectLinks } from '@/components/projects/ProjectCard';
import { ProjectVisual } from '@/components/projects/ProjectVisual';
import { Container } from '@/components/ui/Container';
import { KineticButton } from '@/components/ui/KineticButton';
import { getProject, hasCaseStudy, projects } from '@/content/projects';
import { site } from '@/content/site';
import { projectJsonLd, serializeJsonLd } from '@/lib/structured-data';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter(hasCaseStudy).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const path = `/projects/${project.slug}`;
  const title = `${project.name} — ${project.tagline}`;
  return {
    title,
    description: project.description,
    keywords: [project.name, ...project.stack, site.name, `${site.name} project`],
    alternates: { canonical: path },
    openGraph: {
      title,
      description: project.description,
      url: path,
      type: 'article',
      authors: [site.name],
      tags: project.stack,
    },
    twitter: { card: 'summary_large_image', title, description: project.description },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const project = getProject((await params).slug);
  if (!project || !hasCaseStudy(project)) notFound();

  const studies = projects.filter(hasCaseStudy);
  const next = studies[(studies.indexOf(project) + 1) % studies.length];

  return (
    <article className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd(project)) }} />

      <Container className="pt-10 sm:pt-14">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
          Back to selected work
        </Link>

        <header className="mt-8 max-w-4xl animate-rise">
          <h1 className="display-heading text-balance text-4xl leading-[0.98] text-ink sm:text-6xl">
            {project.name}
          </h1>
          <div className="mt-4">
            <ProjectKindMeta project={project} />
          </div>
          <p className="mt-6 max-w-[65ch] text-pretty text-lg leading-relaxed text-ink-muted">{project.description}</p>
          <ProjectLinks project={project} className="mt-6" />
        </header>

        <div className="mt-10">
          <ProjectVisual visual={project.visual} />
        </div>

        <div className="mt-14 grid gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-12">
          <aside className="space-y-8 lg:col-span-4" data-reveal>
            <div>
              <h2 className="font-mono text-xs text-ink-subtle">Technology stack</h2>
              <p className="mt-3 text-base leading-relaxed text-ink">{project.stack.join(' / ')}</p>
            </div>
            {project.context ? (
              <div className="border-t border-line pt-6">
                <h2 className="font-mono text-xs text-ink-subtle">Ownership &amp; scope</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.context}</p>
              </div>
            ) : null}
          </aside>

          <section className="lg:col-span-8" aria-labelledby="highlights-heading" data-reveal>
            <h2 id="highlights-heading" className="display-heading text-3xl text-ink">
              Engineering highlights
            </h2>
            <ul className="focus-list mt-6 divide-y divide-line border-y border-line">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="focus-row py-5 text-pretty text-[1.025rem] leading-relaxed text-ink-muted hover:text-ink"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <nav
          aria-label="More projects"
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center"
        >
          {next && next.slug !== project.slug ? (
            <Link href={`/projects/${next.slug}`} className="group">
              <span className="block font-mono text-xs text-ink-subtle">Next case study</span>
              <span className="display-heading mt-1 flex items-center gap-2 text-2xl text-ink transition-colors group-hover:text-accent sm:text-3xl">
                {next.name}
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ) : (
            <p className="text-lg font-medium tracking-tight text-ink">Want to talk through how this was built?</p>
          )}
          <KineticButton href="/#contact" label="Get in touch" variant="primary" size="md" icon="right" />
        </nav>
      </Container>
    </article>
  );
}
