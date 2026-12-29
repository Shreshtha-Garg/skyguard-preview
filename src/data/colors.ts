import type { Lang } from './site';

export interface GutterColor {
  id: string;
  hex: string;
  label: Record<Lang, string>;
  lightChip: boolean;
  tone: Record<Lang, string>;
}

export interface WallBackdrop {
  id: 'stucco' | 'limestone' | 'brick';
  label: Record<Lang, string>;
  wallHex: string;
  trimHex: string;
  roofHex: string;
  texture: 'stucco' | 'limestone' | 'brick';
  inkOnWall: string;
}

export const GUTTER_COLORS: GutterColor[] = [
  { id: 'white', hex: '#F2F2ED', label: { en: 'White', es: 'Blanco' }, lightChip: true, tone: { en: 'Crisp matte neutral', es: 'Neutro claro' } },
  { id: 'almond', hex: '#E0D5C1', label: { en: 'Almond', es: 'Almendra' }, lightChip: true, tone: { en: 'Warm light neutral', es: 'Neutro cálido' } },
  { id: 'ivory', hex: '#ECE5D2', label: { en: 'Ivory', es: 'Marfil' }, lightChip: true, tone: { en: 'Soft cream finish', es: 'Acabado crema suave' } },
  { id: 'sandstone', hex: '#C3B197', label: { en: 'Sandstone', es: 'Arenisca' }, lightChip: true, tone: { en: 'Hill Country warm tan', es: 'Tono piedra cálido' } },
  { id: 'clay', hex: '#A49581', label: { en: 'Clay', es: 'Arcilla' }, lightChip: false, tone: { en: 'Earth mid-tone', es: 'Tono tierra medio' } },
  { id: 'brown', hex: '#5D4032', label: { en: 'Brown', es: 'Marrón' }, lightChip: false, tone: { en: 'Classic deep brown', es: 'Marrón clásico' } },
  { id: 'musket-brown', hex: '#48352A', label: { en: 'Musket Brown', es: 'Marrón Mosquete' }, lightChip: false, tone: { en: 'Rich umber finish', es: 'Marrón oscuro intenso' } },
  { id: 'bronze', hex: '#4A3C32', label: { en: 'Bronze', es: 'Bronce' }, lightChip: false, tone: { en: 'Architectural dark bronze', es: 'Bronce arquitectónico' } },
  { id: 'charcoal', hex: '#3A3F45', label: { en: 'Charcoal', es: 'Carbón' }, lightChip: false, tone: { en: 'Modern slate gray', es: 'Gris pizarra moderno' } },
  { id: 'black', hex: '#1B1E23', label: { en: 'Black', es: 'Negro' }, lightChip: false, tone: { en: 'High-contrast matte', es: 'Mate de alto contraste' } },
  { id: 'teal', hex: '#2D6B6F', label: { en: 'Teal', es: 'Verde Azulado' }, lightChip: false, tone: { en: 'Coastal muted accent', es: 'Acento sobrio' } },
  { id: 'forest-green', hex: '#254534', label: { en: 'Forest Green', es: 'Verde Bosque' }, lightChip: false, tone: { en: 'Classic evergreen', es: 'Verde clásico' } },
];

export const WALL_BACKDROPS: WallBackdrop[] = [
  {
    id: 'stucco',
    label: { en: 'Light Stucco', es: 'Estuco Claro' },
    wallHex: '#E8E3D9',
    trimHex: '#F7F5F0',
    roofHex: '#3B424D',
    texture: 'stucco',
    inkOnWall: '#2B303A',
  },
  {
    id: 'limestone',
    label: { en: 'Limestone', es: 'Piedra Caliza' },
    wallHex: '#D5CBB8',
    trimHex: '#EAE3D5',
    roofHex: '#433F3A',
    texture: 'limestone',
    inkOnWall: '#2D2823',
  },
  {
    id: 'brick',
    label: { en: 'Warm Brick', es: 'Ladrillo Cálido' },
    wallHex: '#8C523D',
    trimHex: '#E5DFD3',
    roofHex: '#2C3138',
    texture: 'brick',
    inkOnWall: '#F8F6F2',
  },
];
