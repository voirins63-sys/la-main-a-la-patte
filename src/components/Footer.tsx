import { RESTAURANT_INFO } from '../data/menu';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#120F0D] text-[#F2ECE2] border-t border-[#B5915A]/30">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-medium tracking-[0.01em] text-[#F2ECE2]">
              {RESTAURANT_INFO.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#C4B8A8]">
              Pizzeria artisanale à Royat. Pâte fraîche pétrie chaque matin, garnitures d’Italie et
              fromages fermiers d’Auvergne.
            </p>
          </div>

          <address className="md:col-span-4 space-y-2 text-sm not-italic text-[#C4B8A8]">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D1B585]">
              Adresse et contact
            </p>
            <p>{RESTAURANT_INFO.street}</p>
            <p>{RESTAURANT_INFO.cityLine}</p>
            <p className="pt-1">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="font-display text-xl text-[#F2ECE2] tabular-nums hover:text-[#D1B585] transition-colors"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
          </address>

          <nav aria-label="Liens de pied de page" className="md:col-span-3 space-y-2 text-sm">
            <p className="text-xs font-medium tracking-[0.16em] text-[#D1B585]">Navigation</p>
            <ul className="space-y-2 text-[#C4B8A8]">
              <li>
                <a href="#carte" className="hover:text-[#F2ECE2] transition-colors">
                  La Carte
                </a>
              </li>
              <li>
                <a href="#provenance" className="hover:text-[#F2ECE2] transition-colors">
                  Origine et Terroirs
                </a>
              </li>
              <li>
                <a href="#savoir-faire" className="hover:text-[#F2ECE2] transition-colors">
                  Savoir-Faire
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F2ECE2] transition-colors">
                  Accès et Horaires
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#332922] pt-6 text-xs text-[#C4B8A8]">
          <p className="tabular-nums">
            © {year} {RESTAURANT_INFO.name} · {RESTAURANT_INFO.website}
          </p>
          <p>Vente à emporter · À proximité de Chamalières, Ceyrat et Charade</p>
        </div>
      </div>
    </footer>
  );
}
