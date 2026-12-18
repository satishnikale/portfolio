'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function SignalFieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = true;
    let phase = 0;

    // Smooth spring-damped pointer coordinates (normalized 0..1)
    const pointer = { tx: 0.62, ty: 0.48, x: 0.62, y: 0.48, active: 0, targetActive: 0 };

    const readTheme = () => {
      const dark = document.documentElement.classList.contains('dark');
      return {
        lineBase: dark ? [244, 244, 240] : [17, 17, 19],
        accent: dark ? '#e8a838' : '#b45309',
        tick: dark ? 'rgba(244, 244, 240, 0.24)' : 'rgba(17, 17, 19, 0.2)',
      };
    };

    let theme = readTheme();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(180, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical coordinate lines
      const cols = 6;
      ctx.lineWidth = 1;
      for (let c = 1; c < cols; c++) {
        const x = Math.round((width / cols) * c) + 0.5;
        ctx.strokeStyle = `rgba(${theme.lineBase[0]}, ${theme.lineBase[1]}, ${theme.lineBase[2]}, 0.055)`;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      const lineCount = 13;
      const accentIndex = 6;
      const steps = 72;
      const [r, g, b] = theme.lineBase;

      for (let i = 0; i < lineCount; i++) {
        const norm = i / (lineCount - 1);
        const baseY = height * (0.16 + norm * 0.68);
        const isAccent = i === accentIndex;
        const distFromCenter = Math.abs(norm - 0.5) * 2;

        ctx.beginPath();
        let accentMarkerX = 0;
        let accentMarkerY = 0;
        const markerStep = Math.floor(steps * (0.52 + 0.18 * Math.sin(t * 0.55)));

        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;

          const dx = u - pointer.x;
          const dy = norm - pointer.y;
          const dist = Math.hypot(dx * 1.4, dy);
          const pull = Math.exp(-dist * dist * 7.5) * (18 + pointer.active * 22);

          const wave1 = Math.sin(u * 5.2 + t * 0.9 + i * 0.34) * (10 + (1 - distFromCenter) * 8);
          const wave2 = Math.cos(u * 9.5 - t * 0.55 + i * 0.21) * 4.5;
          const ripple = Math.sin(dist * 12 - t * 2.2) * pull * 0.45;
          const y = baseY + wave1 + wave2 + ripple - (pointer.y - 0.5) * pull * 0.5;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          if (isAccent && s === markerStep) {
            accentMarkerX = x;
            accentMarkerY = y;
          }
        }

        if (isAccent) {
          ctx.strokeStyle = theme.accent;
          ctx.lineWidth = 1.45;
          ctx.stroke();

          // Precision telemetry cursor dot along the active trace
          ctx.fillStyle = theme.accent;
          ctx.beginPath();
          ctx.arc(accentMarkerX, accentMarkerY, 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = theme.tick;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(accentMarkerX, accentMarkerY - 12);
          ctx.lineTo(accentMarkerX, accentMarkerY + 12);
          ctx.stroke();
        } else {
          const alpha = 0.06 + (1 - distFromCenter) * 0.14;
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };

    const tick = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.075;
      pointer.y += (pointer.ty - pointer.y) * 0.075;
      pointer.active += (pointer.targetActive - pointer.active) * 0.08;

      if (!pausedRef.current && !reducedMotion) {
        phase += 0.014;
      }

      drawFrame(phase);

      if (inView && !reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.tx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointer.ty = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      pointer.targetActive = 1;
      if (reducedMotion) drawFrame(phase);
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    const themeObserver = new MutationObserver(() => {
      theme = readTheme();
      drawFrame(phase);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame(phase);
    });
    resizeObserver.observe(wrap);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        inView = visible;
        if (visible && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(tick);
        } else if (!visible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(wrap);

    resize();
    drawFrame(phase);
    if (!reducedMotion) rafId = window.requestAnimationFrame(tick);

    wrap.addEventListener('pointermove', onPointerMove, { passive: true });
    wrap.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative h-[13rem] w-full overflow-hidden border-y border-line sm:h-[15.5rem]"
      aria-label="Interactive harmonic signal field reacting to pointer movement"
    >
      <canvas ref={canvasRef} className="block size-full" />

      <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between px-4 font-mono text-[0.68rem] text-ink-subtle sm:px-6">
        <span>Interactive telemetry field · move cursor across waves</span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume waveform motion' : 'Pause waveform motion'}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas/85 px-2.5 py-1 text-[0.68rem] text-ink-muted backdrop-blur-sm transition-colors hover:border-line-strong hover:text-ink"
        >
          {paused ? <Play className="size-2.5" aria-hidden="true" /> : <Pause className="size-2.5" aria-hidden="true" />}
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>
    </div>
  );
}
