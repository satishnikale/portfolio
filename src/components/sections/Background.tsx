import { ArrowUpRight } from 'lucide-react';
import { achievements, education } from '@/content/background';
import { profiles } from '@/content/site';
import { Container } from '../ui/Container';

export function Background() {
  return (
    <div className="border-t border-line py-24 sm:py-32">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-14">
        <section id="education" aria-labelledby="education-heading" className="lg:col-span-7" data-reveal>
          <div className="flex items-baseline justify-between border-b border-line pb-5">
            <h2 id="education-heading" className="display-heading text-3xl text-ink sm:text-4xl">
              Education.
            </h2>
            <span className="font-mono text-xs text-ink-subtle tabular">2021 – 2026</span>
          </div>

          <ol className="focus-list divide-y divide-line border-b border-line">
            {education.map((entry) => (
              <li
                key={entry.degree}
                className="focus-row grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-x-8"
              >
                <div>
                  <h3 className="text-lg font-medium tracking-tight text-ink">{entry.degree}</h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {entry.institution}, {entry.location}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="display-heading text-2xl text-accent tabular">{entry.score}</p>
                  <p className="mt-0.5 font-mono text-xs text-ink-subtle tabular">{entry.period}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="achievements" aria-labelledby="achievements-heading" className="lg:col-span-5" data-reveal>
          <div className="flex items-baseline justify-between border-b border-line pb-5">
            <h2 id="achievements-heading" className="display-heading text-3xl text-ink sm:text-4xl">
              Achievements.
            </h2>
            <span className="font-mono text-xs text-ink-subtle">Algorithms &amp; events</span>
          </div>

          <ul className="divide-y divide-line border-b border-line">
            {achievements.map((achievement) => (
              <li key={achievement} className="py-5 text-pretty text-[0.96875rem] leading-relaxed text-ink-muted">
                {achievement}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            {profiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span className="nav-link-sweep">{profile.label}</span>
                <ArrowUpRight
                  className="size-4 text-ink-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
