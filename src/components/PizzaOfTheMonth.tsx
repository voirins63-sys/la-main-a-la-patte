import { motion } from 'motion/react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { formatPrice } from '../data/menu';
import type { MenuItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface PizzaOfTheMonthProps {
  item: MenuItem;
  onQuickAdd: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PizzaOfTheMonth({ item, onQuickAdd, onCustomize }: PizzaOfTheMonthProps) {
  return (
    <section
      id="pizza-du-mois"
      className="paper-grain text-[#1B1613] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative border border-[#B5915A]/45 p-3 sm:p-5 bg-[#E8DFD1]/45"
        >
          {/* Inner architectural engraved frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12 border border-[#CFC2AE] bg-[#F2ECE2] p-5 sm:p-8 lg:p-10">
            {/* Photography with subtle double-frame elegance */}
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onCustomize(item)}
                aria-label={`Personnaliser ${item.name}`}
                className="group relative block w-full overflow-hidden bg-[#1A1512] aspect-[4/3] lg:h-full lg:aspect-auto text-left border border-[#CFC2AE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E281B] cursor-pointer"
              >
                {item.image && (
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt ?? item.name}
                    fallbackTitle={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                  />
                )}
              </button>
            </div>

            {/* Museum-grade tasting card details */}
            <div className="lg:col-span-5 flex flex-col justify-between py-1">
              <div>
                <div className="flex items-center gap-3 text-xs tracking-[0.16em] text-[#8A6A3B]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#B5915A]" />
                  <span>
                    Pizza <em className="font-display text-[15px] italic tracking-normal">del mese</em>
                  </span>
                </div>

                <h2 className="mt-4 font-display text-4xl sm:text-[3rem] font-normal leading-[1.03] tracking-[-0.015em] text-[#1B1613]">
                  {item.name}
                </h2>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#5B5046]">
                  {item.description}
                </p>

                {/* Refined horizontal tasting ledger */}
                <dl className="mt-7 divide-y divide-[#CFC2AE]/80 border-y border-[#CFC2AE]/80 text-sm">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-xs tracking-[0.08em] text-[#5B5046]">Base</dt>
                    <dd className="font-display text-base italic text-[#1B1613]">
                      {item.base ?? 'Crème légère'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-xs tracking-[0.08em] text-[#5B5046]">Fromage d’honneur</dt>
                    <dd className="font-display text-base italic text-[#1B1613]">
                      Saint-Nectaire AOP
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-xs tracking-[0.08em] text-[#5B5046]">Disponibilité</dt>
                    <dd className="font-display text-base italic text-[#1B1613]">
                      Édition limitée du mois
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-2">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs tracking-[0.12em] text-[#5B5046]">À emporter</span>
                  <span className="font-display text-3xl sm:text-[2.15rem] font-medium text-[#1B1613] tabular-nums">
                    {formatPrice(item.price)}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    className="inline-flex min-h-12 flex-1 sm:flex-initial items-center justify-center gap-2 rounded-none bg-[#1B1613] px-6 py-2.5 text-[13px] font-medium tracking-[0.08em] text-[#F2ECE2] transition-all duration-200 hover:bg-[#9E281B] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1613] cursor-pointer"
                  >
                    <Plus className="h-4 w-4 text-[#D1B585]" aria-hidden="true" />
                    <span>Ajouter au panier</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onCustomize(item)}
                    className="inline-flex min-h-12 items-center gap-2 border-b border-[#8A6A3B]/50 px-1 py-1 text-[13px] font-medium tracking-[0.05em] text-[#1B1613] transition-colors duration-150 hover:border-[#9E281B] hover:text-[#9E281B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E281B] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#8A6A3B]" aria-hidden="true" />
                    <span>Suppléments</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
