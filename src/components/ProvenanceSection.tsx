import { motion } from 'motion/react';
import { PROVENANCE_ITEMS } from '../data/menu';
import { ResilientImage } from './ResilientImage';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProvenanceSection() {
  return (
    <section
      id="provenance"
      className="espresso-grain text-[#F2ECE2] py-24 sm:py-32 border-t border-[#B5915A]/20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-2xl text-center mb-16 sm:mb-20"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D1B585]">
            Origine &amp; Terroirs
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal leading-[1.06] tracking-[-0.015em] text-[#F2ECE2]">
            Le dialogue entre <em className="italic text-[#D1B585]">Naples</em> et les volcans
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-[#B5915A]/60" />
            <span className="h-1 w-1 rotate-45 bg-[#B5915A]" />
            <span className="h-px w-10 bg-[#B5915A]/60" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {PROVENANCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE }}
              className={`flex flex-col ${idx === 1 ? 'md:mt-10' : ''}`}
            >
              <div className="border border-[#B5915A]/35 p-2.5 bg-[#1A1512]/50">
                <div className="overflow-hidden aspect-[4/3] bg-[#1A1512]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#332922]">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg italic text-[#D1B585]">
                    {item.roman}.
                  </span>
                  <span className="text-xs tracking-[0.14em] text-[#C4B8A8]">
                    {item.origin}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-3xl sm:text-[2.1rem] font-normal text-[#F2ECE2]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#C4B8A8]">
                  {item.description}
                </p>

                <p className="mt-4 text-xs tracking-[0.06em] text-[#B5915A]">
                  {item.details}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
