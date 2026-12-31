import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#carte', label: 'La Carte' },
  { href: '#provenance', label: 'Terroirs' },
  { href: '#savoir-faire', label: 'Savoir-Faire' },
  { href: '#contact', label: 'Accès' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#120F0D]/95 backdrop-blur-md border-b border-[#B5915A]/25'
          : 'bg-gradient-to-b from-[#120F0D]/80 to-transparent border-b border-transparent'
      }`}
    >
      {/* Brushed antique brass scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-[#B5915A]"
      />

      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#accueil"
          className="font-display text-2xl sm:text-[1.7rem] font-medium tracking-[0.01em] text-[#F2ECE2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5915A]"
        >
          {RESTAURANT_INFO.name}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.08em] text-[#F2ECE2]/82 transition-colors duration-200 hover:text-[#F2ECE2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5915A]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-full origin-center scale-x-0 bg-[#B5915A] transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={cartCount > 0 ? `Ouvrir le panier (${cartCount} articles)` : 'Ouvrir le panier'}
            className="inline-flex min-h-10 items-center gap-2 rounded-none border border-[#B5915A]/55 bg-[#120F0D]/55 px-4 py-2 text-xs font-medium tracking-[0.08em] text-[#F2ECE2] transition-all duration-200 hover:border-[#9E281B] hover:bg-[#9E281B] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5915A] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[#D1B585]" aria-hidden="true" />
            <span>Panier</span>
            <AnimatePresence mode="popLayout" initial={false}>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="tabular-nums font-semibold text-[#F2ECE2]"
                >
                  ({cartCount})
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center text-[#F2ECE2] transition-colors hover:text-[#B5915A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5915A] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#B5915A]/25 bg-[#120F0D] px-5 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#332922]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-12 items-center font-display text-xl text-[#F2ECE2] transition-colors hover:text-[#B5915A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="flex min-h-12 items-center text-sm text-[#C4B8A8] tabular-nums hover:text-[#F2ECE2]"
                >
                  Appeler · {RESTAURANT_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
