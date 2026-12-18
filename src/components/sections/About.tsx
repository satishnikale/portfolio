import { about } from '@/content/about';
import { Container } from '../ui/Container';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start" data-reveal>
            <h2
              id="about-heading"
              className="display-heading text-balance text-3xl leading-[1.03] text-ink sm:text-5xl"
            >
              Owning systems from schema to production.
            </h2>

            <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="font-mono text-xs text-ink-subtle">Production tenure</dt>
                <dd className="text-right text-ink">Nearly a year in production</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="font-mono text-xs text-ink-subtle">Team role</dt>
                <dd className="text-right text-ink">Founders &amp; mentoring interns</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="font-mono text-xs text-ink-subtle">Exploring now</dt>
                <dd className="text-right text-accent">AI agents &amp; automation</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div
              className="max-w-[64ch] space-y-5 text-pretty text-[1.0625rem] leading-[1.72] text-ink-muted"
              data-reveal
            >
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className={i === 0 ? 'font-medium text-ink' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14" data-reveal>
              <div className="flex items-baseline justify-between border-b border-line pb-4">
                <h3 className="display-heading text-2xl text-ink">Where I spend my time</h3>
                <span className="font-mono text-xs text-ink-subtle tabular">{about.focusAreas.length} disciplines</span>
              </div>

              <dl className="focus-list divide-y divide-line border-b border-line">
                {about.focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="focus-row group grid gap-1.5 py-4 sm:grid-cols-[13.5rem_1fr] sm:items-baseline sm:gap-6"
                  >
                    <dt className="font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
                      {area.title}
                    </dt>
                    <dd className="text-sm leading-relaxed text-ink-muted">{area.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
