import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  PICKUP_SLOTS,
  RESTAURANT_INFO,
  formatPrice,
} from '../data/menu';
import type { CartItem } from '../types';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

interface OrderConfirmation {
  reference: string;
  slot: string;
  name: string;
  phone: string;
  note: string;
  total: number;
  count: number;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [slot, setSlot] = useState<string>(PICKUP_SLOTS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const subtotal = items.reduce((sum, entry) => {
    const supSum = entry.supplements.reduce((s, sup) => s + sup.price, 0);
    return sum + (entry.item.price + supSum) * entry.quantity;
  }, 0);

  const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const code = Math.floor(1000 + Math.random() * 9000);
    setConfirmation({
      reference: `LMP-${code}`,
      slot,
      name: name.trim(),
      phone: phone.trim(),
      note: note.trim(),
      total: subtotal,
      count: totalCount,
    });
    onClear();
  };

  const resetAndClose = () => {
    setConfirmation(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Votre panier"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-[#120F0D]/80 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: EASE }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#B5915A]/40 bg-[#F2ECE2] text-[#1B1613] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#CFC2AE] px-6 py-5">
              <div>
                <h2 className="font-display text-3xl font-normal text-[#1B1613]">
                  Votre commande
                </h2>
                {!confirmation && totalCount > 0 && (
                  <p className="text-xs tracking-[0.06em] text-[#8A6A3B] tabular-nums">
                    {totalCount} {totalCount > 1 ? 'articles' : 'article'}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Fermer le panier"
                className="inline-flex h-10 w-10 items-center justify-center text-[#1B1613] transition-colors hover:text-[#9E281B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmation ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="py-4"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-[#9E281B] text-[#F2ECE2]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-normal text-[#1B1613]">
                    Récapitulatif prêt
                  </h3>
                  <p className="mt-1 text-sm text-[#8A6A3B] tabular-nums">
                    Référence #{confirmation.reference} · {confirmation.count}{' '}
                    {confirmation.count > 1 ? 'articles' : 'article'}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#5B5046]">
                    Merci {confirmation.name || 'pour votre commande'}. Pour lancer la cuisson en
                    cuisine, appelez la pizzeria en indiquant votre sélection. Le règlement
                    s’effectue au retrait sur place.
                  </p>

                  <dl className="mt-6 divide-y divide-[#CFC2AE] border-y border-[#CFC2AE] text-sm">
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#5B5046]">Mode</dt>
                      <dd className="font-medium text-right">
                        À emporter · 9 Rue Nationale, Royat
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#5B5046]">Créneau souhaité</dt>
                      <dd className="font-medium tabular-nums">{confirmation.slot}</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-2.5">
                      <dt className="text-[#5B5046]">Total estimé</dt>
                      <dd className="font-display text-xl font-medium tabular-nums">
                        {formatPrice(confirmation.total)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#9E281B] px-5 py-3 text-xs font-medium tracking-[0.08em] text-[#F2ECE2] transition-colors hover:bg-[#7F1F15] tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-[#D1B585]" aria-hidden="true" />
                      <span>Appeler le {RESTAURANT_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="inline-flex min-h-11 w-full items-center justify-center border border-[#CFC2AE] px-5 py-2.5 text-xs font-medium tracking-[0.08em] text-[#1B1613] hover:bg-[#E8DFD1] cursor-pointer"
                    >
                      Retour au site
                    </button>
                  </div>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <ShoppingBag className="h-8 w-8 text-[#8A6A3B]" aria-hidden="true" />
                  <p className="mt-4 font-display text-2xl italic text-[#1B1613]">
                    Votre panier est vide
                  </p>
                  <p className="mt-2 text-sm text-[#5B5046] max-w-xs">
                    Composez votre sélection de pizzas artisanales à emporter, puis confirmez par
                    téléphone auprès de la pizzeria.
                  </p>
                  <a
                    href="#carte"
                    onClick={onClose}
                    className="mt-6 inline-flex min-h-11 items-center justify-center bg-[#1B1613] px-6 py-2.5 text-xs font-medium tracking-[0.08em] text-[#F2ECE2] transition-colors hover:bg-[#9E281B]"
                  >
                    Parcourir la carte
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  <p className="border-y border-[#CFC2AE] py-2.5 text-xs text-[#5B5046]">
                    Vente à emporter au <strong className="text-[#1B1613]">9 Rue Nationale</strong>,
                    63130 Royat (pas de livraison directe par l’établissement).
                  </p>

                  <ul className="divide-y divide-[#CFC2AE]/75">
                    <AnimatePresence initial={false}>
                      {items.map((entry) => {
                        const unit =
                          entry.item.price +
                          entry.supplements.reduce((s, sup) => s + sup.price, 0);
                        return (
                          <motion.li
                            key={entry.key}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.2 }}
                            className="py-4"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="font-display text-xl text-[#1B1613]">
                                  {entry.item.name}
                                </p>
                                {entry.supplements.length > 0 && (
                                  <p className="mt-0.5 text-xs italic text-[#8A6A3B]">
                                    + {entry.supplements.map((s) => s.name).join(', ')}
                                  </p>
                                )}
                              </div>
                              <span className="font-display text-lg font-medium tabular-nums shrink-0 pt-0.5">
                                {formatPrice(unit * entry.quantity)}
                              </span>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-[#CFC2AE] bg-white">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(entry.key, -1)}
                                  aria-label={`Retirer 1 × ${entry.item.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center hover:bg-[#E8DFD1] cursor-pointer"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                  {entry.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(entry.key, 1)}
                                  aria-label={`Ajouter 1 × ${entry.item.name}`}
                                  className="inline-flex h-8 w-8 items-center justify-center hover:bg-[#E8DFD1] cursor-pointer"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => onRemove(entry.key)}
                                aria-label={`Supprimer ${entry.item.name}`}
                                className="inline-flex items-center gap-1 text-xs text-[#5B5046] hover:text-[#9E281B] transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Retirer</span>
                              </button>
                            </div>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>

                  <form
                    id="order-form"
                    onSubmit={handleSubmit}
                    className="space-y-4 pt-3 border-t border-[#CFC2AE]"
                  >
                    <div>
                      <label
                        htmlFor="order-slot"
                        className="block text-xs font-medium tracking-[0.06em] text-[#5B5046] mb-1.5"
                      >
                        Créneau de retrait souhaité
                      </label>
                      <select
                        id="order-slot"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="min-h-10 w-full border border-[#CFC2AE] bg-white px-3 py-2 text-sm text-[#1B1613] focus:border-[#8A6A3B] focus:outline-none"
                      >
                        {PICKUP_SLOTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="block text-xs font-medium tracking-[0.06em] text-[#5B5046] mb-1.5"
                        >
                          Nom et prénom
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Votre nom"
                          className="min-h-10 w-full border border-[#CFC2AE] bg-white px-3 py-2 text-sm text-[#1B1613] focus:border-[#8A6A3B] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="order-phone"
                          className="block text-xs font-medium tracking-[0.06em] text-[#5B5046] mb-1.5"
                        >
                          Téléphone
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="06 00 00 00 00"
                          className="min-h-10 w-full border border-[#CFC2AE] bg-white px-3 py-2 text-sm text-[#1B1613] tabular-nums focus:border-[#8A6A3B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-note"
                        className="block text-xs font-medium tracking-[0.06em] text-[#5B5046] mb-1.5"
                      >
                        Précision (optionnel)
                      </label>
                      <input
                        id="order-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Pizzas non coupées, sans olives…"
                        className="min-h-10 w-full border border-[#CFC2AE] bg-white px-3 py-2 text-sm text-[#1B1613] focus:border-[#8A6A3B] focus:outline-none"
                      />
                    </div>
                  </form>
                </div>
              )}
            </div>

            {!confirmation && items.length > 0 && (
              <div className="border-t border-[#CFC2AE] bg-[#E8DFD1] px-6 py-4">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-xs tracking-[0.1em] text-[#5B5046]">Total estimé</span>
                  <span className="font-display text-3xl font-medium text-[#1B1613] tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <button
                  type="submit"
                  form="order-form"
                  className="inline-flex min-h-12 w-full items-center justify-center bg-[#9E281B] px-5 py-3 text-xs font-medium tracking-[0.08em] text-[#F2ECE2] transition-colors hover:bg-[#7F1F15] active:scale-[0.99] cursor-pointer"
                >
                  Préparer ma commande
                </button>
                <p className="mt-2 text-center text-[11px] text-[#5B5046]">
                  Règlement sur place au retrait · Confirmation par téléphone
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
