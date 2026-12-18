'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Container } from '../ui/Container';
import { KineticButton } from '../ui/KineticButton';

type Mode = 'before' | 'after';

const decisions = [
  {
    area: 'Data access & pagination',
    metric: '200+ queries centralized',
    before: {
      headline: 'Client-side database access',
      detail:
        'Over 200 Supabase queries lived directly in frontend code, coupling UI screens to schema details and straining large list queries.',
      flow: 'Browser UI → Direct Supabase calls (200+) → Offset reads',
    },
    after: {
      headline: 'Centralized Node.js APIs & cursors',
      detail:
        'Consolidated 200+ queries behind dedicated backend REST APIs with cursor-based PostgreSQL pagination for consistent control and responsive views.',
      flow: 'Web / App UI → Node.js REST APIs → PostgreSQL cursor pagination',
    },
  },
  {
    area: 'Rider battery swaps',
    metric: '~60% faster execution',
    before: {
      headline: 'Unoptimized swap Edge Functions',
      detail:
        'Battery-swap Edge Functions carried redundant work on the critical rider swap path, increasing wait times at swap stations.',
      flow: 'Swap request → Heavy Edge Function path → Higher latency',
    },
    after: {
      headline: 'Streamlined Supabase Edge Functions',
      detail:
        'Optimized the battery-swap Edge Functions at EzyEV to cut execution time by roughly 60% in production.',
      flow: 'Swap request → Optimized Edge Function → ~60% lower runtime',
    },
  },
  {
    area: 'IoT fleet reporting',
    metric: 'Async background jobs',
    before: {
      headline: 'Heavy telemetry math on demand',
      detail:
        'Aggregating vehicle and battery telemetry for rider kilometre and energy reports risked blocking live API traffic.',
      flow: 'IoT feeds → Synchronous request cycle → Slow reports',
    },
    after: {
      headline: 'Kafka, BullMQ & scheduled cron',
      detail:
        'Built an event-driven reporting system with Node.js, Apache Kafka, Redis-backed BullMQ queues, and cron jobs over IoT APIs.',
      flow: 'IoT APIs → Apache Kafka → Redis / BullMQ → Scheduled reports',
    },
  },
  {
    area: 'Billing, auth & cloud ops',
    metric: 'EC2, S3 & GitHub Actions',
    before: {
      headline: 'Fragmented payments & deploys',
      detail:
        'Needed unified order verification, role-scoped access across frontend and backend, and repeatable cloud releases.',
      flow: 'Manual checks → Ad-hoc sessions → Manual deploys',
    },
    after: {
      headline: 'Razorpay, JWT/RBAC & automated CI/CD',
      detail:
        'Integrated Razorpay orders, verification and webhooks, end-to-end JWT auth with RBAC, AWS EC2/S3 hosting, and GitHub Actions pipelines.',
      flow: 'Razorpay + webhooks → JWT + RBAC → AWS EC2/S3 via GitHub Actions',
    },
  },
] as const;

export function SystemsWorkbench() {
  const [mode, setMode] = useState<Mode>('after');

  return (
    <section id="systems" aria-labelledby="systems-heading" className="border-t border-line bg-surface py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 border-b border-line pb-10 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <h2
              id="systems-heading"
              className="display-heading text-balance text-3xl leading-[1.02] text-ink sm:text-5xl"
            >
              Production decisions at EzyEV.
            </h2>
            <p className="mt-4 max-w-[60ch] text-pretty text-[1.0625rem] leading-relaxed text-ink-muted">
              Switch between the bottleneck and what I shipped as Founding Engineer to inspect four backend changes in
              production.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:col-span-5 lg:items-end">
            <div
              role="group"
              aria-label="Compare architecture before and after changes"
              className="relative inline-grid grid-cols-2 rounded-full border border-line-strong bg-canvas p-1 font-mono text-xs"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute bottom-1 top-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                  mode === 'after' ? 'translate-x-full bg-ink' : 'translate-x-0 bg-ink',
                )}
              />
              <button
                type="button"
                aria-pressed={mode === 'before'}
                onClick={() => setMode('before')}
                className={cn(
                  'relative z-10 rounded-full px-5 py-2 font-medium transition-colors duration-200',
                  mode === 'before' ? 'text-canvas' : 'text-ink-muted hover:text-ink',
                )}
              >
                Before
              </button>
              <button
                type="button"
                aria-pressed={mode === 'after'}
                onClick={() => setMode('after')}
                className={cn(
                  'relative z-10 rounded-full px-5 py-2 font-medium transition-colors duration-200',
                  mode === 'after' ? 'text-canvas' : 'text-ink-muted hover:text-ink',
                )}
              >
                Shipped
              </button>
            </div>
          </div>
        </div>

        {/* Focus-dimming open hairline rows — zero cards */}
        <div className="focus-list divide-y divide-line border-b border-line" data-reveal>
          {decisions.map((item) => {
            const state = mode === 'after' ? item.after : item.before;
            return (
              <article
                key={item.area}
                className="focus-row grid gap-5 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-mono text-xs text-ink-subtle">{item.area}</h3>
                  <p
                    className={cn(
                      'mt-1.5 font-mono text-xs font-medium tabular',
                      mode === 'after' ? 'text-accent' : 'text-danger',
                    )}
                  >
                    {mode === 'after' ? item.metric : 'Initial bottleneck'}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="display-heading text-2xl leading-tight text-ink">{state.headline}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{state.detail}</p>
                </div>

                <div className="lg:col-span-4 lg:text-right">
                  <p className="font-mono text-xs leading-relaxed text-ink-muted">{state.flow}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink-muted">Full technical breakdown of the Kafka, BullMQ, and IoT reporting system:</p>
          <KineticButton
            href="/projects/ezyev-reporting-system"
            label="Read EzyEV reporting case study"
            variant="primary"
            size="md"
            icon="up-right"
          />
        </div>
      </Container>
    </section>
  );
}
