import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { SUPPLEMENTS, formatPrice } from '../data/menu';
import type { MenuItem, Supplement } from '../types';
import { ResilientImage } from './ResilientImage';

interface PizzaModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAdd: (item: MenuItem, supplements: Supplement[], quantity: number) => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function PizzaModal({ item, onClose, onAdd }: PizzaModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedIds([]);
    setQuantity(1);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  const toggleSupplement = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const selectedSupplements = SUPPLEMENTS.filter((s) => selectedIds.includes(s.id));
  const unitPrice = item
    ? item.price + selectedSupplements.reduce((sum, s) => sum + s.price, 0)
    : 0;
  const totalPrice = unitPrice * quantity;

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pizza-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#120F0D]/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-none border border-[#B5915A]/50 bg-[#F2ECE2] text-[#1B1613] shadow-2xl"
          >
            {item.image && (
              <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden bg-[#1A1512]">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  fallbackTitle={item.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
              className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center border border-[#B5915A]/40 bg-[#120F0D]/85 text-[#F2ECE2] transition-colors hover:bg-[#120F0D] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex-1 overflow-y-auto p-6 sm:p-7">
              <p className="text-xs tracking-[0.14em] text-[#8A6A3B]">
                {item.categoryLabel}
                {item.base ? ` · Base ${item.base.toLowerCase()}` : ''}
                {item.vegetarian ? ' · Végétarienne' : ''}
              </p>

              <div className="mt-1.5 flex items-baseline justify-between gap-4 pr-8">
                <h2
                  id="pizza-modal-title"
                  className="font-display text-3xl sm:text-4xl font-normal text-[#1B1613]"
                >
                  {item.name}
                </h2>
                <span className="font-display text-2xl font-medium tabular-nums shrink-0">
                  {formatPrice(item.price)}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#5B5046]">{item.description}</p>

              <div className="mt-6 pt-5 border-t border-[#CFC2AE]">
                <h3 className="font-sans text-xs font-medium tracking-[0.14em] text-[#8A6A3B] mb-3">
                  Suppléments au choix
                </h3>
                <div className="divide-y divide-[#CFC2AE]/75">
                  {SUPPLEMENTS.map((sup) => {
                    const checked = selectedIds.includes(sup.id);
                    return (
                      <button
                        key={sup.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleSupplement(sup.id)}
                        className="flex min-h-11 w-full items-center justify-between gap-4 py-2.5 text-left text-sm transition-colors hover:text-[#9E281B] cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                              checked
                                ? 'border-[#9E281B] bg-[#9E281B] text-[#F2ECE2]'
                                : 'border-[#8A6A3B]/70 bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                          <span className={checked ? 'font-medium text-[#1B1613]' : 'text-[#5B5046]'}>
                            {sup.name}
                          </span>
                        </span>
                        <span className="tabular-nums text-xs text-[#5B5046] shrink-0">
                          {sup.price === 0 ? 'Offert' : `+ ${formatPrice(sup.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#CFC2AE] bg-[#E8DFD1] px-6 py-4">
              <div className="inline-flex items-center border border-[#CFC2AE] bg-[#F2ECE2]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuer la quantité"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#1B1613] hover:bg-[#E8DFD1] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Augmenter la quantité"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#1B1613] hover:bg-[#E8DFD1] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAdd(item, selectedSupplements, quantity);
                  onClose();
                }}
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-none bg-[#9E281B] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-[#F2ECE2] transition-colors hover:bg-[#7F1F15] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>Ajouter</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-semibold">{formatPrice(totalPrice)}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
