import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Leaf, Plus, Search, X } from 'lucide-react';
import { CATEGORY_TABS, DOLCI_SPOTLIGHT, MENU_ITEMS, formatPrice } from '../data/menu';
import type { MenuCategory, MenuItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  onQuickAdd: (item: MenuItem) => void;
  onCustomize: (item: MenuItem) => void;
  recentlyAddedId: string | null;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function MenuSection({ onQuickAdd, onCustomize, recentlyAddedId }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState('');

  const signatureCards = useMemo(
    () => MENU_ITEMS.filter((m) => m.featured && !m.isMonthlySpecial && m.image),
    []
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (vegOnly && !item.vegetarian) return false;
      if (q) {
        const haystack = `${item.name} ${item.description} ${item.categoryLabel}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeCategory, vegOnly, query]);

  const isPizza = (item: MenuItem) => item.category !== 'dolci';

  return (
    <section id="carte" className="paper-grain text-[#1B1613] pt-10 pb-24 sm:pt-14 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Milanese chapter heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-2xl text-center mb-14 sm:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
            La Carta · Préparées à la commande
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-normal leading-[1.06] tracking-[-0.015em] text-[#1B1613]">
            Tradition napolitaine &amp; caractère <em className="italic">d’Auvergne</em>
          </h2>
          <div className="mt-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-px w-10 bg-[#B5915A]/70" />
            <span className="h-1 w-1 rotate-45 bg-[#8A6A3B]" />
            <span className="h-px w-10 bg-[#B5915A]/70" />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-[#5B5046] max-w-lg mx-auto">
            Chaque pizza est étirée à la main à la commande. Cliquez sur une recette pour ajouter
            vos suppléments italiens ou auvergnats.
          </p>
        </motion.div>

        {/* Framed editorial signature diptych */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 sm:mb-20">
          {signatureCards.map((item, idx) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE }}
                className="group flex flex-col border border-[#B5915A]/40 bg-[#E8DFD1]/35 p-2.5 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
              >
                <div className="flex flex-1 flex-col border border-[#CFC2AE] bg-[#F2ECE2]">
                  <button
                    type="button"
                    onClick={() => onCustomize(item)}
                    aria-label={`Voir et personnaliser ${item.name}`}
                    className="block w-full overflow-hidden aspect-[4/3] bg-[#1A1512] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E281B] cursor-pointer"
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

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center gap-2 text-xs tracking-[0.12em] text-[#8A6A3B]">
                        <span>{item.categoryLabel}</span>
                        {item.note && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.note}</span>
                          </>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-baseline gap-3">
                        <h3 className="font-display text-3xl font-normal text-[#1B1613] shrink-0">
                          {item.name}
                        </h3>
                        <span aria-hidden="true" className="menu-leader flex-1 min-w-6 h-3" />
                        <span className="font-display text-2xl font-medium text-[#1B1613] tabular-nums shrink-0">
                          {formatPrice(item.price)}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#5B5046]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4 pt-4 border-t border-[#CFC2AE]/80">
                      <button
                        type="button"
                        onClick={() => onCustomize(item)}
                        className="border-b border-transparent pb-0.5 text-xs font-medium tracking-[0.08em] text-[#5B5046] transition-colors hover:border-[#8A6A3B] hover:text-[#1B1613] cursor-pointer"
                      >
                        Personnaliser
                      </button>

                      <button
                        type="button"
                        onClick={() => onQuickAdd(item)}
                        className={`inline-flex min-h-10 items-center gap-1.5 rounded-none px-4 py-2 text-xs font-medium tracking-[0.08em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
                          isAdded
                            ? 'bg-[#9E281B] text-[#F2ECE2]'
                            : 'bg-[#1B1613] text-[#F2ECE2] hover:bg-[#9E281B]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Ajoutée</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5 text-[#D1B585]" aria-hidden="true" />
                            <span>Ajouter</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Fine printed broadsheet menu container */}
        <div className="border border-[#B5915A]/45 bg-[#E8DFD1]/35 p-2.5 sm:p-4">
          <div className="border border-[#CFC2AE] bg-[#F2ECE2] px-5 py-8 sm:px-10 sm:py-12">
            {/* Interactive Filter Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 border-b border-[#CFC2AE] pb-5">
              <div
                role="tablist"
                aria-label="Catégories de la carte"
                className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 -mb-1 lg:mb-0"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`relative min-h-10 px-3.5 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E281B] cursor-pointer ${
                        active ? 'text-[#1B1613]' : 'text-[#5B5046] hover:text-[#1B1613]'
                      }`}
                    >
                      {tab.label}
                      {active && (
                        <motion.span
                          layoutId="activeMenuCategoryUnderline"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#8A6A3B]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                <button
                  type="button"
                  aria-pressed={vegOnly}
                  onClick={() => setVegOnly((prev) => !prev)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-none border px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E281B] cursor-pointer ${
                    vegOnly
                      ? 'border-[#1B1613] bg-[#1B1613] text-[#F2ECE2]'
                      : 'border-[#CFC2AE] bg-transparent text-[#5B5046] hover:border-[#8A6A3B] hover:text-[#1B1613]'
                  }`}
                >
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Végétariennes</span>
                </button>

                <div className="relative flex-1 sm:w-56">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8A6A3B]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher un ingrédient…"
                    aria-label="Rechercher une pizza ou un ingrédient"
                    className="min-h-10 w-full rounded-none border border-[#CFC2AE] bg-[#E8DFD1]/45 pl-9 pr-8 py-2 text-sm text-[#1B1613] placeholder:text-[#5B5046]/75 transition-colors focus:border-[#8A6A3B] focus:bg-white focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Effacer la recherche"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#5B5046] hover:text-[#1B1613] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Optional refined dessert visual banner when filtering Desserts */}
            <AnimatePresence>
              {activeCategory === 'dolci' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-12 items-center gap-6 border-b border-[#CFC2AE] pb-8">
                    <div className="md:col-span-5 aspect-[4/3] overflow-hidden border border-[#CFC2AE] bg-[#1A1512]">
                      <ResilientImage
                        src={DOLCI_SPOTLIGHT.image}
                        alt={DOLCI_SPOTLIGHT.alt}
                        fallbackTitle="Tiramisu della Casa"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="md:col-span-7 md:pl-4">
                      <p className="text-xs tracking-[0.16em] text-[#8A6A3B]">Dolci fatti in casa</p>
                      <h3 className="mt-2 font-display text-3xl font-normal italic text-[#1B1613]">
                        La douceur italienne pour conclure le repas
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5B5046] max-w-md">
                        Notre tiramisu est monté chaque jour au mascarpone et parfumé à l’espresso
                        italien. Accompagnez vos pizzas de boissons italiennes artisanales.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Full Editorial Menu List with dotted brass leader lines */}
            <AnimatePresence mode="wait">
              {filteredItems.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="py-16 text-center"
                >
                  <p className="font-display text-2xl italic text-[#1B1613]">
                    Aucune recette ne correspond à votre recherche.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setVegOnly(false);
                      setQuery('');
                    }}
                    className="mt-4 border-b border-[#9E281B] pb-0.5 text-sm font-medium text-[#9E281B] hover:text-[#7F1F15] cursor-pointer"
                  >
                    Afficher toute la carte
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeCategory}-${vegOnly}-${query}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-x-14"
                >
                  {filteredItems.map((item, idx) => {
                    const isAdded = recentlyAddedId === item.id;
                    const customizable = isPizza(item);

                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.26,
                          delay: Math.min(idx * 0.022, 0.22),
                          ease: EASE,
                        }}
                        className="group flex items-start gap-4 border-b border-[#CFC2AE]/70 py-5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2.5">
                            {customizable ? (
                              <button
                                type="button"
                                onClick={() => onCustomize(item)}
                                className="font-display text-xl sm:text-[1.45rem] font-normal text-[#1B1613] text-left transition-colors duration-150 group-hover:text-[#9E281B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E281B] shrink-0 cursor-pointer"
                              >
                                {item.name}
                              </button>
                            ) : (
                              <h3 className="font-display text-xl sm:text-[1.45rem] font-normal text-[#1B1613] shrink-0">
                                {item.name}
                              </h3>
                            )}

                            <span
                              aria-hidden="true"
                              className="menu-leader hidden sm:block flex-1 min-w-5 h-3"
                            />

                            <span className="font-display text-lg sm:text-xl font-medium text-[#1B1613] tabular-nums shrink-0 ml-auto">
                              {formatPrice(item.price)}
                            </span>
                          </div>

                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5B5046]">
                            {item.description}
                          </p>

                          <p className="mt-1.5 text-[11.5px] italic text-[#8A6A3B]">
                            {[
                              item.base ? `Base ${item.base.toLowerCase()}` : item.categoryLabel,
                              item.vegetarian && customizable ? 'Végétarienne' : null,
                              item.spicy ? 'Relevée' : null,
                              item.isMonthlySpecial ? 'Création du mois' : null,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          aria-label={`Ajouter ${item.name} au panier`}
                          className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-none border transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E281B] cursor-pointer ${
                            isAdded
                              ? 'border-[#9E281B] bg-[#9E281B] text-[#F2ECE2]'
                              : 'border-[#CFC2AE] bg-transparent text-[#1B1613] hover:border-[#8A6A3B] hover:bg-[#1B1613] hover:text-[#F2ECE2]'
                          }`}
                        >
                          {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </button>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 pt-5 border-t border-[#CFC2AE]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5B5046]">
              <span>Tarifs indicatifs à emporter · Allergènes principaux : gluten, lait.</span>
              <span className="font-display italic text-sm text-[#8A6A3B]">Buon appetito</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
