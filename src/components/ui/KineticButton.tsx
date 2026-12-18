'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'accent';
type Size = 'sm' | 'md' | 'lg';
type IconMode = 'right' | 'up-right' | 'none';

interface SharedProps {
  label: string;
  variant?: Variant;
  size?: Size;
  icon?: IconMode;
  leadingIcon?: ReactNode;
  className?: string;
}

interface LinkVariantProps extends SharedProps {
  href: string;
  external?: boolean;
  download?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}

interface ButtonVariantProps extends SharedProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}

export type KineticButtonProps = LinkVariantProps | ButtonVariantProps;

const surfaceStyles: Record<Variant, { base: string; curtain: string; hoverText: string }> = {
  primary: {
    base: 'border border-ink bg-ink text-canvas',
    curtain: 'bg-accent',
    hoverText: 'group-hover/kb:border-accent group-hover/kb:text-[#f8f7f4] dark:group-hover/kb:text-[#09090b]',
  },
  secondary: {
    base: 'border border-line-strong bg-transparent text-ink',
    curtain: 'bg-ink',
    hoverText: 'group-hover/kb:border-ink group-hover/kb:text-canvas',
  },
  accent: {
    base: 'border border-accent bg-accent text-[#f8f7f4] dark:text-[#09090b]',
    curtain: 'bg-ink',
    hoverText: 'group-hover/kb:border-ink group-hover/kb:text-canvas',
  },
};

const sizeStyles: Record<Size, string> = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-11 px-5 text-[0.9375rem]',
  lg: 'min-h-[3.25rem] px-7 text-base',
};

function ArrowChase({ mode }: { mode: IconMode }) {
  if (mode === 'none') return null;
  const Icon = mode === 'right' ? ArrowRight : ArrowUpRight;
  return (
    <span className={cn('arrow-chase-wrap', mode === 'right' && 'arrow-chase-right')} aria-hidden="true">
      <span className="arrow-chase-out">
        <Icon className="size-4" strokeWidth={1.85} />
      </span>
      <span className="arrow-chase-in">
        <Icon className="size-4" strokeWidth={1.85} />
      </span>
    </span>
  );
}

export function KineticButton(props: KineticButtonProps) {
  const {
    label,
    variant = 'primary',
    size = 'md',
    icon = 'right',
    leadingIcon,
    className,
    ariaLabel,
  } = props;

  const outerRef = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = outerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setOffset({ x: relX * 6, y: relY * 5 });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const style = surfaceStyles[variant];
  const inner = (
    <span
      className={cn('kinetic-btn-surface', style.base, style.hoverText, sizeStyles[size])}
      style={
        offset.x !== 0 || offset.y !== 0
          ? { transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)` }
          : undefined
      }
    >
      <span className={cn('kinetic-btn-curtain', style.curtain)} aria-hidden="true" />
      {leadingIcon ? <span className="relative z-10 inline-flex shrink-0">{leadingIcon}</span> : null}
      <span className="kinetic-label-mask">
        <span className="kinetic-label-primary">{label}</span>
        <span className="kinetic-label-clone" aria-hidden="true">
          {label}
        </span>
      </span>
      <ArrowChase mode={icon} />
    </span>
  );

  if (typeof props.href === 'string') {
    const isInternalRoute = props.href.startsWith('/') && !props.external && !props.download;
    if (isInternalRoute) {
      return (
        <Link
          ref={(el) => {
            outerRef.current = el;
          }}
          href={props.href}
          aria-label={ariaLabel}
          onClick={props.onClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={cn('kinetic-btn group/kb', className)}
        >
          {inner}
        </Link>
      );
    }

    return (
      <a
        ref={(el) => {
          outerRef.current = el;
        }}
        href={props.href}
        aria-label={ariaLabel}
        download={props.download}
        onClick={props.onClick}
        {...(props.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn('kinetic-btn group/kb', className)}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={(el) => {
        outerRef.current = el;
      }}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      aria-label={ariaLabel}
      onClick={props.onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('kinetic-btn group/kb', className)}
    >
      {inner}
    </button>
  );
}
