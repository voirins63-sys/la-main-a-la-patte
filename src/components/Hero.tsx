import { useCallback, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowDownRight, Phone } from 'lucide-react';
import frame1Cupping from '../assets/images/knead_frame_1_1798719948637.jpg';
import frame2StartPress from '../assets/images/k_inbetween_1_2_1798720248611.jpg';
import frame3Push from '../assets/images/knead_frame_3_1798719948934.jpg';
import frame4Fold from '../assets/images/k_inbetween_2_3_1798720249176.jpg';
import frame5DeepPress from '../assets/images/k_inbetween_3_4_1798720249551.jpg';
import frame6Lift from '../assets/images/k_inbetween_4_5_1798720251505.jpg';
import frame7Turn from '../assets/images/knead_frame_4_1798719948856.jpg';
import frame8Flatten from '../assets/images/k_inbetween_5_6_1798720251717.jpg';
import frame9Stretch from '../assets/images/k_inbetween_6_7_1798720251907.jpg';
import frame10DiscReady from '../assets/images/knead_frame_6_1798719949899.jpg';
import { RESTAURANT_INFO } from '../data/menu';
import {
  KneadingBackgroundCanvas,
  type ScrollSequenceFrame,
} from './KneadingBackgroundCanvas';

const EASE = [0.16, 1, 0.3, 1] as const;

interface KneadStep extends ScrollSequenceFrame {
  step: string;
  label: string;
  caption: string;
}

