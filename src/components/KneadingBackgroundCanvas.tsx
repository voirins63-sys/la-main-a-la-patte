import { useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';

export interface ScrollSequenceFrame {
  id: string;
  image: string;
  /** Fraction cropped from left edge so every frame shares identical pixel alignment & zero dark edge bars */
  cropLeft: number;
  /** Normalized oven flame center (0..1) inside the cropped frame for subtle live fire flicker */
  ovenX: number;
  ovenY: number;
}

interface KneadingBackgroundCanvasProps {
  frames: ScrollSequenceFrame[];
  /** Strictly scroll-driven progress (0 → 1) from the pinned hero track */
  scrollProgress: MotionValue<number>;
  /** Called only when the active integer frame index changes */
  onStepChange: (stepIndex: number) => void;
}

interface DustSpec {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

function drawLockedCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  cropLeft: number,
  zoom: number,
  alpha: number
) {
  if (alpha <= 0.005 || !img.complete || img.naturalWidth === 0) return;

  const srcX = img.naturalWidth * cropLeft;
  const srcW = img.naturalWidth * (1 - cropLeft);
  const srcH = img.naturalHeight;
  const srcAspect = srcW / srcH;
  const dstAspect = canvasW / canvasH;

  let baseW = canvasW;
  let baseH = canvasH;
  if (dstAspect > srcAspect) {
    baseW = canvasW;
    baseH = canvasW / srcAspect;
  } else {
    baseH = canvasH;
    baseW = canvasH * srcAspect;
  }

  const drawW = baseW * zoom;
  const drawH = baseH * zoom;

  // Keep the hands & dough prominently framed in the right-center visual stage
  const anchorX = dstAspect < 1.15 ? 0.72 : 0.62;
  const drawX = (canvasW - drawW) * anchorX;
  const drawY = (canvasH - drawH) * 0.5;

  ctx.globalAlpha = alpha;
  ctx.drawImage(img, srcX, 0, srcW, srcH, drawX, drawY, drawW, drawH);
}

/**
 * Pure mouse-wheel / scroll-driven stop-motion canvas.
 * No auto-play slideshow: every notch of scrolling advances or rewinds
 * the exact same locked camera shot of the pizzaiolo's hands kneading dough.
 */
export function KneadingBackgroundCanvas({
  frames,
  scrollProgress,
  onStepChange,
}: KneadingBackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onStepChangeRef = useRef(onStepChange);

  useEffect(() => {
    onStepChangeRef.current = onStepChange;
  }, [onStepChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const images: HTMLImageElement[] = frames.map((frame) => {
      const img = new Image();
      img.decoding = 'sync';
      img.src = frame.image;
      return img;
    });

    let width = 0;
    let height = 0;
    let dpr = 1;
    const dust: DustSpec[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedDust = () => {
      dust.length = 0;
      const count = Math.min(28, Math.max(14, Math.floor((width * height) / 50000)));
      for (let i = 0; i < count; i++) {
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.6 + Math.random() * 1.4,
          vx: (Math.random() - 0.35) * 8,
          vy: 5 + Math.random() * 10,
          alpha: 0.08 + Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    seedDust();

    const handleResize = () => {
      resize();
      seedDust();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let animId = 0;
    let lastTs = performance.now();
    let clock = 0;
    let lastStep = -1;
    let lastScroll = scrollProgress.get();
    let smoothVelocity = 0;

    const frameCount = frames.length;

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      clock += dt;

      const s = Math.max(0, Math.min(1, scrollProgress.get()));
      const deltaS = s - lastScroll;
      lastScroll = s;
      smoothVelocity += (deltaS * 90 - smoothVelocity) * 0.22;

      // Map scroll 0..1 across frame indices 0..(N-1)
      const exactPos = s * (frameCount - 1);
      const idxA = Math.min(frameCount - 1, Math.floor(exactPos));
      const idxB = Math.min(frameCount - 1, idxA + 1);
      const frac = exactPos - idxA;

      // Tight optical transition: crisp frame hold for ~40% of each step, swift natural motion blend in between
      let blend = 0;
      if (frac > 0.2 && frac < 0.8) {
        const u = (frac - 0.2) / 0.6;
        blend = u * u * (3 - 2 * u);
      } else if (frac >= 0.8) {
        blend = 1;
      }

      const activeIdx = Math.round(exactPos);
      if (activeIdx !== lastStep) {
        lastStep = activeIdx;
        onStepChangeRef.current(activeIdx);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#120F0D';
      ctx.fillRect(0, 0, width, height);

      // Gentle continuous zoom-in as you scroll through the kneading sequence
      const zoom = 1.0 + s * 0.045;

      const frameA = frames[idxA];
      const frameB = frames[idxB];
      const imgA = images[idxA];
      const imgB = images[idxB];

      // Draw crisp base frame
      drawLockedCover(ctx, imgA, width, height, frameA.cropLeft, zoom, 1);

      // Blend cleanly to next consecutive kneading gesture strictly as you scroll
      if (idxB !== idxA && blend > 0.005) {
        drawLockedCover(ctx, imgB, width, height, frameB.cropLeft, zoom, blend);
      }

      // Subtle living flame flicker strictly over the wood-fired oven arch in the background
      if (!prefersReduced) {
        const ovenX = width * frameA.ovenX;
        const ovenY = height * frameA.ovenY;
        const flicker =
          0.5 +
          0.28 * Math.sin(clock * 6.8) +
          0.14 * Math.sin(clock * 12.7 + 1.1) +
          0.08 * Math.cos(clock * 18.4);
        const radius = Math.max(width, height) * (0.18 + flicker * 0.04);

        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 1;
        const grad = ctx.createRadialGradient(ovenX, ovenY, 0, ovenX, ovenY, radius);
        grad.addColorStop(0, `rgba(255, 134, 52, ${(0.18 + flicker * 0.1).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(194, 46, 28, ${(0.08 + flicker * 0.05).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(194, 46, 28, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();

        // Fine suspended flour dust stirred directly by mouse-wheel speed
        const boost = Math.min(Math.abs(smoothVelocity), 4.5);
        const dir = smoothVelocity >= 0 ? -1 : 1;
        ctx.globalCompositeOperation = 'source-over';
        for (const p of dust) {
          p.x += (p.vx + Math.sin(clock + p.phase) * 5) * dt - boost * 14 * dt;
          p.y += p.vy * dt + boost * 36 * dir * dt;

          if (p.y > height + 8) {
            p.y = -8;
            p.x = Math.random() * width;
          } else if (p.y < -8) {
            p.y = height + 8;
            p.x = width * 0.25 + Math.random() * width * 0.75;
          }
          if (p.x > width + 8) p.x = -8;
          if (p.x < -8) p.x = width + 8;

          ctx.globalAlpha = Math.min(0.45, p.alpha + boost * 0.04);
          ctx.fillStyle = '#F5F5F3';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [frames, scrollProgress]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
