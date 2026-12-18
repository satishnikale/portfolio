import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profiles, site, socials } from '@/content/site';
import type { ResumeLinks } from '@/lib/resume';
import { Container } from '../ui/Container';
import { SocialIcon } from '../ui/SocialIcon';

const footerLinks = [
  { id: 'projects', label: 'Work' },
  { id: 'systems', label: 'Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export function SiteFooter({ resume }: { resume?: ResumeLinks }) {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display-heading text-2xl text-ink sm:text-3xl">{site.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              {site.title} · {site.role} at {site.company}, {site.location}.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 inline-block font-mono text-xs text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
            >
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-4">
            <p className="font-mono text-xs text-ink-subtle">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-ink-muted">
              {footerLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`/#${id}`} className="nav-link-sweep inline-block py-0.5 transition-colors hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-xs text-ink-subtle">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    {...(social.platform !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-ink"
                  >
                    <SocialIcon platform={social.platform} className="size-3.5" />
                    <span className="nav-link-sweep">{social.label}</span>
                  </a>
                </li>
              ))}
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                  >
                    <span className="nav-link-sweep">{profile.label}</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
              {resume ? (
                <li>
                  <a
                    href={resume.view}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                  >
                    <span className="nav-link-sweep">Resume (PDF)</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p className="tabular">
            © {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
          </p>
          <a
            href="#main"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
