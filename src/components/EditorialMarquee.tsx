const PHRASES = [
  'Pâte pétrie chaque jour',
  'Mozzarella fior di latte',
  'Sauce tomate maison',
  'Fromages d’Auvergne AOP',
  'Maturation lente 48 h',
  'Basilic frais',
  'Huile d’olive extra vierge',
  '9 Rue Nationale · Royat',
];

export function EditorialMarquee() {
  const repeated = [...PHRASES, ...PHRASES];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-[#B5915A]/30 bg-[#120F0D] py-4 select-none"
    >
      <div className="animate-marquee items-center">
        {repeated.map((phrase, idx) => (
          <span
            key={`${phrase}-${idx}`}
            className="inline-flex items-center gap-8 px-4 whitespace-nowrap"
          >
            <span
              className={
                idx % 2 === 1
                  ? 'font-display text-xl italic text-[#D1B585]'
                  : 'font-sans text-xs tracking-[0.14em] text-[#F2ECE2]/85'
              }
            >
              {phrase}
            </span>
            <span className="h-1 w-1 rotate-45 bg-[#B5915A]" />
          </span>
        ))}
      </div>
    </div>
  );
}