const KNEAD_SEQUENCE: KneadStep[] = [
  {
    id: 'farine',
    step: '01',
    label: 'La farine',
    caption: 'La main se pose sur la pâte souple dans la farine fraîche.',
    image: frame1Cupping,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'contact',
    step: '02',
    label: 'Première pression',
    caption: 'Les paumes commencent à travailler et comprimer le pâton.',
    image: frame2StartPress,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'poussee',
    step: '03',
    label: 'Le pétrissage',
    caption: 'Poussée franche sur la pierre, la pâte gagne en souplesse.',
    image: frame3Push,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'pliage',
    step: '04',
    label: 'Le pliage',
    caption: 'Les doigts replient la pâte sur elle-même pour enfermer l’air.',
    image: frame4Fold,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'force',
    step: '05',
    label: 'Dans la farine',
    caption: 'Appui énergique des paumes dans un léger nuage de farine.',
    image: frame5DeepPress,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'boulage',
    step: '06',
    label: 'Le boulage',
    caption: 'La pâte est soulevée pour façonner un pâton lisse et régulier.',
    image: frame6Lift,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'tension',
    step: '07',
    label: 'La mise en tension',
    caption: 'Rotation douce entre les mains avant le repos lent à froid.',
    image: frame7Turn,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'aplatir',
    step: '08',
    label: 'L’abaisse',
    caption: 'Ouverture aux doigts du centre vers le bord, jamais au rouleau.',
    image: frame8Flatten,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'etirage',
    step: '09',
    label: 'L’étirage',
    caption: 'La main étire le disque en préservant un rebord généreux.',
    image: frame9Stretch,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
  {
    id: 'prete',
    step: '10',
    label: 'Prête pour le four',
    caption: 'Finesse au cœur, cornicione aéré : prête à être garnie.',
    image: frame10DiscReady,
    cropLeft: 0.18,
    ovenX: 0.72,
    ovenY: 0.25,
  },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 340,
    damping: 38,
    mass: 0.22,
    restDelta: 0.0005,
  });

  const progressScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);
  const sealRotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0]);
  const scrollHintY = useTransform(smoothProgress, [0, 0.12], [0, -8]);

  const jumpToStep = useCallback((stepIndex: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = el.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const targetRatio = stepIndex / (KNEAD_SEQUENCE.length - 1);
    window.scrollTo({
      top: sectionTop + scrollableDistance * targetRatio,
      behavior: 'smooth',
    });
  }, []);

  const currentStep = KNEAD_SEQUENCE[activeStep];

  return (
    <section
      id="accueil"
      ref={sectionRef}
      aria-label="Accueil — Pétrissage artisanal piloté par le défilement"
      className="relative h-[300vh] motion-reduce:h-auto motion-reduce:min-h-[100svh] bg-[#120F0D] text-[#F2ECE2]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#120F0D]">
        {/* 10-frame locked-camera canvas strictly scrubbed by mouse wheel scroll */}
        <KneadingBackgroundCanvas
          frames={KNEAD_SEQUENCE}
          scrollProgress={smoothProgress}
          onStepChange={setActiveStep}
        />

        {/* Rich smoked-espresso scrims keeping the right kneading showcase luminous */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120F0D]/96 from-12% via-[#120F0D]/70 via-36% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120F0D]/92 via-transparent to-[#120F0D]/55"
        />

        {/* Subtle inset architectural brass hairline frame (refined Milanese gallery feel) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-20 bottom-16 sm:inset-x-6 lg:inset-x-8 border border-[#B5915A]/18"
        />

        {/* Header spacer */}
        <div className="h-18 shrink-0" />

        {/* Sophisticated editorial copy */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-7 py-8 sm:px-12 lg:py-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
            <div className="max-w-xl">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="mb-5 flex items-center gap-4 text-xs tracking-[0.14em] text-[#D1B585]"
              >
                <span aria-hidden="true" className="h-px w-8 bg-[#B5915A]" />
                <span>Casa Artigianale · Royat, Puy-de-Dôme</span>
              </motion.div>

              <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.75rem)] font-normal leading-[0.99] tracking-[-0.015em] text-[#F2ECE2]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
                    className="block"
                  >
                    La pâte façonnée
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: 0.13, ease: EASE }}
                    className="block"
                  >
                    <em className="italic font-normal text-[#D1B585]">à la main</em>, saisie
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.65, delay: 0.21, ease: EASE }}
                    className="block"
                  >
                    au feu vif.
                  </motion.span>
                </span>
              </h1>

              {/* Synchronized step label & caption */}
              <div className="mt-6 min-h-[3.75rem] max-w-md border-t border-[#B5915A]/30 pt-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: EASE }}
                  >
                    <p className="text-xs font-medium text-[#D1B585] tabular-nums tracking-[0.1em]">
                      Geste {currentStep.step} / 10 · {currentStep.label}
                    </p>
                    <p className="mt-1 font-display text-lg sm:text-[1.2rem] italic leading-snug text-[#F2ECE2]/92">
                      {currentStep.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
                className="mt-8 flex flex-wrap items-center gap-6"
              >
                <a
                  href="#carte"
                  className="group inline-flex min-h-12 items-center gap-3 rounded-none border border-[#9E281B] bg-[#9E281B] px-7 py-3 text-[13px] font-medium tracking-[0.08em] text-[#F2ECE2] transition-all duration-200 hover:bg-[#7F1F15] hover:border-[#B5915A] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5915A]"
                >
                  <span>Découvrir la carte</span>
                  <ArrowDownRight
                    className="h-4 w-4 text-[#D1B585] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex min-h-12 items-center gap-2.5 text-sm font-medium text-[#F2ECE2]/90 transition-colors duration-150 hover:text-[#D1B585] underline-offset-4 hover:underline tabular-nums whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5915A]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B5915A]" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.phoneDisplay}</span>
                </a>
              </motion.div>
            </div>

            {/* Engraved rotating brass seal + scroll invitation */}
            <div className="hidden lg:flex flex-col items-end gap-4 shrink-0">
              <button
                type="button"
                onClick={() =>
                  jumpToStep(activeStep < KNEAD_SEQUENCE.length - 1 ? activeStep + 1 : 0)
                }
                aria-label="Passer au geste suivant"
                className="group relative flex h-28 w-28 items-center justify-center rounded-full border border-[#B5915A]/40 bg-[#120F0D]/50 backdrop-blur-xs transition-colors hover:border-[#D1B585] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5915A] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-full border border-[#B5915A]/20"
                />
                <motion.svg
                  style={{ rotate: sealRotate }}
                  viewBox="0 0 120 120"
                  className="h-24 w-24 text-[#D1B585] will-change-transform"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="artisanSealPath"
                      d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="9.2"
                    letterSpacing="2.2"
                    className="font-sans font-medium"
                  >
                    <textPath href="#artisanSealPath" startOffset="0%">
                      PÂTE FRAÎCHE · ROYAT · 48H · FAIT MAIN ·
                    </textPath>
                  </text>
                </motion.svg>
                <span className="font-display absolute text-xl italic text-[#F2ECE2] tabular-nums">
                  {currentStep.step}
                </span>
              </button>

              <motion.button
                type="button"
                onClick={() => jumpToStep(2)}
                style={{ opacity: scrollHintOpacity, y: scrollHintY }}
                className="inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#D1B585] hover:text-[#F2ECE2] transition-colors cursor-pointer"
              >
                <span>Descendez pour pétrir la pâte</span>
                <motion.span
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                >
                  <ArrowDown className="h-3.5 w-3.5 text-[#B5915A]" />
                </motion.span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom refined brass step scrubber */}
        <div className="relative z-10 border-t border-[#B5915A]/22 bg-[#120F0D]/86 backdrop-blur-xs">
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progressScaleX }}
            className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#B5915A]"
          />

          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-3 flex items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Gestes du pétrissage"
              className="flex items-center gap-0 sm:gap-1 overflow-x-auto"
            >
              {KNEAD_SEQUENCE.map((step, idx) => {
                const isActive = idx === activeStep;
                const isDone = idx < activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => jumpToStep(idx)}
                    aria-label={`Aller à l’étape ${step.step} : ${step.label}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`inline-flex min-h-8 items-center gap-1.5 px-1 sm:px-2 py-1 text-xs tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5915A] ${
                      isActive
                        ? 'text-[#F2ECE2] font-semibold'
                        : isDone
                          ? 'text-[#D1B585]/80 hover:text-[#F2ECE2]'
                          : 'text-[#8C7E6D] hover:text-[#D1B585]'
                    }`}
                  >
                    <span className={isActive ? 'text-[#B5915A]' : ''}>{step.step}</span>
                    {isActive && (
                      <span className="hidden sm:inline ml-0.5 font-display italic text-sm text-[#F2ECE2]">
                        {step.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden md:inline text-xs tracking-[0.04em] text-[#C4B8A8] tabular-nums shrink-0">
              9 Rue Nationale · Mar – Dim dès 18h30
            </span>

            <span className="inline-flex md:hidden items-center gap-1.5 text-xs text-[#D1B585] shrink-0">
              <span>Défilez</span>
              <ArrowDown className="h-3 w-3 text-[#B5915A]" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
