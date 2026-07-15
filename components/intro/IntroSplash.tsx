'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './IntroSplash.module.css';

/* Intro splash — an exact replica of the oystergroup.ca loading animation,
   rebuilt on our token system (§5.2, the gold dot as the through-line).

   Sequence (first visit per browser session only):
     1. Ink cover overlay; scroll locked (set pre-paint by INTRO_BOOT via
        html[data-intro="play"]).
     2. The serif "Oyster Group." wordmark DRAWS ITSELF IN — the client's own
        Lottie (frames 0→56), recoloured once to Shell so it reads on Ink.
     3. The gold dot (the period) EXPANDS from its own spot to fill the screen
        as a solid gold field (scale about the dot's centre, ~1s, expo ease).
     4. That gold field SHRINKS and flies up to land on the header logo's
        printed gold period (~1.15s), then dissolves — and the page is live.

   The whole thing is a single continuous gold gesture. It is gated to once per
   session, never renders under prefers-reduced-motion (handled pre-paint in
   INTRO_BOOT), traps no focus, and tears itself fully out of the DOM when done.
   lottie-web is dynamically imported so it only loads on the first-session
   visit and never enters the shared route bundle. */

// The wordmark draw occupies frames 0→56 of the client's Lottie; the frames
// after that are their original zoom, which we replace with WAAPI below.
const DRAW_SEGMENT: [number, number] = [0, 56];
const DRAW_DELAY = 250; // ms — matches their setTimeout before playing
const LOTTIE_PATH = '/logo/oyster-wordmark-lottie.json';

// Their two custom eases, ported from the SVG cubic path data in their
// site-animations.js to cubic-beziers.
const EASE_EXPAND = 'cubic-bezier(0.48, 0, 0.71, 1)'; // "in_out_slow_in" feel
const EASE_SHRINK = 'cubic-bezier(0.36, 0, 0.66, 1)';

const EXPAND_MS = 1000;
const SHRINK_MS = 1150;
// Fallback fraction for the dot centre within the wordmark box, used only if
// the rendered gold path can't be measured. Derived from the Lottie geometry
// (dot ≈ 458/500 across, 293/350 down of the 500×350 frame).
const DOT_FX = 0.917;
const DOT_FY = 0.837;

