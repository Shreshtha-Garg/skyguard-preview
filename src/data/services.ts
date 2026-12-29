import type { Lang } from './site';

export interface CoreService {
  index: string;
  id: string;
  serviceOption: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  spec: Record<Lang, string>;
  icon: 'droplets' | 'shield' | 'sparkles' | 'truck' | 'wrench' | 'award';
}

export interface LedPreset {
  id: string;
  code: string;
  label: Record<Lang, string>;
  description: Record<Lang, string>;
  colors: string[];
  glowHex: string;
}

export const CORE_SERVICES: CoreService[] = [
  {
    index: '01',
    id: 'seamless-gutters',
    serviceOption: 'Seamless Gutters 5"',
    title: { en: 'Seamless Gutters 5" & 6"', es: 'Canaletas Seamless 5" y 6"' },
    description: {
      en: 'Custom-fit aluminum gutter systems fabricated on-site for a tight, leak-resistant roofline run.',
      es: 'Sistemas de canaletas de aluminio fabricados a la medida en sitio para un ajuste firme y sin filtraciones.',
    },
    spec: { en: '5" / 6" K-STYLE', es: 'ESTILO K 5" / 6"' },
    icon: 'droplets',
  },
  {
    index: '02',
    id: 'gutter-guards',
    serviceOption: 'Gutter Guards',
    title: { en: 'Gutter Guards', es: 'Guardas de Canaleta' },
    description: {
      en: 'Protection systems engineered to keep leaves and debris out so rainwater moves cleanly toward downspouts.',
      es: 'Sistemas de protección que mantienen hojas y residuos fuera para que el agua fluya hacia las bajantes.',
    },
    spec: { en: 'DEBRIS DEFENSE', es: 'CONTROL DE HOJAS' },
    icon: 'shield',
  },
  {
    index: '03',
    id: 'gutter-cleaning',
    serviceOption: 'Gutter Cleaning',
    title: { en: 'Gutter Cleaning', es: 'Limpieza de Canaletas' },
    description: {
      en: 'Thorough seasonal clearing and drainage checks to prevent backups, overflow, and siding runoff.',
      es: 'Mantenimiento preventivo y revisión de drenaje para evitar tapones, desbordamientos y humedad.',
    },
    spec: { en: 'MAINTENANCE', es: 'MANTENIMIENTO' },
    icon: 'sparkles',
  },
  {
    index: '04',
    id: 'on-site-fabrication',
    serviceOption: 'Seamless Gutters 6"',
    title: { en: 'On-Site Fabrication', es: 'Fabricación en Sitio' },
    description: {
      en: 'We bring the roll-forming machine directly to your driveway. Every section is measured and cut on the spot.',
      es: 'Llevamos la máquina formadora directamente a tu propiedad. Cada tramo se mide y corta en el momento.',
    },
    spec: { en: 'MOBILE MILL', es: 'EQUIPO MÓVIL' },
    icon: 'truck',
  },
  {
    index: '05',
    id: 'professional-installation',
    serviceOption: 'Full Package (Gutters + LED)',
    title: { en: 'Professional Installation', es: 'Instalación Profesional' },
    description: {
      en: 'Experienced crew serving homeowners across San Antonio and surrounding areas with clean fastening and proper pitch.',
      es: 'Equipo con experiencia en San Antonio y áreas aledañas, cuidando la fijación y la pendiente correcta.',
    },
    spec: { en: 'SAN ANTONIO, TX', es: 'SAN ANTONIO, TX' },
    icon: 'wrench',
  },
  {
    index: '06',
    id: 'guaranteed-work',
    serviceOption: 'Full Package (Gutters + LED)',
    title: { en: 'Guaranteed Work', es: 'Trabajo Garantizado' },
    description: {
      en: 'Peace of mind backed by our warranty coverage on labor and installed aluminum materials.',
      es: 'Tranquilidad respaldada por nuestra garantía en mano de obra y materiales instalados.',
    },
    spec: { en: 'LABOR + MATERIAL', es: 'OBRA + MATERIAL' },
    icon: 'award',
  },
];

export const LED_PRESETS: LedPreset[] = [
  {
    id: 'warm',
    code: '2700K',
    label: { en: 'Warm White', es: 'Blanco Cálido' },
    description: {
      en: 'Soft architectural wash for everyday evenings along fascia and gables.',
      es: 'Iluminación arquitectónica suave para las noches cotidianas en la fachada.',
    },
    colors: ['#F4C97A'],
    glowHex: '#F4C97A',
  },
  {
    id: 'crisp',
    code: '5000K',
    label: { en: 'Crisp White', es: 'Blanco Frío' },
    description: {
      en: 'Clean neutral security lighting across entryways, peaks, and driveway edges.',
      es: 'Luz neutra y limpia para entradas, picos del techo y perímetro del garaje.',
    },
    colors: ['#E2F1FF'],
    glowHex: '#93C5FD',
  },
  {
    id: 'gameday',
    code: 'PRESET',
    label: { en: 'Game Day', es: 'Día de Partido' },
    description: {
      en: 'Switch roofline colors straight from the smartphone app for watch nights.',
      es: 'Cambia los colores desde la app del celular para noches de partido.',
    },
    colors: ['#F59E0B', '#F8FAFC'],
    glowHex: '#F59E0B',
  },
  {
    id: 'holiday',
    code: 'SCENE',
    label: { en: 'Holiday', es: 'Festivo' },
    description: {
      en: 'Custom seasonal palettes saved year-round without climbing a ladder again.',
      es: 'Escenas de temporada guardadas todo el año sin volver a subir escaleras.',
    },
    colors: ['#22C55E', '#EF4444', '#FDE68A'],
    glowHex: '#34D399',
  },
];

export const SERVICE_FORM_OPTIONS: { value: string; label: Record<Lang, string> }[] = [
  { value: 'Seamless Gutters 5"', label: { en: 'Seamless Gutters 5"', es: 'Canaletas Seamless 5"' } },
  { value: 'Seamless Gutters 6"', label: { en: 'Seamless Gutters 6"', es: 'Canaletas Seamless 6"' } },
  { value: 'Gutter Guards', label: { en: 'Gutter Guards', es: 'Guardas de Canaleta' } },
  { value: 'Gutter Cleaning', label: { en: 'Gutter Cleaning', es: 'Limpieza de Canaletas' } },
  { value: 'Permanent LED Lighting', label: { en: 'Permanent LED Lighting', es: 'Iluminación LED Permanente' } },
  { value: 'App Control Lighting', label: { en: 'App Control Lighting', es: 'Iluminación con App' } },
  { value: 'Full Package (Gutters + LED)', label: { en: 'Full Package (Gutters + LED)', es: 'Paquete Completo (Canaletas + LED)' } },
  { value: 'Financing Inquiry', label: { en: 'Financing Inquiry', es: 'Consulta de Financiamiento' } },
];
