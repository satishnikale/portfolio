'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { hasCaseStudy, projects } from '@/content/projects';
import { cn } from '@/lib/utils';
import { KineticButton } from '../ui/KineticButton';
import { Section } from '../ui/Section';
import { SocialIcon } from '../ui/SocialIcon';
import { ProjectKindMeta, ProjectLinks } from '../projects/ProjectCard';
import { ProjectVisual } from '../projects/ProjectVisual';

export function Projects() {
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const active = projects.find((p) => p.slug === activeSlug) ?? projects[0];
  const studyCount = projects.filter(hasCaseStudy).length;
  const activeHasStudy = hasCaseStudy(active);

  return (
    <Section
      id="projects"
      title="Selected work."
      intro="Real-time collaboration, event-driven telemetry pipelines, and AI pull-request review — select any project to inspect its live architecture."
      meta={`${projects.length} projects · ${studyCount} case studies`}
      noBorder
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left interactive editorial index — focus dimming, zero boxes */}
        <div className="lg:col-span-5" data-reveal>
          <div role="tablist" aria-label="Select a project to inspect" className="focus-list divide-y divide-line border-y border-line">
            {projects.map((project) => {
              const selected = project.slug === active.slug;
              return (
                <button
                  key={project.slug}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveSlug(project.slug)}
                  className={cn(
                    'focus-row group relative flex w-full flex-col gap-1.5 py-6 text-left transition-colors',
                    selected ? 'text-ink' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="display-heading text-2xl leading-tight sm:text-[1.75rem]">{project.name}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-2 shrink-0 rounded-full transition-all duration-300',
                        selected ? 'scale-100 bg-accent' : 'scale-0 bg-line-strong group-hover:scale-75',
                      )}
                    />
                  </div>

                  <p className="font-mono text-xs text-ink-subtle">
                    {project.kind === 'professional' ? 'Professional · EzyEV' : 'Personal'} · {project.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Direct quick links for keyboard & screen-reader crawlability */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-ink-subtle">
            {projects.filter(hasCaseStudy).map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
              >
                <span className="nav-link-sweep">{project.slug}</span>
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        {/* Right live flat specimen & verified narrative — zero nested cards */}
        <div role="tabpanel" className="lg:col-span-7" data-reveal>
          <ProjectVisual visual={active.visual} />

          <div className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h3 className="display-heading text-2xl text-ink sm:text-3xl">{active.name}</h3>
              <ProjectKindMeta project={active} />
            </div>

            <p className="mt-4 max-w-[60ch] text-pretty text-base leading-[1.68] text-ink-muted">
              {active.description}
            </p>

            {active.highlights.length > 0 ? (
              <ul className="mt-6 divide-y divide-line border-y border-line text-sm leading-relaxed text-ink-muted">
                {active.highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight} className="py-3">
                    {highlight}
                  </li>
                ))}
              </ul>
            ) : null}

            <p className="mt-5 font-mono text-xs leading-relaxed text-ink-subtle">{active.stack.join(' / ')}</p>

            {active.context ? (
              <p className="mt-3 text-xs leading-relaxed text-ink-subtle">{active.context}</p>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-5">
              {activeHasStudy ? (
                <KineticButton
                  href={`/projects/${active.slug}`}
                  label="Read case study"
                  variant="primary"
                  size="md"
                  icon="up-right"
                />
              ) : null}
              <ProjectLinks project={active} />
              {active.links.github && !activeHasStudy ? (
                <a
                  href={active.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
                >
                  <SocialIcon platform="github" className="size-4" />
                  Source
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
