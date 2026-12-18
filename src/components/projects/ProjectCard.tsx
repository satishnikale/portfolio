import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/content/types';
import { cn } from '@/lib/utils';
import { SocialIcon } from '../ui/SocialIcon';

export function ProjectKindMeta({ project }: { project: Project }) {
  const professional = project.kind === 'professional';
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-ink-subtle">
      <span className="inline-flex items-center gap-1.5 text-ink-muted">
        <span
          aria-hidden="true"
          className={cn('size-1.5 rounded-full', professional ? 'bg-accent' : 'bg-ink-subtle')}
        />
        {professional ? 'Professional · EzyEV' : 'Personal'}
      </span>
      <span aria-hidden="true">/</span>
      <span>{project.tagline}</span>
    </p>
  );
}

export function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  const { github, live } = project.links;
  if (!github && !live) return null;

  return (
    <ul className={cn('flex flex-wrap items-center gap-5 text-sm', className)}>
      {github ? (
        <li>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <SocialIcon platform="github" className="size-4" />
            <span className="nav-link-sweep">Source code</span>
            <ArrowUpRight
              className="size-3.5 text-ink-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
              aria-hidden="true"
            />
            <span className="sr-only"> for {project.name} (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {live ? (
        <li>
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <span className="nav-link-sweep">Live demo</span>
            <ArrowUpRight
              className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only"> of {project.name} (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
