'use client';

import { ArrowUpRight, Download, FileText, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type CSSProperties, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { site, socials } from '@/content/site';
import type { ResumeLinks } from '@/lib/resume';
import { cn } from '@/lib/utils';
import { Container } from '../ui/Container';
import { KineticButton } from '../ui/KineticButton';
import { ScrollProgressBar } from '../ui/ScrollProgressBar';
import { SocialIcon } from '../ui/SocialIcon';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { id: 'projects', label: 'Work' },
  { id: 'systems', label: 'Systems' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const;

type SectionId = (typeof navLinks)[number]['id'];

function subscribeToScroll(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
}

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export function SiteHeader({ resume }: { resume?: ResumeLinks }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const active = useActiveSection(isHome);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 12, () => false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  useEffect(() => {
    if (!menuOpen) return;
    const { body } = document;
    body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const onBreakpoint = () => desktop.matches && setMenuOpen(false);

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,border-color] duration-200',
        scrolled || menuOpen ? 'border-line bg-canvas/90 backdrop-blur-md' : 'border-transparent bg-canvas',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
      >
        Skip to content
      </a>

      <Container className="flex h-[4.5rem] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Link href="/" className="group inline-flex items-baseline gap-2.5 whitespace-nowrap">
            <span className="display-heading text-xl text-ink transition-colors group-hover:text-accent">
              {site.name}
            </span>
            <span className="hidden font-mono text-[0.72rem] text-ink-subtle xl:inline">{site.shortLocation}</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6">
              {navLinks.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={hrefFor(id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'nav-link-sweep inline-flex items-center py-1 text-[0.9375rem] font-medium transition-colors',
                        isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                      )}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {resume ? (
            <KineticButton
              href={resume.view}
              external
              label="Resume"
              variant="secondary"
              size="sm"
              icon="up-right"
              className="hidden sm:inline-flex"
            />
          ) : null}
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-line-strong md:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <ScrollProgressBar />

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-canvas md:hidden"
      >
        <Container className="flex min-h-full flex-col justify-between py-8">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-line border-y border-line">
              {navLinks.map(({ id, label }, i) => (
                <li key={id} className="animate-rise" style={{ '--delay': `${i * 35}ms` } as CSSProperties}>
                  <a
                    href={hrefFor(id)}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === id ? 'true' : undefined}
                    className="display-heading group flex items-center justify-between py-4 text-3xl text-ink transition-colors hover:text-accent"
                  >
                    {label}
                    <ArrowUpRight className="size-5 text-ink-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-6">
            {resume ? (
              <div className="flex flex-wrap gap-3">
                <KineticButton
                  href={resume.view}
                  external
                  label="View resume"
                  variant="primary"
                  icon="up-right"
                  leadingIcon={<FileText className="size-4" aria-hidden="true" />}
                />
                <KineticButton
                  href={resume.download}
                  label="Download PDF"
                  variant="secondary"
                  icon="none"
                  leadingIcon={<Download className="size-4" aria-hidden="true" />}
                />
              </div>
            ) : null}

            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-ink-muted">
              {socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    {...(social.platform !== 'email' && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="inline-flex items-center gap-2 text-sm hover:text-ink"
                  >
                    <SocialIcon platform={social.platform} />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </header>
  );
}
