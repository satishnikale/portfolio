import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { site, socials } from '@/content/site';
import type { ResumeLinks } from '@/lib/resume';
import { ContactForm } from '../contact/ContactForm';
import { CopyEmailButton } from '../contact/CopyEmailButton';
import { Container } from '../ui/Container';
import { SocialIcon } from '../ui/SocialIcon';

export function Contact({ resume }: { resume?: ResumeLinks }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <h2
              id="contact-heading"
              className="display-heading text-balance text-4xl leading-[0.98] text-ink sm:text-6xl"
            >
              Let’s build something worth shipping.
            </h2>

            <p className="mt-6 max-w-[44ch] text-pretty text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              Open to full-time software engineering roles and focused freelance builds. Write directly or draft a note
              using the form.
            </p>

            <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="font-mono text-xs text-ink-subtle">Email</dt>
                <dd className="flex items-center gap-2.5">
                  <a
                    href={`mailto:${site.email}`}
                    className="font-mono text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                  >
                    {site.email}
                  </a>
                  <CopyEmailButton email={site.email} />
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <dt className="font-mono text-xs text-ink-subtle">Availability</dt>
                <dd className="flex items-center gap-2 font-medium text-positive">
                  <span className="size-2 rounded-full bg-positive" aria-hidden="true" />
                  Full-time roles &amp; freelance
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 py-4">
                <dt className="font-mono text-xs text-ink-subtle">Location</dt>
                <dd className="font-medium text-ink">{site.location}</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              {socials
                .filter((social) => social.platform !== 'email')
                .map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    <SocialIcon platform={social.platform} className="size-3.5" />
                    <span className="nav-link-sweep">{social.label}</span>
                    <ArrowUpRight
                      className="size-3.5 text-ink-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              {resume ? (
                <>
                  <a
                    href={resume.view}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    <FileText className="size-3.5" aria-hidden="true" />
                    <span className="nav-link-sweep">Resume</span>
                  </a>
                  <a
                    href={resume.download}
                    className="group inline-flex items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
                    aria-label="Download resume (PDF)"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    <span className="nav-link-sweep">PDF</span>
                  </a>
                </>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-2" data-reveal>
            <ContactForm email={site.email} />
          </div>
        </div>
      </Container>
    </section>
  );
}
