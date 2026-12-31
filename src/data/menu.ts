import heroOvenImg from '../assets/images/hero_neapolitan_oven_1798719421183.jpg';
import craftDoughImg from '../assets/images/craft_kneading_dough_1798719422125.jpg';
import craftFireImg from '../assets/images/craft_wood_fire_1798719423139.jpg';
import pizzaBurrataImg from '../assets/images/pizza_burrata_special_1798719423311.jpg';
import pizzaAuvergneImg from '../assets/images/pizza_auvergne_cheese_1798719423903.jpg';
import pizzaDiavolaImg from '../assets/images/pizza_diavola_classic_1798719424650.jpg';
import italianIngredientsImg from '../assets/images/italian_ingredients_still_life_1798720599570.jpg';
import auvergneCheeseImg from '../assets/images/auvergne_cheese_board_1798720600030.jpg';
import tiramisuEditorialImg from '../assets/images/tiramisu_espresso_editorial_1798720600555.jpg';
import type {
  CraftStep,
  DeliveryZone,
  MenuCategory,
  MenuItem,
  OpeningHour,
  Supplement,
} from '../types';

export const RESTAURANT_INFO = {
  name: 'La Main à la Pâte',
  street: '9 Rue Nationale',
  cityLine: '63130 Royat, France',
  phoneDisplay: '04 73 30 80 87',
  phoneHref: 'tel:+33473308087',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=9+Rue+Nationale+63130+Royat+France',
  website: 'lamainalapatepizzeria.fr',
  heroImage: heroOvenImg,
  heroAlt:
    'Pizza napolitaine artisanale sortie du four sur sa pelle en bois, pâte alvéolée, mozzarella fior di latte et basilic frais devant la braise',
};

export const PROVENANCE_ITEMS = [
  {
    id: 'italie',
    roman: 'I',
    origin: 'Campanie & Pouilles',
    title: 'L’âme italienne',
    description:
      'Farine de blé tendre sélectionnée, tomates charnues mijotées chaque jour, mozzarella fior di latte, burrata crémeuse des Pouilles et huile d’olive extra vierge pressée à froid.',
    details: 'San Marzano · Fior di Latte · Huile d’olive vierge extra',
    image: italianIngredientsImg,
    imageAlt:
      'Nature morte de tomates San Marzano sur grappe, bol de burrata fraîche, huile d’olive extra vierge et basilic frais sur pierre sombre',
  },
  {
    id: 'auvergne',
    roman: 'II',
    origin: 'Puy-de-Dôme · Massif du Sancy',
    title: 'Le terroir d’Auvergne',
    description:
      'Parce que Royat s’ancre sur la pierre volcanique, nos créations marient le geste napolitain aux fromages fermiers AOP locaux : Saint-Nectaire fondant, Cantal entre-deux et Bleu d’Auvergne.',
    details: 'Saint-Nectaire AOP · Cantal · Champignons des bois',
    image: auvergneCheeseImg,
    imageAlt:
      'Sélection de fromages affinés Saint-Nectaire AOP et Cantal, girolles rôties, miel de montagne et noix sur ardoise volcanique',
  },
];

export const DOLCI_SPOTLIGHT = {
  image: tiramisuEditorialImg,
  alt: 'Part de tiramisu artisanal maison saupoudré de cacao amer servi sur assiette en céramique avec espresso italien',
};

export const CATEGORY_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'Toute la carte' },
  { id: 'italiane', label: 'Pizze Italiane' },
  { id: 'auvergne', label: 'Auvergne' },
  { id: 'classiche', label: 'Pizze Classiche' },
  { id: 'dolci', label: 'Desserts & Boissons' },
];

