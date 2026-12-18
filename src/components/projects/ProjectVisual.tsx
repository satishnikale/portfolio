'use client';

import { RotateCcw } from 'lucide-react';
import { type PointerEvent, useRef, useState } from 'react';
import type { Project } from '@/content/types';
import { cn } from '@/lib/utils';

type Stroke = {
  color: string;
  points: Array<[number, number]>;
};

const PALETTE = [
  { id: 'amber', label: 'Amber ink', hex: '#e8a838' },
  { id: 'bone', label: 'Chalk ink', hex: '#f4f4f0' },
  { id: 'mint', label: 'Emerald ink', hex: '#4ade80' },
] as const;

const SEED_STROKES: Stroke[] = [
  {
    color: '#e8a838',
    points: [
      [58, 178],
      [104, 152],
      [152, 184],
      [204, 154],
      [252, 172],
      [298, 142],
    ],
  },
];

function pathFromPoints(points: Array<[number, number]>) {
  if (points.length === 0) return '';
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
}

function WhiteboardSpecimen() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<Stroke[]>(SEED_STROKES);
  const [activeColor, setActiveColor] = useState<string>(PALETTE[0].hex);
  const [drawing, setDrawing] = useState(false);

  function pointFromEvent(event: PointerEvent<SVGSVGElement>): [number, number] | null {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    return [((event.clientX - rect.left) / rect.width) * 520, ((event.clientY - rect.top) / rect.height) * 250];
  }

  function handlePointerDown(event: PointerEvent<SVGSVGElement>) {
    const pt = pointFromEvent(event);
    if (!pt) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDrawing(true);
    setStrokes((prev) => [...prev, { color: activeColor, points: [pt] }]);
  }

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    if (!drawing) return;
    const pt = pointFromEvent(event);
    if (!pt) return;
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      const last = next[next.length - 1];
      next[next.length - 1] = { ...last, points: [...last.points, pt] };
      return next;
    });
  }

  const userStrokeCount = Math.max(0, strokes.length - SEED_STROKES.length);

  return (
    <div className="flex flex-col border-y border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-2.5 font-mono text-[0.72rem] text-ink-subtle">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="text-ink">Interactive canvas</span>
          <span className="hidden sm:inline">· drag to draw</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" role="group" aria-label="Stroke color">
            {PALETTE.map((swatch) => (
              <button
                key={swatch.id}
                type="button"
                aria-label={swatch.label}
                aria-pressed={activeColor === swatch.hex}
                onClick={() => setActiveColor(swatch.hex)}
                className={cn(
                  'size-3.5 rounded-full border transition-transform',
                  activeColor === swatch.hex ? 'scale-125 border-ink' : 'border-line-strong hover:scale-110',
                )}
                style={{ backgroundColor: swatch.hex }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStrokes(SEED_STROKES)}
            className="inline-flex items-center gap-1 font-mono text-[0.72rem] text-ink-muted transition-colors hover:text-ink"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="relative aspect-[16/8] w-full touch-none select-none bg-[#0d0d10]">
        <svg
          ref={svgRef}
          viewBox="0 0 520 250"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => setDrawing(false)}
          onPointerCancel={() => setDrawing(false)}
          role="img"
          aria-label="Interactive collaborative whiteboard canvas. Click and drag to sketch strokes."
          className="h-full w-full cursor-crosshair"
        >
          {[62, 125, 188].map((y) => (
            <line key={y} x1="0" y1={y} x2="520" y2={y} stroke="rgba(244,244,240,0.05)" strokeWidth="1" />
          ))}
          {[130, 260, 390].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="250" stroke="rgba(244,244,240,0.05)" strokeWidth="1" />
          ))}

          <rect
            x="48"
            y="42"
            width="162"
            height="68"
            rx="2"
            fill="rgba(232,168,56,0.08)"
            stroke="#e8a838"
            strokeWidth="1.25"
          />
          <text x="64" y="70" fill="#f4f4f0" fontSize="11" fontFamily="var(--font-geist-mono), monospace">
            ws://room/canvas
          </text>
          <text x="64" y="90" fill="#9b9ba4" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            Prisma · PostgreSQL
          </text>

          <rect
            x="304"
            y="46"
            width="164"
            height="60"
            rx="2"
            fill="rgba(244,244,240,0.03)"
            stroke="rgba(244,244,240,0.32)"
            strokeWidth="1.25"
          />
          <text x="320" y="73" fill="#f4f4f0" fontSize="11" fontFamily="var(--font-geist-mono), monospace">
            &lt;200ms sync
          </text>
          <text x="320" y="91" fill="#9b9ba4" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">
            JWT room auth
          </text>

          <path
            d="M210 76 L300 76"
            stroke="#e8a838"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            className="animate-signal-flow"
          />

          {strokes.map((stroke, idx) => (
            <path
              key={idx}
              d={pathFromPoints(stroke.points)}
              fill="none"
              stroke={stroke.color}
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          <g transform="translate(302 138)">
            <path d="M0 0 L0 12 L3.5 9 L6 15 L8.5 14 L5.5 8 L10.5 8 Z" fill="#e8a838" />
            <text x="14" y="21" fontSize="9.5" fill="#e8a838" fontFamily="var(--font-geist-mono), monospace">
              peer_b
            </text>
          </g>
        </svg>
      </div>

      <div className="flex items-center justify-between px-4 py-2 font-mono text-[0.7rem] text-ink-subtle tabular">
        <span>{userStrokeCount > 0 ? `${userStrokeCount} stroke${userStrokeCount === 1 ? '' : 's'} drawn` : 'Interactive drawing sample'}</span>
        <span>Turborepo -40% builds</span>
      </div>
    </div>
  );
}

const PIPELINE_STAGES = [
  {
    id: 'iot',
    label: 'IoT APIs',
    meta: 'telemetry',
    detail: 'Fetches vehicle and battery telemetry from connected IoT endpoints across EzyEV fleets.',
  },
  {
    id: 'kafka',
    label: 'Apache Kafka',
    meta: 'stream',
    detail: 'Decouples telemetry ingestion through event-driven streaming topics.',
  },
  {
    id: 'bullmq',
    label: 'BullMQ + Redis',
    meta: 'queue',
    detail: 'Executes heavy computation in Redis-backed background workers off the request path.',
  },
  {
    id: 'reports',
    label: 'Cron Reports',
    meta: 'schedule',
    detail: 'Outputs scheduled business reports for rider kilometres travelled and energy consumption.',
  },
] as const;

function PipelineSpecimen() {
  const [stageId, setStageId] = useState<(typeof PIPELINE_STAGES)[number]['id']>('bullmq');
  const active = PIPELINE_STAGES.find((s) => s.id === stageId) ?? PIPELINE_STAGES[2];

  return (
    <div className="flex flex-col border-y border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[0.72rem] text-ink-subtle">
        <span className="text-ink">Event-driven reporting pipeline</span>
        <span>Select any stage</span>
      </div>

      {/* Single flat schematic diagram with animated signal pulse */}
      <div className="px-4 py-8 sm:px-6">
        <svg viewBox="0 0 600 54" className="mb-6 hidden h-10 w-full sm:block" aria-hidden="true">
          <line x1="65" y1="27" x2="535" y2="27" stroke="var(--line-strong)" strokeWidth="1" />
          <line
            x1="65"
            y1="27"
            x2="535"
            y2="27"
            stroke="var(--accent)"
            strokeWidth="1.5"
            strokeDasharray="6 18"
            className="animate-signal-flow"
          />
          {[65, 222, 378, 535].map((cx, idx) => {
            const selected = PIPELINE_STAGES[idx].id === stageId;
            return (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="27"
                  r={selected ? 7 : 4.5}
                  fill={selected ? 'var(--accent)' : 'var(--canvas)'}
                  stroke={selected ? 'var(--accent)' : 'var(--line-strong)'}
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
        </svg>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label="Pipeline stages">
          {PIPELINE_STAGES.map((stage) => {
            const selected = stage.id === stageId;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setStageId(stage.id)}
                className={cn(
                  'border-t-2 pt-3 text-left transition-colors duration-200',
                  selected ? 'border-accent text-ink' : 'border-line text-ink-muted hover:border-line-strong hover:text-ink',
                )}
              >
                <span className="block text-sm font-medium">{stage.label}</span>
                <span className="mt-0.5 block font-mono text-[0.7rem] text-ink-subtle">{stage.meta}</span>
              </button>
            );
          })}
        </div>

        <p role="tabpanel" className="mt-6 border-t border-line pt-4 text-sm leading-relaxed text-ink-muted">
          <span className="mr-2 font-mono text-xs text-accent">{active.label} —</span>
          {active.detail}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[0.7rem] text-ink-subtle">
        <span>Architecture schematic</span>
        <span>Proprietary · EzyEV Technologies</span>
      </div>
    </div>
  );
}

const DIFF_LINES = [
  { num: '14', kind: 'ctx', code: 'export async function handlePullRequestWebhook(payload: PRPayload) {' },
  {
    num: '15',
    kind: 'del',
    code: '-  const feedback = await gemini.review(await fetchDiff(payload.url));',
    note: 'Blocking inline LLM calls inside the GitHub webhook risks timeouts on large pull requests.',
  },
  {
    num: '16',
    kind: 'add',
    code: '+  await reviewQueue.add("analyze-pr", { repo: payload.repo, pr: payload.number });',
    note: 'Offloads PR diff analysis to Redis-backed BullMQ workers before posting automated feedback.',
  },
  { num: '17', kind: 'ctx', code: '   return Response.json({ status: "queued" }, { status: 202 });' },
  { num: '18', kind: 'ctx', code: '}' },
] as const;

function ReviewSpecimen() {
  const [selectedLine, setSelectedLine] = useState<'15' | '16'>('16');
  const active = DIFF_LINES.find((l) => l.num === selectedLine);

  return (
    <div className="flex flex-col border-y border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[0.72rem] text-ink-subtle">
        <span className="text-ink">Pull request diff inspection</span>
        <span>Click highlighted lines</span>
      </div>

      <div className="overflow-x-auto bg-[#0d0d10] px-4 py-5 font-mono text-xs leading-relaxed text-[#f4f4f0]">
        {DIFF_LINES.map((line) => {
          const clickable = line.kind === 'del' || line.kind === 'add';
          const isSelected = line.num === selectedLine;
          if (!clickable) {
            return (
              <div key={line.num} className="flex gap-4 px-2 py-1 text-[#73737d]">
                <span className="w-5 shrink-0 select-none text-right tabular">{line.num}</span>
                <span className="whitespace-pre">{line.code}</span>
              </div>
            );
          }

          return (
            <button
              key={line.num}
              type="button"
              onClick={() => setSelectedLine(line.num as '15' | '16')}
              aria-pressed={isSelected}
              className={cn(
                'flex w-full gap-4 px-2 py-1 text-left transition-colors',
                line.kind === 'add' ? 'text-[#4ade80]' : 'text-[#f87171]',
                isSelected ? 'bg-white/10' : 'hover:bg-white/5',
              )}
            >
              <span className="w-5 shrink-0 select-none text-right opacity-65 tabular">{line.num}</span>
              <span className="whitespace-pre">{line.code}</span>
            </button>
          );
        })}
      </div>

      <div className="border-t border-line px-4 py-3.5 text-sm leading-relaxed text-ink-muted">
        <span className="mr-2 font-mono text-xs text-accent">Line {selectedLine} ·</span>
        {'note' in (active ?? {}) ? (active as { note: string }).note : null}
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[0.7rem] text-ink-subtle">
        <span>Illustrative workflow sample</span>
        <span>Next.js · BullMQ · Gemini</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ visual, className }: { visual: Project['visual']; className?: string }) {
  return (
    <div className={className}>
      {visual === 'whiteboard' ? (
        <WhiteboardSpecimen />
      ) : visual === 'pipeline' ? (
        <PipelineSpecimen />
      ) : (
        <ReviewSpecimen />
      )}
    </div>
  );
}
