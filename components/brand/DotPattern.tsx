'use client';

import { useEffect, useRef } from 'react';

/* The dot pattern (§5.1): a gold halftone that bleeds off the TOP-RIGHT corner
   — densest at the edge, fading inward. Now alive:
   - a slow idle shimmer (per-dot phase) so the gold quietly breathes, and
   - a cursor "spotlight": dots near the pointer brighten and swell, so the gold
     responds as you move across the cover.
   Both are disabled under prefers-reduced-motion (renders the static halftone).
   Decorative + pointer-transparent, so it never blocks clicks. */

interface Dot {
  cx: number;
  cy: number;
  r: number; // base radius
  o: number; // base opacity
  phase: number;
}

export default function DotPattern({
  cols = 14,
  rows = 10,
  gap = 26,
  maxR = 6,
  maxWidth = '60%',
  className,
}: {
  cols?: number;
  rows?: number;
  gap?: number;
  maxR?: number;
  maxWidth?: string;
  className?: string;
}) {
  const w = cols * gap;
  const h = rows * gap;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const circleRefs = useRef<(SVGCircleElement | null)[]>([]);

  const dots: Dot[] = [];
  const maxDist = Math.hypot(cols - 1, rows - 1);
  const round = (n: number) => Math.round(n * 1000) / 1000;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const dist = Math.hypot(cols - 1 - c, r) / maxDist;
      const falloff = Math.pow(1 - dist, 1.7);
      if (falloff <= 0.04) continue;
      dots.push({
        cx: c * gap + gap / 2,
        cy: r * gap + gap / 2,
        r: round(Math.max(0.5, maxR * falloff)),
        o: round(Math.min(1, 0.25 + falloff)),
        // deterministic per-dot phase (no Math.random — SSR-safe)
        phase: round(((c * 13 + r * 7) % 628) / 100),
      });
    }
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const svg = svgRef.current;
    if (!svg) return;

    // Pointer in viewBox coordinates; starts far away (no influence).
    const ptr = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0) return;
      ptr.x = ((e.clientX - rect.left) / rect.width) * w;
      ptr.y = ((e.clientY - rect.top) / rect.height) * h;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const R = gap * 4; // spotlight radius (viewBox units)
    let raf = 0;
    let running = true;
    let t0 = 0;

    const frame = (ts: number) => {
      if (!t0) t0 = ts;
      const t = (ts - t0) / 1000;
      for (let i = 0; i < dots.length; i++) {
        const el = circleRefs.current[i];
        if (!el) continue;
        const d = dots[i];
        // idle shimmer
        const shimmer = 0.86 + 0.14 * Math.sin(t * 1.1 + d.phase);
        let o = d.o * shimmer;
        let r = d.r;
        // cursor spotlight
        const dx = d.cx - ptr.x;
        const dy = d.cy - ptr.y;
        const dd = Math.hypot(dx, dy);
        if (dd < R) {
          const k = (1 - dd / R) ** 2;
          o = Math.min(1, o + 0.55 * k);
          r = d.r * (1 + 0.9 * k);
        }
        el.setAttribute('r', r.toFixed(2));
        el.setAttribute('opacity', o.toFixed(3));
      }
      if (running) raf = requestAnimationFrame(frame);
    };

    // Pause when scrolled out of view (perf).
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(frame);
        } else if (!entry.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    io.observe(svg);
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      className={className}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        maxWidth,
        height: 'auto',
        pointerEvents: 'none',
      }}
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          ref={(el) => {
            circleRefs.current[i] = el;
          }}
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          fill="var(--color-gold)"
          opacity={d.o}
        />
      ))}
    </svg>
  );
}