export const SUPPLEMENTS: Supplement[] = [
  { id: 'burrata', name: 'Burrata entière des Pouilles', price: 3.5 },
  { id: 'parme', name: 'Jambon cru italien affiné', price: 2.5 },
  { id: 'saint-nectaire', name: 'Saint-Nectaire AOP', price: 2.0 },
  { id: 'fior-di-latte', name: 'Double mozzarella fior di latte', price: 2.0 },
  { id: 'roquette', name: 'Roquette sauvage & parmesan', price: 1.5 },
  { id: 'oeuf', name: 'Œuf fermier', price: 1.5 },
  { id: 'olives', name: 'Olives noires & câpres', price: 1.0 },
  { id: 'huile-piment', name: 'Huile pimentée maison', price: 0.0 },
];

export const MENU_ITEMS: MenuItem[] = [
  // Pizza del Mese (also under Auvergne)
  {
    id: 'arverne-aux-bois',
    name: "L'Arverne aux Bois",
    category: 'auvergne',
    categoryLabel: 'Pizza del Mese',
    description:
      'Crème fraîche légère, mozzarella fior di latte, Saint-Nectaire AOP fondant, champignons des bois et girolles poêlées, oignons confits, brins de thym frais.',
    price: 15.5,
    base: 'Crème',
    vegetarian: true,
    featured: true,
    isMonthlySpecial: true,
    note: 'Édition du mois',
    image: pizzaAuvergneImg,
    imageAlt:
      "Pizza blanche artisanale L'Arverne aux Bois au Saint-Nectaire AOP, champignons des bois rôtis, oignons confits et thym frais",
  },

  // Pizze Italiane
  {
    id: 'la-burrata',
    name: 'La Burrata',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Sauce tomate maison, burrata crémeuse des Pouilles déposée après cuisson, tomates cerises, roquette sauvage, copeaux de Parmigiano Reggiano, filet d’huile d’olive extra vierge.',
    price: 15.9,
    base: 'Tomate',
    vegetarian: true,
    featured: true,
    note: 'Signature',
    image: pizzaBurrataImg,
    imageAlt:
      'Pizza napolitaine La Burrata garnie de sa burrata crémeuse entière, roquette fraîche, tomates cerises et copeaux de parmesan',
  },
  {
    id: 'margherita-verace',
    name: 'Margherita',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Sauce tomate maison mijotée, mozzarella fior di latte, feuilles de basilic frais, huile d’olive extra vierge.',
    price: 10.5,
    base: 'Tomate',
    vegetarian: true,
    note: 'Classique napolitaine',
  },
  {
    id: 'diavola',
    name: 'La Diavola',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Sauce tomate maison, mozzarella fior di latte, spianata calabrese piquante, olives noires, basilic frais et touche de piment doux.',
    price: 14.0,
    base: 'Tomate',
    spicy: true,
    featured: true,
    note: 'Relevée',
    image: pizzaDiavolaImg,
    imageAlt:
      'Pizza artisanale La Diavola à la sauce tomate, mozzarella fior di latte, spianata calabrese légèrement grillée et olives noires',
  },
  {
    id: 'parma',
    name: 'Parma',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Sauce tomate maison, mozzarella fior di latte, jambon cru italien affiné ajouté à la sortie du four, roquette fraîche, copeaux de parmesan.',
    price: 15.0,
    base: 'Tomate',
  },
  {
    id: 'tartufata',
    name: 'Tartufata',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Crème à la truffe noire, mozzarella fior di latte, champignons de Paris frais, copeaux de parmesan, jeunes pousses de roquette.',
    price: 16.5,
    base: 'Crème',
    vegetarian: true,
    note: 'Signature',
  },
  {
    id: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Crème fraîche, mozzarella fior di latte, gorgonzola AOP, taleggio fondant et Parmigiano Reggiano, poivre noir concassé.',
    price: 13.5,
    base: 'Crème',
    vegetarian: true,
  },
  {
    id: 'napoletana',
    name: 'Napoletana',
    category: 'italiane',
    categoryLabel: 'Pizze Italiane',
    description:
      'Sauce tomate maison, mozzarella fior di latte, filets d’anchois de Méditerranée, câpres, olives noires, origan séché.',
    price: 12.5,
    base: 'Tomate',
  },

  // Auvergne
  {
    id: 'la-royat',
    name: 'La Royat',
    category: 'auvergne',
    categoryLabel: 'Auvergne',
    description:
      'Crème fraîche, mozzarella fior di latte, Saint-Nectaire fermier AOP, jambon d’Auvergne séché, pommes de terre fondantes, persillade.',
    price: 14.9,
    base: 'Crème',
    note: 'Recette locale',
  },
  {
    id: 'cantalienne',
    name: 'La Cantalienne',
    category: 'auvergne',
    categoryLabel: 'Auvergne',
    description:
      'Sauce tomate maison, mozzarella fior di latte, Cantal entre-deux AOP, lardons fumés, oignons rouges, noix torréfiées.',
    price: 14.5,
    base: 'Tomate',
  },
  {
    id: 'bleu-et-miel',
    name: 'Bleu d’Auvergne & Miel',
    category: 'auvergne',
    categoryLabel: 'Auvergne',
    description:
      'Crème fraîche, mozzarella fior di latte, Bleu d’Auvergne AOP, éclats de noix, filet de miel de fleurs d’Auvergne, poivre du moulin.',
    price: 14.0,
    base: 'Crème',
    vegetarian: true,
  },
  {
    id: 'savoyarde',
    name: 'Savoyarde',
    category: 'auvergne',
    categoryLabel: 'Auvergne',
    description:
      'Crème fraîche, mozzarella fior di latte, reblochon fondant, lardons fumés, pommes de terre grenaille, oignons émincés.',
    price: 14.5,
    base: 'Crème',
  },

  // Pizze Classiche
  {
    id: 'reine',
    name: 'Regina',
    category: 'classiche',
    categoryLabel: 'Pizze Classiche',
    description:
      'Sauce tomate maison, mozzarella fior di latte, jambon blanc italien, champignons frais émincés, origan.',
    price: 12.5,
    base: 'Tomate',
  },
  {
    id: 'chevre-miel',
    name: 'Chèvre Miel',
    category: 'classiche',
    categoryLabel: 'Pizze Classiche',
    description:
      'Crème fraîche, mozzarella fior di latte, bûche de chèvre affinée, miel de fleurs, noix concassées et une pointe d’origan.',
    price: 13.0,
    base: 'Crème',
    vegetarian: true,
  },
  {
    id: 'orientale',
    name: 'Orientale',
    category: 'classiche',
    categoryLabel: 'Pizze Classiche',
    description:
      'Sauce tomate maison, mozzarella fior di latte, merguez grillées, poivrons doux, oignons rouges, olives noires, œuf.',
    price: 13.5,
    base: 'Tomate',
    spicy: true,
  },
  {
    id: 'vegetarienne',
    name: 'Ortolana',
    category: 'classiche',
    categoryLabel: 'Pizze Classiche',
    description:
      'Sauce tomate maison, mozzarella fior di latte, courgettes et aubergines grillées, poivrons, tomates cerises, basilic frais.',
    price: 13.0,
    base: 'Tomate',
    vegetarian: true,
  },
  {
    id: 'indienne',
    name: 'Indienne',
    category: 'classiche',
    categoryLabel: 'Pizze Classiche',
    description:
      'Crème fraîche délicatement parfumée au curry doux, mozzarella fior di latte, émincé de poulet rôti, poivrons, oignons.',
    price: 13.5,
    base: 'Crème',
  },
  {
    id: 'calzone',
    name: 'Calzone Classica',
    category: 'classiche',
    categoryLabel: 'Pizze Classiche',
    description:
      'Chausson doré au four : sauce tomate maison, mozzarella fior di latte, ricotta, jambon blanc italien, œuf fermier.',
    price: 14.0,
    base: 'Tomate',
  },

  // Desserts & Boissons
  {
    id: 'tiramisu',
    name: 'Tiramisu della Casa',
    category: 'dolci',
    categoryLabel: 'Dessert maison',
    description:
      'Mascarpone monté minute, biscuits à la cuillère imbibés d’espresso italien, cacao amer.',
    price: 5.5,
    vegetarian: true,
    image: tiramisuEditorialImg,
    imageAlt:
      'Part de tiramisu maison saupoudré de cacao amer, servi avec un espresso italien',
  },
  {
    id: 'panna-cotta',
    name: 'Panna Cotta Vanille',
    category: 'dolci',
    categoryLabel: 'Dessert maison',
    description: 'Crème cuite infusée à la vanille, coulis de fruits rouges de saison.',
    price: 4.9,
    vegetarian: true,
  },
  {
    id: 'calzone-nocciolata',
    name: 'Calzone Nocciolata',
    category: 'dolci',
    categoryLabel: 'Dessert chaud',
    description:
      'Pâte fraîche garnie de pâte à tartiner italienne aux noisettes et éclats de noisettes torréfiées.',
    price: 6.5,
    vegetarian: true,
  },
  {
    id: 'san-pellegrino',
    name: 'San Pellegrino 50 cl',
    category: 'dolci',
    categoryLabel: 'Boisson',
    description: 'Eau minérale naturelle italienne finement pétillante.',
    price: 2.5,
  },
  {
    id: 'limonata',
    name: 'Limonata Siciliana 33 cl',
    category: 'dolci',
    categoryLabel: 'Boisson',
    description: 'Boisson pétillante artisanale au jus de citrons de Sicile.',
    price: 3.0,
  },
  {
    id: 'moretti',
    name: 'Birra Moretti 33 cl',
    category: 'dolci',
    categoryLabel: 'Bière italienne',
    description: 'Lager italienne équilibrée, idéale avec une pizza sortie du four.',
    price: 3.8,
  },
];

