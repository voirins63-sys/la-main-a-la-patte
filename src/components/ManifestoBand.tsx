import { motion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ManifestoBand() {
  return (
    <section
      aria-label="Notre philosophie"
      className="paper-grain text-[#1B1613] pt-20 pb-8 sm:pt-28 sm:pb-10"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {/* Delicate Italian ornamental hairline divider */}
          <div className="flex items-center justify-center gap-4 mb-8" aria-hidden="true">
            <span className="h-px w-14 sm:w-24 bg-[#B5915A]/65" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#8A6A3B]" />
            <span className="h-px w-14 sm:w-24 bg-[#B5915A]/65" />
          </div>

          <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B] mb-5">
            La Casa · Royat
          </p>

          <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-normal italic leading-[1.28] text-[#1B1613]">
            «&nbsp;Une vraie pizza napolitaine commence par le silence de la farine, le temps long
            de la fermentation et la sincérité du feu.&nbsp;»
          </blockquote>

          <p className="mt-6 text-xs tracking-[0.14em] text-[#5B5046]">
            Farine italienne · Maturation lente · Fromages fermiers d’Auvergne
          </p>
        </motion.div>
      </div>
    </section>
  );
}
