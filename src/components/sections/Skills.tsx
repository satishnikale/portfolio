'use client';

import { useState } from 'react';
import { skills } from '@/content/skills';
import { cn } from '@/lib/utils';
import { Section } from '../ui/Section';

const filters = [
  { id: 'all', label: 'All stack', categories: null },
  { id: 'frontend', label: 'Languages & UI', categories: ['Languages', 'Frontend'] },
  { id: 'backend', label: 'Backend & Data', categories: ['Backend', 'Databases', 'ORM & Validation'] },
  { id: 'ops', label: 'Cloud, Auth & Payments', categories: ['Cloud & DevOps', 'Auth & Payments'] },
] as const;

type FilterId = (typeof filters)[number]['id'];

export function Skills() {
  const [filter, setFilter] = useState<FilterId>('all');
  const totalTools = skills.reduce((sum, group) => sum + group.items.length, 0);

  const activeFilter = filters.find((f) => f.id === filter) ?? filters[0];
  const visibleGroups = activeFilter.categories
    ? skills.filter((group) => (activeFilter.categories as readonly string[]).includes(group.category))
    : skills;

  return (
    <Section
      id="skills"
      title="Technical stack."
      intro="Languages, frameworks, databases, and cloud infrastructure used to build and operate production systems."
      meta={`${skills.length} domains · ${totalTools} technologies`}
    >
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter technical stack by domain" data-reveal>
        {filters.map((item) => {
          const selected = item.id === filter;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setFilter(item.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-[0.97]',
                selected
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line bg-transparent text-ink-muted hover:border-line-strong hover:text-ink',
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Focus-dimming Swiss typographic stack rows — zero boxed pills */}
      <dl className="focus-list divide-y divide-line border-y border-line" data-reveal>
        {visibleGroups.map((group) => (
          <div key={group.category} className="focus-row grid gap-3 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8">
            <dt className="font-mono text-xs text-ink-subtle lg:col-span-3">{group.category}</dt>
            <dd className="lg:col-span-9">
              <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-2" aria-label={group.category}>
                {group.items.map((item, idx) => (
                  <li key={item} className="inline-flex items-baseline gap-3">
                    <span className="text-base font-medium tracking-tight text-ink transition-colors hover:text-accent sm:text-[1.0625rem]">
                      {item}
                    </span>
                    {idx < group.items.length - 1 ? (
                      <span aria-hidden="true" className="text-line-strong">
                        /
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