export const CRAFT_STEPS: CraftStep[] = [
  {
    id: 'petrissage',
    number: '01',
    title: 'Pétrissage chaque matin',
    shortTitle: 'Pétrissage',
    detail:
      'Notre pâte est pétrie sur place chaque matin avec une farine italienne sélectionnée, de l’eau filtrée et une pointe de sel marin. Aucun raccourci, aucun additif.',
    metric: 'Hydratation maîtrisée · 65 %',
    image: craftDoughImg,
    imageAlt:
      'Mains farinées du pizzaiolo façonnant un pâton de pâte à pizza artisanale sur un plan de travail en pierre sombre',
  },
  {
    id: 'maturation',
    number: '02',
    title: 'Maturation lente à froid',
    shortTitle: 'Maturation',
    detail:
      'Les pâtons reposent jusqu’à 48 heures en chambre froide contrôlée. Cette fermentation lente développe des arômes subtils et offre un bord alvéolé, léger et digeste.',
    metric: 'Repos contrôlé · 48 heures',
    image: pizzaDiavolaImg,
    imageAlt:
      'Bordure soufflée et tigrée issue d’une fermentation lente de 48 heures sur une pizza napolitaine artisanale',
  },
  {
    id: 'garniture',
    number: '03',
    title: 'Façonnage main & produits vrais',
    shortTitle: 'Produits & main',
    detail:
      'Jamais de rouleau ni de laminoir : chaque disque est étiré du bout des doigts, puis garni à la commande de sauce tomate maison, fior di latte d’Italie et fromages d’Auvergne.',
    metric: 'Italie & Auvergne · À la commande',
    image: pizzaBurrataImg,
    imageAlt:
      'Pizza napolitaine fraîchement garnie de burrata des Pouilles, roquette sauvage, tomates cerises et copeaux de parmesan',
  },
  {
    id: 'cuisson',
    number: '04',
    title: 'Saisie à haute température',
    shortTitle: 'Cuisson',
    detail:
      'Enfournée sur pierre brûlante autour de 450 °C, la pizza cuit en environ 90 secondes : bord soufflé et tigré, cœur moelleux, garnitures préservées.',
    metric: 'Four sur pierre · 450 °C',
    image: craftFireImg,
    imageAlt:
      'Intérieur du four traditionnel en briques aux flammes vives, pizza en fin de cuisson sur la sole de pierre',
  },
];

