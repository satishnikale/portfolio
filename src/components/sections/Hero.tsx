import { ArrowUpRight, Download } from 'lucide-react';
import type { CSSProperties } from 'react';
import { site, socials } from '@/content/site';
import type { ResumeLinks } from '@/lib/resume';
import { Container } from '../ui/Container';
import { CountUpMetric } from '../ui/CountUpMetric';
import { KineticButton } from '../ui/KineticButton';
import { SocialIcon } from '../ui/SocialIcon';
import { SignalFieldCanvas } from './SignalFieldCanvas';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;

const metrics = [
  {
    value: 200,
    suffix: '+',
    label: 'Client Supabase queries centralized into Node.js APIs',
  },
  {
    value: 60,
    prefix: '~',
    suffix: '%',
    label: 'Execution time cut on rider battery-swap Edge Functions',
  },
  {
    value: 200,
    prefix: '<',
    suffix: 'ms',
    label: 'Real-time WebSocket stroke sync on Excalidraw',
  },
  {
    value: 40,
    prefix: '~',
    suffix: '%',
    label: 'Faster monorepo build times via Turborepo',
  },
] as const;

export function Hero({ resume }: { resume?: ResumeLinks }) {
  return (
    <section id="home" aria-labelledby="home-heading" className="pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20">
      <Container>
        {/* Monumental medium-weight Swiss display headline */}
        <h1
          id="home-heading"
          className="display-heading text-[clamp(3.35rem,9vw,6.85rem)] leading-[0.93] text-ink"
        >
          <span className="block overflow-hidden pb-2">
            <span className="animate-mask-rise block" style={delay(0)}>
              {site.name}
            </span>
          </span>
        </h1>

        {/* Clean open horizontal architectural bar — zero cards, pure hairline rhythm */}
        <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
          <div className="animate-rise lg:col-span-5" style={delay(120)}>
            <p className="text-lg font-medium tracking-tight text-ink sm:text-xl">{site.title}</p>
            <p className="mt-1.5 text-base text-ink-muted">
              {site.role} at <span className="text-ink">{site.company}</span> · {site.shortLocation}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-positive">
                <span className="size-1.5 rounded-full bg-positive" aria-hidden="true" />
                Open to roles &amp; freelance
              </span>
              {socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  {...(social.platform !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="group inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                >
                  <SocialIcon platform={social.platform} className="size-3.5" />
                  <span className="nav-link-sweep">{social.label}</span>
                  {social.platform !== 'email' ? (
                    <ArrowUpRight
                      className="size-3 text-ink-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              ))}
              {resume ? (
                <a
                  href={resume.download}
                  aria-label="Download resume (PDF)"
                  className="group inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  <span className="nav-link-sweep">PDF</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="animate-rise flex flex-col justify-between gap-7 lg:col-span-7" style={delay(190)}>
            <p className="max-w-[54ch] text-pretty text-lg leading-[1.6] text-ink-muted sm:text-[1.2rem]">
              I build production web applications, centralized Node.js APIs, Kafka and Redis pipelines, and AWS cloud
              infrastructure — owning systems end to end from PostgreSQL schema to deployment.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <KineticButton href="#projects" label="Explore selected work" variant="primary" size="lg" icon="right" />
              {resume ? (
                <KineticButton
                  href={resume.view}
                  external
                  label="View resume"
                  variant="secondary"
                  size="lg"
                  icon="up-right"
                />
              ) : null}
            </div>
          </div>
        </div>
      </Container>

      {/* Full-bleed interactive 60fps vector telemetry field — zero raster stock photography */}
      <div className="animate-rise mt-12 sm:mt-16" style={delay(260)}>
        <SignalFieldCanvas />
      </div>

      {/* Borderless hairline-separated engineering proof numbers */}
      <Container>
        <dl
          className="grid gap-8 border-b border-line py-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line"
          data-reveal
        >
          {metrics.map((item, idx) => (
            <div key={item.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8 lg:last:pr-0'}>
              <dt className="sr-only">{item.label}</dt>
              <dd className="display-heading text-4xl leading-none text-ink tabular sm:text-[2.85rem]">
                <CountUpMetric value={item.value} prefix={'prefix' in item ? item.prefix : ''} suffix={item.suffix} />
              </dd>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.label}</p>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
