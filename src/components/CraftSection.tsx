import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { CRAFT_METRICS, CRAFT_STEPS } from '../data/menu';
import { ResilientImage } from './ResilientImage';

const EASE = [0.16, 1, 0.3, 1] as const;
const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV'];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    setDisplay(0);
    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function CraftSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = CRAFT_STEPS[activeIndex];

  return (
    <section
      id="savoir-faire"
      className="bg-[#1A1512] text-[#F2ECE2] py-24 sm:py-32 border-t border-[#B5915A]/15"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-2xl mb-14 sm:mb-16"
        >
          <div className="flex items-center gap-3 text-xs tracking-[0.18em] text-[#D1B585]">
            <span aria-hidden="true" className="h-px w-7 bg-[#B5915A]" />
            <span>Savoir-Faire · De la farine à la braise</span>
          </div>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-normal leading-[1.06] tracking-[-0.015em] text-[#F2ECE2]">
            Quatre gestes patients, répétés <em className="italic text-[#D1B585]">chaque jour</em>.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-14">
          {/* Roman numeral steps selector */}
          <div className="lg:col-span-5 flex flex-col">
            {CRAFT_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <div key={step.id} className="relative border-t border-[#332922] last:border-b">
                  {isActive && (
                    <motion.span
                      layoutId="activeCraftTopLine"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      aria-hidden="true"
                      className="absolute -top-px left-0 right-0 h-[2px] bg-[#B5915A]"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    className="flex w-full items-baseline gap-4 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B5915A] cursor-pointer"
                  >
                    <span
                      className={`font-display text-lg italic w-7 shrink-0 transition-colors ${
                        isActive ? 'text-[#D1B585]' : 'text-[#8C7E6D]'
                      }`}
                    >
                      {ROMAN_NUMERALS[index] ?? step.number}.
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-[1.75rem] font-normal transition-colors ${
                        isActive ? 'text-[#F2ECE2]' : 'text-[#C4B8A8]/75 hover:text-[#F2ECE2]'
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-11 pr-2">
                          <p className="text-[15px] leading-relaxed text-[#D8CFC2]">
                            {step.detail}
                          </p>
                          <p className="mt-4 text-xs tracking-[0.08em] text-[#B5915A] tabular-nums">
                            {step.metric}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Framed architectural photograph */}
          <div className="lg:col-span-7">
            <div className="border border-[#B5915A]/35 p-2.5 bg-[#120F0D]/60">
              <div className="relative overflow-hidden bg-[#120F0D] aspect-[4/3]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <ResilientImage
                      src={activeStep.image}
                      alt={activeStep.imageAlt}
                      fallbackTitle={activeStep.title}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 text-xs tracking-[0.06em] text-[#C4B8A8]">
              <span>
                <em className="font-display italic text-sm text-[#D1B585] mr-1.5">
                  {ROMAN_NUMERALS[activeIndex]}.
                </em>
                {activeStep.shortTitle}
              </span>
              <span className="tabular-nums">{activeStep.metric}</span>
            </div>
          </div>
        </div>

        {/* Engraved craft metrics row */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#B5915A]/25 pt-12">
          {CRAFT_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
            >
              <p className="font-display text-4xl sm:text-5xl font-normal text-[#D1B585]">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 text-sm text-[#C4B8A8] leading-snug max-w-[18ch]">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