export const CRAFT_METRICS = [
  { value: 48, suffix: ' h', label: 'Maturation lente des pâtons' },
  { value: 450, suffix: ' °C', label: 'Température de saisie sur pierre' },
  { value: 90, suffix: ' s', label: 'Temps moyen de cuisson au four' },
  { value: 100, suffix: ' %', label: 'Pâte pétrie chaque jour à Royat' },
];

export const OPENING_HOURS: OpeningHour[] = [
  { dayIndex: 1, day: 'Lundi', hours: 'Fermé', closed: true },
  { dayIndex: 2, day: 'Mardi', hours: '18h30 – 22h00', openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 },
  { dayIndex: 3, day: 'Mercredi', hours: '18h30 – 22h00', openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 },
  { dayIndex: 4, day: 'Jeudi', hours: '18h30 – 22h00', openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 },
  { dayIndex: 5, day: 'Vendredi', hours: '18h30 – 23h00', openMinutes: 18 * 60 + 30, closeMinutes: 23 * 60 },
  { dayIndex: 6, day: 'Samedi', hours: '18h30 – 23h00', openMinutes: 18 * 60 + 30, closeMinutes: 23 * 60 },
  { dayIndex: 0, day: 'Dimanche', hours: '18h30 – 22h00', openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'royat', name: 'Royat', time: 'Sur place', distance: '9 Rue Nationale · 63130 Royat', feeLabel: 'Vente à emporter dès 18h30', cx: 260, cy: 190 },
  { id: 'chamalieres', name: 'Chamalières', time: '~ 6 min', distance: '1,8 km à l’est de la pizzeria', feeLabel: 'Retrait facile à Royat', cx: 410, cy: 145 },
  { id: 'ceyrat', name: 'Ceyrat', time: '~ 10 min', distance: '3,2 km au sud de la pizzeria', feeLabel: 'Retrait facile à Royat', cx: 220, cy: 315 },
  { id: 'charade', name: 'Charade', time: '~ 9 min', distance: '3,5 km à l’ouest de la pizzeria', feeLabel: 'Retrait facile à Royat', cx: 105, cy: 155 },
];

