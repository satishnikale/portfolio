import { experience } from '@/content/experience';
import { formatMonth } from '@/lib/utils';
import { Section } from '../ui/Section';

export function Experience() {
  const company = experience[0];
  const [foundingRole, internRole] = company.roles;

  return (
    <Section
      id="experience"
      title="Experience."
      intro="Joined EzyEV Technologies as an intern and moved into a Founding Engineer role — owning backend architecture, payments, data pipelines, and cloud deployments."
      meta={`${formatMonth(internRole.start)} – ${formatMonth(foundingRole.end)}`}
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start" data-reveal>
          <h3 className="display-heading text-2xl text-ink sm:text-3xl">{company.name}</h3>
          <p className="mt-2 font-mono text-xs text-ink-subtle tabular">
            {foundingRole.location} · {company.roles.length} roles
          </p>

          <ol className="mt-8 space-y-4 border-l border-line pl-5 text-sm">
            <li>
              <p className="font-medium text-ink">{foundingRole.title}</p>
              <p className="font-mono text-xs text-accent tabular">
                {formatMonth(foundingRole.start)} – Present
              </p>
            </li>
            <li>
              <p className="text-ink-muted">{internRole.title}</p>
              <p className="font-mono text-xs text-ink-subtle tabular">
                {formatMonth(internRole.start)} – {formatMonth(internRole.end)}
              </p>
            </li>
          </ol>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          {company.roles.map((role, roleIdx) => (
            <article key={role.title} data-reveal className={roleIdx > 0 ? 'border-t border-line pt-12' : undefined}>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h4 className="display-heading text-2xl text-ink sm:text-3xl">{role.title}</h4>
                <p className="font-mono text-xs text-ink-subtle tabular">
                  <time dateTime={role.start}>{formatMonth(role.start)}</time>
                  {' – '}
                  {role.end === 'present' ? (
                    <span className="font-medium text-accent">Present</span>
                  ) : (
                    <time dateTime={role.end}>{formatMonth(role.end)}</time>
                  )}
                </p>
              </div>

              {role.summary ? (
                <p className="mt-3 max-w-[62ch] text-pretty text-base leading-relaxed text-ink">{role.summary}</p>
              ) : null}

              <ul className="focus-list mt-6 divide-y divide-line border-y border-line">
                {role.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="focus-row py-4 text-pretty text-[0.96875rem] leading-relaxed text-ink-muted hover:text-ink"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-mono text-xs leading-relaxed text-ink-subtle">{role.stack.join(' / ')}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
