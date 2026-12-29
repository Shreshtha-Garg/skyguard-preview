import type { Lang } from './site';

export type GalleryCategory = 'all' | 'installs' | 'fleet' | 'diagrams';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  aspectClass: string;
  matWhite?: boolean;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  alt: Record<Lang, string>;
  tag: Record<Lang, string>;
  layoutSlot: 'wide' | 'portrait-tall' | 'portrait' | 'diagram';
}

// Captions verified directly against audit/originals/ pixels.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'fleet-truck',
    category: 'fleet',
    src: '/images/gallery-fleet-888.webp',
    srcSet: '/images/gallery-fleet-640.webp 640w, /images/gallery-fleet-888.webp 888w',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 50vw',
    width: 888,
    height: 666,
    aspectClass: 'aspect-[4/3]',
    layoutSlot: 'wide',
    title: { en: 'SkyGuard Service Truck', es: 'Camión de Servicio SkyGuard' },
    caption: {
      en: 'Wrapped SkyGuard Gutters mobile service truck equipped for on-site fabrication in San Antonio neighborhoods.',
      es: 'Camión rotulado de SkyGuard Gutters equipado para fabricación en sitio en San Antonio.',
    },
    alt: {
      en: 'SkyGuard Gutters wrapped white service box truck parked outside a residential neighborhood',
      es: 'Camión blanco rotulado de SkyGuard Gutters estacionado en una zona residencial',
    },
    tag: { en: 'Fleet', es: 'Flota' },
  },
  {
    id: 'assembly-diagram',
    category: 'diagrams',
    src: '/images/gutter-assembly-diagram-616.webp',
    srcSet: '/images/gutter-assembly-diagram-616.webp 616w',
    sizes: '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 50vw',
    width: 616,
    height: 481,
    aspectClass: 'aspect-[5/4]',
    matWhite: true,
    layoutSlot: 'diagram',
    title: { en: 'Gutter Mounting Cutaway Diagram', es: 'Diagrama de Montaje de Canaleta' },
    caption: {
      en: 'Technical cross-section detailing roof apron, ice and water barrier, fascia board, gutter hanger, and screw placement.',
      es: 'Corte técnico que muestra botaguas, barrera impermeable, fascia, soporte interno y fijación con tornillo.',
    },
    alt: {
      en: 'Cutaway diagram showing roof apron, fascia board, gutter hanger, and seamless gutter fastening',
      es: 'Diagrama de corte que muestra botaguas, tabla fascia, soporte y fijación de canaleta',
    },
    tag: { en: 'Diagram', es: 'Diagrama' },
  },
  {
    id: 'brick-black-run',
    category: 'installs',
    src: '/images/gallery-premium-install-768.webp',
    srcSet: '/images/gallery-premium-install-560.webp 560w, /images/gallery-premium-install-768.webp 768w',
    sizes: '(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 25vw',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    layoutSlot: 'portrait',
    title: { en: 'Black Seamless Run on Brick', es: 'Canaleta Negra en Casa de Ladrillo' },
    caption: {
      en: 'Side-elevation black seamless gutter and full-height downspout directing runoff cleanly past the wood fence.',
      es: 'Canaleta seamless negra y bajante vertical completa que dirige el agua lejos del costado de ladrillo.',
    },
    alt: {
      en: 'Brick home exterior corner with matte black seamless gutter and downspout',
      es: 'Esquina de casa de ladrillo con canaleta seamless negra y bajante vertical',
    },
    tag: { en: 'Install', es: 'Instalación' },
  },
  {
    id: 'crew-install',
    category: 'installs',
    src: '/images/gallery-seamless-gutters-768.webp',
    srcSet: '/images/gallery-seamless-gutters-560.webp 560w, /images/gallery-seamless-gutters-768.webp 768w',
    sizes: '(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 25vw',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    layoutSlot: 'portrait',
    title: { en: 'Crew Roofline Installation', es: 'Equipo en Instalación de Techo' },
    caption: {
      en: 'SkyGuard installers aligning and securing a continuous seamless aluminum gutter run along a brick roofline.',
      es: 'Instaladores de SkyGuard alineando y fijando un tramo continuo de aluminio en una fachada de ladrillo.',
    },
    alt: {
      en: 'SkyGuard Gutters installation crew in safety vests fitting seamless gutters from ladders',
      es: 'Equipo de instalación de SkyGuard con chalecos de seguridad colocando canaletas desde escaleras',
    },
    tag: { en: 'Install', es: 'Instalación' },
  },
  {
    id: 'bronze-corner',
    category: 'installs',
    src: '/images/gallery-roofline-corner-576.webp',
    srcSet: '/images/gallery-roofline-corner-576.webp 576w',
    sizes: '(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 25vw',
    width: 576,
    height: 1024,
    aspectClass: 'aspect-[9/16]',
    layoutSlot: 'portrait-tall',
    title: { en: 'Bronze Two-Tier Corner Return', es: 'Esquina Bronce en Dos Niveles' },
    caption: {
      en: 'Brown/bronze seamless gutter tying an upper eave into a lower brick corner downspout with clean miter fit.',
      es: 'Canaleta color bronce conectando el alero superior hacia una bajante de esquina en ladrillo.',
    },
    alt: {
      en: 'Vertical exterior shot of bronze seamless gutter and corner downspout along a brick wall',
      es: 'Vista vertical de canaleta seamless color bronce y bajante en esquina de ladrillo',
    },
    tag: { en: 'Detail', es: 'Detalle' },
  },
  {
    id: 'residential-dusk',
    category: 'installs',
    src: '/images/gallery-residential-project-768.webp',
    srcSet: '/images/gallery-residential-project-560.webp 560w, /images/gallery-residential-project-768.webp 768w',
    sizes: '(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 25vw',
    width: 768,
    height: 1024,
    aspectClass: 'aspect-[3/4]',
    layoutSlot: 'portrait',
    title: { en: 'White Seamless Gutter & Downspout', es: 'Canaleta y Bajante Seamless Blanca' },
    caption: {
      en: 'Texas residence finished with white seamless guttering and curved downspout framing the garage corner at dusk.',
      es: 'Residencia en Texas con canaleta seamless blanca y bajante curva en la esquina del garaje al atardecer.',
    },
    alt: {
      en: 'Dusk view of a Texas home exterior with white seamless gutter and curved downspout',
      es: 'Vista al atardecer de una casa en Texas con canaleta seamless blanca y bajante curva',
    },
    tag: { en: 'Install', es: 'Instalación' },
  },
  {
    id: 'downspout-closeup',
    category: 'installs',
    src: '/images/gallery-gutter-guard-1120.webp',
    srcSet: '/images/gallery-gutter-guard-640.webp 640w, /images/gallery-gutter-guard-1120.webp 1120w',
    sizes: '(max-width: 767px) 50vw, (max-width: 1023px) 50vw, 25vw',
    width: 1120,
    height: 1400,
    aspectClass: 'aspect-[4/5]',
    layoutSlot: 'portrait',
    title: { en: 'Black Gutter & Elbow Close-Up', es: 'Detalle de Canaleta y Codo Negro' },
    caption: {
      en: 'Close-up of a dark aluminum K-style gutter corner and ribbed curved elbow transition under the fascia.',
      es: 'Acercamiento de esquina en canaleta estilo K de aluminio oscuro y codo curvo bajo la fascia.',
    },
    alt: {
      en: 'Close-up of black seamless K-style gutter corner and curved ribbed downspout elbow',
      es: 'Detalle de esquina de canaleta negra estilo K y codo curvo acanalado',
    },
    tag: { en: 'Detail', es: 'Detalle' },
  },
];