export const PICKUP_SLOTS = ['Dès que possible', '18h45', '19h15', '19h45', '20h15', '20h45', '21h15', '21h45'];

export function formatPrice(amount: number): string {
  return `${amount.toFixed(2).replace('.', ',')} €`;
}

export function getParisOpenStatus(): { isOpen: boolean; label: string; dayIndex: number } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Paris',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const map: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const dayIndex = map[weekdayStr] ?? 1;
    const today = OPENING_HOURS.find((h) => h.dayIndex === dayIndex);
    const totalMinutes = hour * 60 + minute;

    if (!today || today.closed || today.openMinutes === undefined || today.closeMinutes === undefined) {
      return { isOpen: false, label: 'Fermé le lundi · Réouverture mardi à 18h30', dayIndex };
    }

    if (totalMinutes >= today.openMinutes && totalMinutes < today.closeMinutes) {
      return { isOpen: true, label: `Ouvert ce soir · ${today.hours}`, dayIndex };
    }

    if (totalMinutes < today.openMinutes) {
      return { isOpen: false, label: `Ouverture ce soir à 18h30 (${today.hours})`, dayIndex };
    }

    const nextDayIndex = (dayIndex + 1) % 7;
    const nextDay = OPENING_HOURS.find((h) => h.dayIndex === nextDayIndex);
    if (nextDay?.closed) {
      return { isOpen: false, label: 'Fermé · Réouverture mardi à 18h30', dayIndex };
    }
    return { isOpen: false, label: 'Service terminé · Réouverture demain à 18h30', dayIndex };
  } catch {
    return { isOpen: false, label: 'Mardi au dimanche · dès 18h30', dayIndex: 2 };
  }
}
