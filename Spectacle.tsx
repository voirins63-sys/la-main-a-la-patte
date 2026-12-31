import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { MENU_ITEMS } from '../data/menu';
import type { MenuItem } from '../types';

const STARS = ['la-burrata', 'arverne-aux-bois', 'diavola']
  .map((id) => MENU_ITEMS.find((m) => m.id === id))
  .filter((m): m is MenuItem => Boolean(m));

/** Grande pizza qui tourne avec le défilement et change de recette. */
export function PizzaSpin({ onCustomize }: { onCustomize: (item: MenuItem) => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  const rotate = useTransform(smooth, [0, 1], [0, reduced ? 0 : 540]);
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setIndex(Math.max(0, Math.min(STARS.length - 1, Math.floor(v * STARS.length))))
  );
  const item = STARS[index];
  if (!item) return null;

  return (
    <section ref={ref} aria-label="Nos pizzas vedettes" className="relative h-[300vh] bg-[#120F0D]">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center gap-6 overflow-hidden px-5 pt-16 text-center md:flex-row md:gap-16 md:text-left">
        <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center font-display italic text-[24vw] text-[#F2ECE2]/5">
          {item.name}
        </p>
        <motion.div style={{ rotate }} className="relative aspect-square w-[min(78vw,52svh)] shrink-0 overflow-hidden rounded-full shadow-[0_0_120px_rgba(226,104,40,0.45)] md:w-[min(46vw,74svh)]">
          {STARS.map((s, i) => (
            <img key={s.id} src={s.image} alt={i === index ? s.name : ''} className={`absolute inset-0 h-full w-full scale-[1.28] object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`} />
          ))}
        </motion.div>
        <motion.div key={item.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-sm">
          <h2 className="font-display text-5xl text-[#F2ECE2] md:text-7xl">{item.name}</h2>
          <p className="mt-3 text-2xl text-[#D1B585]">{item.price.toFixed(2).replace('.', ',')} €</p>
          <button type="button" onClick={() => onCustomize(item)} className="mt-6 cursor-pointer bg-[#9E281B] px-7 py-3.5 text-sm text-[#F2ECE2] hover:bg-[#B8321F]">
            Composer ma pizza
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/** Braises qui montent, comme devant le four. */
export function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    const sparks = Array.from({ length: window.innerWidth < 640 ? 10 : 24 }, () => ({
      x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, v: 0.0006 + Math.random() * 0.0016,
    }));
    let frame = 0;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowColor = '#ff6a1f';
      ctx.shadowBlur = 10;
      for (const s of sparks) {
        s.y = s.y < 0 ? 1 : s.y - s.v;
        ctx.fillStyle = `rgba(255,150,60,${s.y * 0.5})`;
        ctx.beginPath();
        ctx.arc(s.x * canvas.width + Math.sin(t / 700 + s.r * 9) * 14, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30" />;
}
