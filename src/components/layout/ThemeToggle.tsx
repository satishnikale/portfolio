'use client';

import { Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';

const THEME_EVENT = 'themechange';

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

const getIsDark = () => document.documentElement.classList.contains('dark');

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getIsDark, () => true);

  function toggle() {
    const root = document.documentElement;
    const next = !root.classList.contains('dark');

    root.classList.add('theme-switching');
    root.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      // Storage can be unavailable; the toggle still updates this session.
    }
    window.dispatchEvent(new Event(THEME_EVENT));
    requestAnimationFrame(() => root.classList.remove('theme-switching'));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="group relative inline-flex size-10 items-center justify-center overflow-hidden rounded-full border border-line text-ink-muted transition-colors duration-200 hover:border-line-strong hover:text-ink active:scale-95"
    >
      <Sun
        className="hidden size-[1.05rem] transition-transform duration-500 ease-out group-hover:rotate-45 dark:block"
        strokeWidth={1.65}
        aria-hidden="true"
      />
      <Moon
        className="size-[1.05rem] transition-transform duration-500 ease-out group-hover:-rotate-12 dark:hidden"
        strokeWidth={1.65}
        aria-hidden="true"
      />
    </button>
  );
}
