import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
  noBorder?: boolean;
}

export function Section({ id, title, intro, meta, children, className, noBorder = false }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(!noBorder && 'border-t border-line', 'py-20 sm:py-28', className)}
    >
      <Container>
        <div
          className="grid gap-6 border-b border-line pb-8 lg:grid-cols-12 lg:items-end"
          data-reveal
        >
          <div className="lg:col-span-8">
            <h2
              id={headingId}
              className="display-heading text-balance text-3xl leading-[1.03] text-ink sm:text-5xl"
            >
              {title}
            </h2>
            {intro ? (
              <p className="mt-4 max-w-[64ch] text-pretty text-[1.0625rem] leading-relaxed text-ink-muted">{intro}</p>
            ) : null}
          </div>
          {meta ? (
            <div className="font-mono text-xs text-ink-subtle tabular lg:col-span-4 lg:text-right">{meta}</div>
          ) : null}
        </div>
        <div className="mt-12 sm:mt-14">{children}</div>
      </Container>
    </section>
  );
}
