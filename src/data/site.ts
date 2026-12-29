export const SITE = {
  name: 'SkyGuard Gutters',
  shortName: 'SKYGUARD',
  phoneDisplay: '210-641-3242',
  phoneHref: 'tel:+12106413242',
  whatsappHref: 'https://wa.me/12106413242',
  whatsappNumber: '12106413242',
  email: 'Ccastro@sggutters.com',
  emailHref: 'mailto:Ccastro@sggutters.com',
  instagramHandle: '@sggutters',
  instagramHref: 'https://instagram.com/sggutters',
  copyrightYear: 2026,
} as const;

export type Lang = 'en' | 'es';
export type Theme = 'light' | 'dark';

export interface StatItem {
  value: string;
  label: Record<Lang, string>;
  code: string;
}

export const STATS: StatItem[] = [
  { value: '500+', code: '01', label: { en: 'Homes Protected', es: 'Hogares Protegidos' } },
  { value: '10+', code: '02', label: { en: 'Years Experience', es: 'Años de Experiencia' } },
  { value: '100%', code: '03', label: { en: 'Satisfaction Rate', es: 'Tasa de Satisfacción' } },
  { value: '$40/mo', code: '04', label: { en: 'Financing From', es: 'Financiamiento Desde' } },
];

export const NAV_ITEMS: { id: string; label: Record<Lang, string> }[] = [
  { id: 'services', label: { en: 'Services', es: 'Servicios' } },
  { id: 'why-gutters', label: { en: 'Protection', es: 'Protección' } },
  { id: 'gallery', label: { en: 'Gallery', es: 'Galería' } },
  { id: 'colors', label: { en: 'Colors', es: 'Colores' } },
  { id: 'financing', label: { en: 'Financing', es: 'Financiamiento' } },
  { id: 'about', label: { en: 'About', es: 'Nosotros' } },
  { id: 'contact', label: { en: 'Contact', es: 'Contacto' } },
];
