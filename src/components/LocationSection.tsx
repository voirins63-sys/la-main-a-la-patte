import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import {
  DELIVERY_ZONES,
  OPENING_HOURS,
  RESTAURANT_INFO,
  getParisOpenStatus,
} from '../data/menu';

const EASE = [0.16, 1, 0.3, 1] as const;

export function LocationSection() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('royat');
  const openStatus = useMemo(() => getParisOpenStatus(), []);

  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0];

  const origin = DELIVERY_ZONES[0];

  return (
    <section id="contact" className="paper-grain text-[#1B1613] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-14">
          {/* Left column: Address, phone, hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 text-xs tracking-[0.18em] text-[#8A6A3B]">
                <span aria-hidden="true" className="h-px w-6 bg-[#B5915A]" />
                <span>Accès &amp; Horaires · Royat</span>
              </div>

              <h2 className="mt-4 font-display text-4xl sm:text-[2.85rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#1B1613]">
                Au cœur de Royat, à emporter <em className="italic">chaque soir</em>.
              </h2>

              <div className="mt-6 flex items-center gap-2 text-sm text-[#1B1613]">
                <Clock
                  className={`h-4 w-4 shrink-0 ${
                    openStatus.isOpen ? 'text-[#9E281B]' : 'text-[#8A6A3B]'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-medium">{openStatus.label}</span>
              </div>

              <div className="mt-7 space-y-4 border-y border-[#CFC2AE] py-6">
                <address className="not-italic flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A6A3B]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-[#1B1613]">{RESTAURANT_INFO.street}</p>
                    <p className="text-sm text-[#5B5046]">{RESTAURANT_INFO.cityLine}</p>
                  </div>
                </address>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#8A6A3B]" aria-hidden="true" />
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="font-display text-2xl font-medium text-[#1B1613] tabular-nums underline-offset-4 hover:text-[#9E281B] hover:underline transition-colors"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Opening hours */}
              <div className="mt-8">
                <h3 className="font-sans text-xs font-medium text-[#8A6A3B] tracking-[0.14em] mb-3">
                  Horaires d’ouverture
                </h3>
                <dl className="divide-y divide-[#CFC2AE]/75 text-sm">
                  {OPENING_HOURS.map((row) => {
                    const isToday = row.dayIndex === openStatus.dayIndex;
                    return (
                      <div
                        key={row.day}
                        className="flex items-center justify-between gap-4 py-2.5"
                      >
                        <dt
                          className={
                            isToday ? 'font-semibold text-[#1B1613]' : 'text-[#5B5046]'
                          }
                        >
                          {row.day}
                          {isToday && (
                            <span className="ml-2 font-display italic text-sm font-normal text-[#9E281B]">
                              Aujourd’hui
                            </span>
                          )}
                        </dt>
                        <dd
                          className={`tabular-nums ${
                            row.closed
                              ? 'text-[#5B5046]/70 italic font-display text-base'
                              : isToday
                                ? 'font-semibold text-[#1B1613]'
                                : 'text-[#1B1613]'
                          }`}
                        >
                          {row.hours}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-none bg-[#1B1613] px-6 py-2.5 text-[13px] font-medium tracking-[0.08em] text-[#F2ECE2] transition-colors duration-200 hover:bg-[#9E281B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B1613]"
              >
                <span>Ouvrir l’itinéraire</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#D1B585] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right column: Bespoke estate-style antique brass cartographic map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 flex flex-col border border-[#B5915A]/45 bg-[#E8DFD1]/35 p-2.5 sm:p-3"
          >
            <div className="flex flex-1 flex-col bg-[#120F0D] text-[#F2ECE2] border border-[#332922] overflow-hidden">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px]">
                <svg
                  viewBox="0 0 520 380"
                  className="h-full w-full object-cover"
                  role="img"
                  aria-label="Plan schématique de Royat et des communes voisines : Chamalières, Ceyrat et Charade"
                >
                  {/* Delicate topographic volcanic contours */}
                  <g fill="none" stroke="#2A221C" strokeWidth="1">
                    <path d="M-40 120 Q 110 80 220 140 T 560 90" />
                    <path d="M-40 165 Q 130 120 250 185 T 560 150" />
                    <path d="M-40 215 Q 140 175 270 230 T 560 210" />
                    <path d="M-40 270 Q 160 230 285 280 T 560 275" />
                    <ellipse cx="90" cy="145" rx="75" ry="48" />
                    <ellipse cx="90" cy="145" rx="45" ry="28" />
                    <ellipse cx="220" cy="330" rx="95" ry="50" />
                  </g>

                  {/* Tiretaine stream stylized curve */}
                  <path
                    d="M 10 215 C 110 210, 180 205, 260 198 C 340 190, 410 170, 520 150"
                    fill="none"
                    stroke="#332C25"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Secondary streets */}
                  <g fill="none" stroke="#362C24" strokeWidth="1.2">
                    <path d="M 190 0 L 245 188 L 210 380" />
                    <path d="M 330 0 L 395 150 L 450 380" />
                    <path d="M 40 70 L 258 190 L 360 320" />
                  </g>

                  {/* Rue Nationale antique brass primary axis */}
                  <path
                    d="M 0 245 C 100 225, 190 202, 260 190 C 330 178, 415 148, 520 118"
                    fill="none"
                    stroke="#6B563A"
                    strokeWidth="2.4"
                  />

                  {/* Animated dashed delivery arc */}
                  {selectedZone.id !== 'royat' && (
                    <motion.path
                      key={selectedZone.id}
                      d={`M ${origin.cx} ${origin.cy} Q ${(origin.cx + selectedZone.cx) / 2} ${
                        Math.min(origin.cy, selectedZone.cy) - 38
                      } ${selectedZone.cx} ${selectedZone.cy}`}
                      fill="none"
                      stroke="#D1B585"
                      strokeWidth="1.8"
                      strokeDasharray="5 5"
                      initial={{ pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.55, ease: EASE }}
                    />
                  )}

                  {/* Minimal antique brass compass rose */}
                  <g transform="translate(465, 52)" stroke="#B5915A" strokeWidth="0.9" fill="none" opacity="0.65">
                    <circle r="16" />
                    <path d="M0 -20 L0 20 M-20 0 L20 0" />
                    <polygon points="0,-14 2.5,-2 -2.5,-2" fill="#B5915A" stroke="none" />
                    <text x="0" y="-24" textAnchor="middle" fill="#D1B585" fontSize="8" stroke="none" className="font-display">
                      N
                    </text>
                  </g>

                  {/* Quiet cartographic labels */}
                  <text
                    x="150"
                    y="224"
                    fill="#9A866B"
                    fontSize="10"
                    className="font-sans"
                    transform="rotate(-9 150 224)"
                  >
                    Rue Nationale
                  </text>
                  <text x="348" y="196" fill="#786A59" fontSize="9.5" className="font-sans">
                    Parc Thermal
                  </text>

                  {/* Zone markers */}
                  {DELIVERY_ZONES.map((zone) => {
                    const isOrigin = zone.id === 'royat';
                    const isSelected = zone.id === selectedZone.id;
                    return (
                      <g
                        key={zone.id}
                        onClick={() => setSelectedZoneId(zone.id)}
                        className="cursor-pointer"
                      >
                        {isOrigin && (
                          <circle
                            cx={zone.cx}
                            cy={zone.cy}
                            r="12"
                            fill="none"
                            stroke="#B5915A"
                            strokeWidth="1.2"
                            className="animate-ring-expand origin-center [transform-box:fill-box]"
                          />
                        )}
                        {isSelected && !isOrigin && (
                          <circle
                            cx={zone.cx}
                            cy={zone.cy}
                            r="13"
                            fill="#B5915A"
                            fillOpacity="0.2"
                          />
                        )}
                        <circle
                          cx={zone.cx}
                          cy={zone.cy}
                          r={isOrigin ? 6 : isSelected ? 5.5 : 4}
                          fill={isOrigin ? '#9E281B' : isSelected ? '#D1B585' : '#8C7E6D'}
                          stroke="#120F0D"
                          strokeWidth="1.5"
                        />
                        <text
                          x={zone.cx}
                          y={zone.cy - 14}
                          textAnchor="middle"
                          fill={isOrigin || isSelected ? '#F2ECE2' : '#A89B8B'}
                          fontSize={isOrigin ? '13.5' : '12'}
                          fontWeight={isOrigin || isSelected ? '600' : '400'}
                          className="font-display"
                        >
                          {zone.name}
                        </text>
                        {isOrigin && (
                          <text
                            x={zone.cx}
                            y={zone.cy + 20}
                            textAnchor="middle"
                            fill="#D1B585"
                            fontSize="9.5"
                            className="font-sans"
                          >
                            La Main à la Pâte · n° 9
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="pointer-events-none absolute top-4 left-4 text-[11px] tracking-[0.14em] text-[#D1B585]">
                  Royat &amp; communes voisines
                </div>
              </div>

              {/* Interactive zone selector bar */}
              <div className="border-t border-[#332922] bg-[#1A1512] p-5 sm:p-6">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir une commune">
                  {DELIVERY_ZONES.map((zone) => {
                    const active = zone.id === selectedZone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        onClick={() => setSelectedZoneId(zone.id)}
                        aria-pressed={active}
                        className={`min-h-10 rounded-none border px-3.5 py-1.5 text-xs font-medium tracking-[0.06em] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5915A] cursor-pointer ${
                          active
                            ? 'border-[#B5915A] bg-[#B5915A] text-[#120F0D]'
                            : 'border-[#332922] bg-transparent text-[#D8CFC2] hover:border-[#B5915A]/60 hover:text-[#F2ECE2]'
                        }`}
                      >
                        {zone.name}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedZone.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-4 flex flex-wrap items-baseline justify-between gap-3 pt-4 border-t border-[#332922] text-sm"
                  >
                    <div>
                      <p className="font-medium text-[#F2ECE2]">{selectedZone.distance}</p>
                      <p className="text-xs text-[#C4B8A8] mt-0.5">{selectedZone.feeLabel}</p>
                    </div>
                    <p className="font-display text-xl italic text-[#D1B585] tabular-nums">
                      {selectedZone.time}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
