export type MenuCategory = 'all' | 'italiane' | 'auvergne' | 'classiche' | 'dolci';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  description: string;
  price: number;
  base?: 'Tomate' | 'Crème' | 'Blanche';
  vegetarian?: boolean;
  spicy?: boolean;
  featured?: boolean;
  isMonthlySpecial?: boolean;
  note?: string;
  image?: string;
  imageAlt?: string;
}

export interface Supplement {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  key: string;
  item: MenuItem;
  supplements: Supplement[];
  quantity: number;
}

export type OrderMode = 'pickup' | 'delivery';

export interface CraftStep {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  detail: string;
  metric: string;
  image: string;
  imageAlt: string;
}

export interface DeliveryZone {
  id: string;
  name: string;
  time: string;
  distance: string;
  feeLabel: string;
  cx: number;
  cy: number;
}

export interface OpeningHour {
  dayIndex: number; // 0 = Sunday, 1 = Monday, ...
  day: string;
  hours: string;
  openMinutes?: number;
  closeMinutes?: number;
  closed?: boolean;
}