function prefersReduced() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function IntroSplash() {
  const [mounted, setMounted] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const goldRef = useRef<HTMLDivElement>(null);
  // Guard so the teardown/finale can only run once even if events double-fire.
  const doneRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    // Declared before the early-return branch so teardown() can safely clear
    // them even when we bail out immediately (repeat visit / reduced motion).
    let anim: { destroy: () => void; addEventListener: (e: string, cb: () => void) => void; playSegments: (s: [number, number], f: boolean) => void } | null = null;
    let drawTimer = 0;
    let safety = 0;
    let cancelled = false;

    // INTRO_BOOT decided this pre-paint. Anything other than "play" (repeat
    // visit, reduced motion, or a boot error) means: no intro — unmount.
    if (root.dataset.intro !== 'play' || prefersReduced()) {
      teardown(false);
      return;
    }

    // If anything stalls, never strand the user behind the overlay.
    safety = window.setTimeout(() => finish(), DRAW_DELAY + 8000);

    (async () => {
      try {
        // SVG-only ("light") build keeps the one-time payload small.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const lottie: any = (await import('lottie-web/build/player/lottie_light')).default;
        if (cancelled || !wordmarkRef.current) return;

        anim = lottie.loadAnimation({
          container: wordmarkRef.current,
          renderer: 'svg',
          loop: false,
          autoplay: false,
          path: LOTTIE_PATH,
        });

        anim!.addEventListener('DOMLoaded', () => {
          const svg = wordmarkRef.current?.querySelector('svg');
          svg?.setAttribute('aria-hidden', 'true');
          svg?.setAttribute('focusable', 'false');
        });
        anim!.addEventListener('complete', () => runExpand());

        drawTimer = window.setTimeout(() => {
          if (!cancelled) anim!.playSegments(DRAW_SEGMENT, true);
        }, DRAW_DELAY);
      } catch {
        // Lottie failed to load — skip straight to revealing the page.
        finish();
      }
    })();

    // Measure the rendered gold dot's centre + size, in page coordinates.
    function measureDot(): { cx: number; cy: number; w: number } | null {
      const box = wordmarkRef.current;
      if (!box) return null;
      const boxRect = box.getBoundingClientRect();
      // The gold dot is the smallest gold-filled path in the rendered SVG.
      const golds = Array.from(box.querySelectorAll<SVGGraphicsElement>('svg *')).filter(
        (el) => {
          const f = (el.getAttribute('fill') || getComputedStyle(el).fill || '').replace(/\s/g, '');
          return /rgb\(2(4[0-9]|5[0-5]),20[0-9],1[0-9]\)/.test(f) || /#f7ca0f/i.test(f);
        },
      );
      let rect: DOMRect | null = null;
      for (const el of golds) {
        const r = el.getBoundingClientRect();
        if (r.width && r.height && (!rect || r.width < rect.width)) rect = r;
      }
      if (rect && rect.width) {
        return { cx: rect.left + rect.width / 2, cy: rect.top + rect.height / 2, w: rect.width };
      }
      // Fallback: derive from the box geometry.
      const w = boxRect.width * 0.06; // ~dot diameter relative to wordmark
      return {
        cx: boxRect.left + boxRect.width * DOT_FX,
        cy: boxRect.top + boxRect.height * DOT_FY,
        w: Math.max(6, w),
      };
    }

    // Beat 3: scale the wordmark about the dot's centre so the gold dot grows
    // to blanket the screen, then hand off to a solid gold field.
    function runExpand() {
      if (cancelled || doneRef.current) return;
      const box = wordmarkRef.current;
      const gold = goldRef.current;
      if (!box || !gold) return finish();

      const dot = measureDot();
      if (!dot) return finish();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cx = vw / 2;
      const cy = vh / 2;
      const diag = Math.hypot(vw, vh);
      const scale = diag / dot.w + 10; // +10 overshoot guarantees full cover

      const boxRect = box.getBoundingClientRect();
      box.style.transformOrigin = `${dot.cx - boxRect.left}px ${dot.cy - boxRect.top}px`;

      // Unlock scroll now — matches their timeline (scroll frees as gold fills).
      root.dataset.intro = 'expanding';

      const grow = box.animate(
        [
          { transform: 'translate(0px, 0px) scale(1)' },
          { transform: `translate(${cx - dot.cx}px, ${cy - dot.cy}px) scale(${scale})` },
        ],
        { duration: EXPAND_MS, easing: EASE_EXPAND, fill: 'forwards' },
      );

      grow.onfinish = () => {
        // Hand off to a solid gold CIRCLE (a square with a 50% radius) big
        // enough to blanket the screen. The shrink is then a single uniform
        // scale, so the dot stays perfectly round the whole way down.
        const R = diag * 1.1; // ≥ viewport diagonal → full coverage
        gold.style.width = `${R}px`;
        gold.style.height = `${R}px`;
        gold.style.transformOrigin = '50% 50%';
        gold.style.transform = `translate(${cx - R / 2}px, ${cy - R / 2}px) scale(1)`;
        gold.style.display = 'block';
        box.style.visibility = 'hidden';
        if (overlayRef.current) {
          overlayRef.current.style.background = 'transparent';
          overlayRef.current.style.pointerEvents = 'none'; // page is live behind
        }
        runShrink(gold);
      };
    }

    // Beat 4: shrink the gold circle down onto the header's dot. The field is a
    // centred circle, so a single UNIFORM scale keeps it round throughout —
    // non-uniform scaling is what previously distorted it into an ellipse.
    function runShrink(gold: HTMLDivElement) {
      if (cancelled || doneRef.current) return;

      // Let the hero begin rising as the gold clears (their "0.55s in" cue).
      window.dispatchEvent(new Event('oyster:intro-hero'));

      const anchor = document.querySelector<HTMLElement>('[data-nav-logo-dot]');
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const R = Math.hypot(vw, vh) * 1.1; // must match the handoff circle size
      const start = `translate(${vw / 2 - R / 2}px, ${vh / 2 - R / 2}px) scale(1)`;
      const target = anchor?.getBoundingClientRect();

      gold.style.transformOrigin = '50% 50%'; // scale about the circle's centre

      if (!target || !target.width) {
        // No landing target — iris out from centre, staying circular.
        const iris = gold.animate(
          [
            { transform: start, opacity: 1 },
            { transform: `translate(${vw / 2 - R / 2}px, ${vh / 2 - R / 2}px) scale(0.01)`, opacity: 0 },
          ],
          { duration: SHRINK_MS, easing: EASE_SHRINK, fill: 'forwards' },
        );
        iris.onfinish = () => finish();
        return;
      }

      // FLIP: fly + uniformly shrink the circle onto the header's printed dot,
      // reaching it by 90% then cross-fading so the printed gold period takes
      // over. Uniform scale ⇒ the dot is a perfect circle at every frame.
      const tcx = target.left + target.width / 2;
      const tcy = target.top + target.height / 2;
      const landed = `translate(${tcx - R / 2}px, ${tcy - R / 2}px) scale(${target.width / R})`;
      const fly = gold.animate(
        [
          { transform: start, opacity: 1, offset: 0 },
          { transform: landed, opacity: 1, offset: 0.9 },
          { transform: landed, opacity: 0, offset: 1 },
        ],
        { duration: SHRINK_MS, easing: EASE_SHRINK, fill: 'forwards' },
      );
      fly.onfinish = () => finish();
    }

    // Mark played, release the lock, and remove the overlay from the DOM.
    function finish() {
      teardown(true);
    }

    function teardown(played: boolean) {
      if (doneRef.current) return;
      doneRef.current = true;
      try {
        if (played) sessionStorage.setItem('introPlayed', '1');
      } catch {
        /* sessionStorage unavailable — the overlay still tears down below */
      }
      // Ensure the hero is never left waiting behind a torn-down overlay.
      window.dispatchEvent(new Event('oyster:intro-hero'));
      root.dataset.intro = 'done';
      window.clearTimeout(drawTimer);
      window.clearTimeout(safety);
      anim?.destroy();
      setMounted(false);
    }

    return () => {
      cancelled = true;
      window.clearTimeout(drawTimer);
      window.clearTimeout(safety);
      anim?.destroy();
    };
    // Run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className={`intro-overlay ${styles.overlay}`}
      role="presentation"
      aria-hidden="true"
    >
      <div ref={wordmarkRef} className={styles.wordmark} />
      <div ref={goldRef} className={styles.gold} />
    </div>
  );
}
