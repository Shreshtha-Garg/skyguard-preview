import type { Lang } from './site';

export interface SiteCopy {
  skipToContent: string;
  meta: { title: string; description: string };
  header: {
    freeQuote: string; callLabel: string; openMenu: string; closeMenu: string;
    switchToLight: string; switchToDark: string; langToggleAria: string; navAria: string;
  };
  hero: {
    location: string; h1: string; lead: string; primaryCta: string; secondaryCta: string;
    whatsappLink: string; photoCaption: string; photoAlt: string; specAria: string; specs: string[];
  };
  services: {
    index: string; title: string; intro: string; cta: string;
    ledIndex: string; ledTitle: string; ledLead: string;
    ledItemOneTitle: string; ledItemOneDesc: string; ledItemTwoTitle: string; ledItemTwoDesc: string;
    ledPreviewLabel: string; ledDisclaimer: string; ledCta: string;
  };
  whyGutters: {
    index: string; title: string; intro: string; causesHeading: string;
    causes: { num: string; title: string; detail: string }[];
    cta: string; imageAlt: string; zoomLabel: string; graphicNote: string;
  };
  gallery: {
    index: string; title: string; subtitle: string;
    filters: { all: string; installs: string; fleet: string; diagrams: string };
    expandLabel: string;
    lightbox: { close: string; prev: string; next: string; dialogLabel: string };
  };
  colors: {
    index: string; title: string; subtitle: string; previewLabel: string; wallLabel: string;
    selectedLabel: string; requestWithColor: string; openChart: string; chartAlt: string;
    disclaimer: string; features: string[];
  };
  financing: {
    index: string; title: string; body: string; checklist: string[]; serviceLine: string;
    priceEyebrow: string; priceUnit: string; priceSub: string; cta: string; footnote: string;
  };
  about: {
    index: string; title: string; body: string;
    pillars: { title: string; detail: string }[]; fleetCaption: string;
  };
  contact: {
    index: string; title: string; lead: string;
    cards: {
      call: string; whatsapp: string; whatsappSub: string; email: string;
      instagram: string; area: string; areaValue: string;
    };
    form: {
      heading: string; nameLabel: string; namePlaceholder: string; phoneLabel: string;
      phonePlaceholder: string; serviceLabel: string; servicePlaceholder: string;
      colorLabel: string; colorNone: string; addressLabel: string; addressPlaceholder: string;
      messageLabel: string; messagePlaceholder: string; submitWhatsapp: string;
      submitEmail: string; copyDetails: string; copied: string;
      validationName: string; validationPhone: string; validationService: string; validationAddress: string;
      confirmedWhatsapp: string; confirmedEmail: string; emailSubjectPrefix: string;
      msgLabels: {
        header: string; name: string; phone: string; service: string; color: string;
        address: string; message: string; notSpecified: string;
      };
    };
  };
  mobileBar: { call: string; whatsapp: string; quote: string; aria: string };
  footer: {
    tagline: string; linksHeading: string; contactHeading: string; rights: string; credentials: string;
    instagramAria: string; whatsappAria: string; emailAria: string; phoneAria: string;
  };
  common: { imageUnavailable: string };
}

export const TRANSLATIONS: Record<Lang, SiteCopy> = {
  en: {
    skipToContent: 'Skip to main content',
    meta: {
      title: 'SkyGuard Gutters | Seamless Gutters & Permanent LED Lighting in San Antonio, TX',
      description: 'Custom 5" and 6" seamless gutters fabricated on-site, gutter guards, and permanent app-controlled LED lighting in San Antonio, TX. Financing from $40/mo. Call 210-641-3242.',
    },
    header: {
      freeQuote: 'Free Quote', callLabel: 'Call 210-641-3242',
      openMenu: 'Open navigation menu', closeMenu: 'Close navigation menu',
      switchToLight: 'Switch to light mode', switchToDark: 'Switch to dark mode',
      langToggleAria: 'Select website language', navAria: 'Primary navigation',
    },
    hero: {
      location: 'SAN ANTONIO, TX',
      h1: 'Seamless gutters and permanent LED lighting, built on-site.',
      lead: 'Custom 5" and 6" aluminum gutter systems, debris guards, and app-controlled architectural roofline lighting for homeowners across San Antonio and surrounding areas.',
      primaryCta: 'Get a Free Quote', secondaryCta: 'Call 210-641-3242',
      whatsappLink: 'Message on WhatsApp',
      photoCaption: 'White seamless gutter | San Antonio',
      photoAlt: 'Dusk view of a Texas home exterior with white seamless gutter and curved downspout by SkyGuard Gutters',
      specAria: 'Key offerings',
      specs: ['5" & 6" Seamless Gutters', 'Gutter Guards', 'Permanent LED Lighting', 'Financing from $40/mo'],
    },
    services: {
      index: '01 / GUTTER SYSTEMS',
      title: 'Built for heavy Texas rain and clean rooflines.',
      intro: 'Every gutter run is extruded on-site from coil-coated aluminum so seams stay out of the equation and downspouts carry water clear of your foundation.',
      cta: 'Request a free estimate',
      ledIndex: '02 / ARCHITECTURAL LED',
      ledTitle: 'Permanent LED lighting controlled from your phone.',
      ledLead: 'Discreet roofline lighting engineered to stay mounted all year. Switch between subtle warm white for daily curb appeal and custom colors for game days or holidays.',
      ledItemOneTitle: 'Permanent LED Lighting',
      ledItemOneDesc: 'Architectural roofline illumination installed cleanly along eaves and gables for year-round durability.',
      ledItemTwoTitle: 'App Control Lighting',
      ledItemTwoDesc: 'Adjust color presets, brightness, schedules, and seasonal patterns directly from your smartphone.',
      ledPreviewLabel: 'SIMULATED SOFFIT ELEVATION PREVIEW',
      ledDisclaimer: 'Interactive preview only. Ask to see nighttime project photos during your free estimate.',
      ledCta: 'Quote LED Lighting',
    },
    whyGutters: {
      index: '03 / DRAINAGE DIAGNOSTIC',
      title: 'Why gutters overflow.',
      intro: 'Small drainage issues quickly turn into damaged fascia, siding streaks, and standing water near the slab. SkyGuard pairs properly pitched seamless gutters with guard options built to keep flow moving.',
      causesHeading: 'Common failure points we eliminate',
      causes: [
        { num: '01', title: 'Debris & Leaf Buildup', detail: 'Accumulated leaves and roof grit dam rainwater inside the trough.' },
        { num: '02', title: 'Improper Gutter Slope', detail: 'Flat or reversed pitch leaves standing water weighing down hangers.' },
        { num: '03', title: 'Clogs & Blockages', detail: 'Blocked elbows and outlets force rainwater over the front lip.' },
        { num: '04', title: 'Undersized Gutters', detail: 'Steep roofs and Texas downpours overwhelm narrow or poorly routed runs.' },
        { num: '05', title: 'Poor Installation', detail: 'Exposed seams and weak fasteners pull away and leak against fascia.' },
      ],
      cta: 'Schedule a gutter quote',
      imageAlt: 'SkyGuard comparison graphic showing clogged overflowing gutters versus protected free-flowing gutters',
      zoomLabel: 'Inspect graphic full size', graphicNote: 'Click diagram to enlarge',
    },
    gallery: {
      index: '04 / FIELD WORK',
      title: 'Installed across San Antonio.',
      subtitle: 'Real jobsite photos, mobile fabrication equipment, and a technical mounting cross-section.',
      filters: { all: 'All', installs: 'Installs & Details', fleet: 'Fleet', diagrams: 'Diagrams' },
      expandLabel: 'Enlarge image',
      lightbox: { close: 'Close', prev: 'Previous image', next: 'Next image', dialogLabel: 'Image preview lightbox' },
    },
    colors: {
      index: '05 / FINISH SELECTOR',
      title: 'Match your roofline in 20+ colors.',
      subtitle: 'Preview 12 popular coil-coated aluminum finishes against three Texas exterior wall styles before requesting your quote.',
      previewLabel: 'LIVE FASCIA & GUTTER PREVIEW', wallLabel: 'Exterior wall',
      selectedLabel: 'Selected finish', requestWithColor: 'Request Quote in',
      openChart: 'View full color chart',
      chartAlt: 'Painted aluminum seamless gutter color selection chart with 20+ finishes',
      disclaimer: 'Screen colors are digital approximations of coil-coated aluminum. Final shade is confirmed from physical sample chips on-site.',
      features: [
        'Fade-resistant aluminum finish',
        'Matches stucco, brick, and limestone homes',
        'Custom color matching available',
        'All colors include warranty coverage',
      ],
    },
    financing: {
      index: '06 / FINANCING',
      title: 'Protect now, pay over time.',
      body: 'Need seamless gutters or permanent lighting without paying everything upfront? Ask about our financing options during your free on-site estimate.',
      checklist: ['Seamless Gutters 5" & 6"', 'Gutter Guards', 'Professional Installation', 'Several Color Options', 'Financing Available'],
      serviceLine: 'Serving San Antonio, TX and surrounding areas.',
      priceEyebrow: 'STARTING AS LOW AS', priceUnit: '/ month',
      priceSub: 'Simple application and quick approval. Protect your home today without straining your budget.',
      cta: 'Ask About Financing',
      footnote: 'Actual monthly payment depends on project scope and approval terms provided during your estimate.',
    },
    about: {
      index: '07 / ABOUT SKYGUARD',
      title: 'Local installation focused on clean lines and lasting drainage.',
      body: 'At SkyGuard Gutters, we help San Antonio homeowners protect their properties with on-site fabricated seamless gutters and dependable installation. Our focus is straightforward: quality materials, disciplined workmanship, and clear communication from estimate to final walkthrough.',
      pillars: [
        { title: 'Fast Installation', detail: 'Mobile on-site fabrication keeps residential turnaround tight and clean.' },
        { title: 'Certified Professionals', detail: 'Trained installers focused on proper slope, fastening, and miters.' },
        { title: 'Timely Completion', detail: 'Clear scheduling and respectful jobsite cleanup.' },
        { title: 'Fully Insured', detail: 'Licensed and insured exterior protection across San Antonio, TX.' },
      ],
      fleetCaption: 'SkyGuard Gutters mobile service unit | 210-641-3242',
    },
    contact: {
      index: '08 / CONTACT & QUOTE',
      title: 'Request a free quote.',
      lead: 'Send your project details directly to our team via WhatsApp or email. No obligation, just practical advice and a clear estimate.',
      cards: {
        call: 'Call or Text', whatsapp: 'WhatsApp', whatsappSub: 'Start a direct chat',
        email: 'Email', instagram: 'Instagram', area: 'Service Area',
        areaValue: 'San Antonio, TX & Surrounding Areas',
      },
      form: {
        heading: 'Project Estimate Request',
        nameLabel: 'Full Name', namePlaceholder: 'Your full name',
        phoneLabel: 'Phone Number', phonePlaceholder: '210-555-0199',
        serviceLabel: 'Service Needed', servicePlaceholder: 'Select a service',
        colorLabel: 'Preferred Gutter Color (Optional)', colorNone: 'Not sure / Decide on-site',
        addressLabel: 'Property Address or ZIP', addressPlaceholder: 'Street address or San Antonio ZIP',
        messageLabel: 'Project Details (Optional)', messagePlaceholder: 'Single or two-story, linear feet if known, or lighting questions',
        submitWhatsapp: 'Send Quote via WhatsApp', submitEmail: 'Send via Email',
        copyDetails: 'Copy Details', copied: 'Copied to clipboard',
        validationName: 'Please enter your name.', validationPhone: 'Please enter a valid phone number.',
        validationService: 'Please select a service.', validationAddress: 'Please enter your property address or ZIP code.',
        confirmedWhatsapp: 'WhatsApp opened with your quote summary. If it did not launch, send via email or copy your details below.',
        confirmedEmail: 'Your email client opened with your quote summary. You can also copy the details below.',
        emailSubjectPrefix: 'Free Quote Request',
        msgLabels: {
          header: 'New Quote Request: SkyGuard Gutters',
          name: 'Name', phone: 'Phone', service: 'Service', color: 'Preferred Color',
          address: 'Address / ZIP', message: 'Message', notSpecified: 'Decide on-site',
        },
      },
    },
    mobileBar: { call: 'Call', whatsapp: 'WhatsApp', quote: 'Free Quote', aria: 'Quick contact actions' },
    footer: {
      tagline: 'On-site seamless gutters, gutter guards, and permanent architectural LED lighting serving San Antonio, TX and surrounding areas.',
      linksHeading: 'Sections', contactHeading: 'Direct Contact',
      rights: 'SkyGuard Gutters. All rights reserved.',
      credentials: 'San Antonio, TX | Licensed & Insured | 210-641-3242',
      instagramAria: 'SkyGuard Gutters on Instagram', whatsappAria: 'Message SkyGuard Gutters on WhatsApp',
      emailAria: 'Email SkyGuard Gutters', phoneAria: 'Call SkyGuard Gutters',
    },
    common: { imageUnavailable: 'Image preview unavailable' },
  },  es: {
    skipToContent: 'Saltar al contenido principal',
    meta: {
      title: 'SkyGuard Gutters | Canaletas Seamless e Iluminación LED Permanente en San Antonio, TX',
      description: 'Canaletas seamless de 5" y 6" fabricadas en sitio, guardas y luces LED permanentes con app en San Antonio, TX. Financiamiento desde $40/mes. Llama al 210-641-3242.',
    },
    header: {
      freeQuote: 'Cotización Gratis', callLabel: 'Llamar al 210-641-3242',
      openMenu: 'Abrir menú de navegación', closeMenu: 'Cerrar menú de navegación',
      switchToLight: 'Cambiar a modo claro', switchToDark: 'Cambiar a modo oscuro',
      langToggleAria: 'Seleccionar idioma del sitio', navAria: 'Navegación principal',
    },
    hero: {
      location: 'SAN ANTONIO, TX',
      h1: 'Canaletas seamless e iluminación LED permanente, hechas en sitio.',
      lead: 'Sistemas de aluminio a la medida de 5" y 6", guardas contra hojas e iluminación arquitectónica controlada desde tu celular para hogares en San Antonio y áreas aledañas.',
      primaryCta: 'Solicitar Cotización Gratis', secondaryCta: 'Llamar 210-641-3242',
      whatsappLink: 'Escribir por WhatsApp',
      photoCaption: 'Canaleta seamless blanca | San Antonio',
      photoAlt: 'Vista al atardecer de una casa en Texas con canaleta seamless blanca y bajante curva de SkyGuard Gutters',
      specAria: 'Servicios principales',
      specs: ['Canaletas Seamless 5" y 6"', 'Guardas de Canaleta', 'Iluminación LED Permanente', 'Financiamiento desde $40/mes'],
    },
    services: {
      index: '01 / SISTEMAS DE CANALETAS',
      title: 'Diseñadas para lluvias fuertes de Texas y líneas limpias.',
      intro: 'Cada tramo se forma en sitio con aluminio esmaltado para evitar uniones innecesarias y alejar el agua correctamente de los cimientos.',
      cta: 'Pedir presupuesto sin costo',
      ledIndex: '02 / LED ARQUITECTÓNICO',
      ledTitle: 'Iluminación LED permanente controlada desde tu celular.',
      ledLead: 'Iluminación discreta instalada en el alero para permanecer todo el año. Cambia entre blanco cálido diario y colores personalizados para eventos o temporadas.',
      ledItemOneTitle: 'Iluminación LED Permanente',
      ledItemOneDesc: 'Iluminación arquitectónica de alto nivel instalada con limpieza en aleros y picos del techo.',
      ledItemTwoTitle: 'Iluminación con App',
      ledItemTwoDesc: 'Ajusta colores, brillo, horarios y patrones directamente desde tu smartphone.',
      ledPreviewLabel: 'VISTA SIMULADA DEL ALERO LED',
      ledDisclaimer: 'Vista previa ilustrativa. Pide fotos nocturnas de proyectos reales durante tu cotización.',
      ledCta: 'Cotizar Luces LED',
    },
    whyGutters: {
      index: '03 / DIAGNÓSTICO DE DRENAJE',
      title: 'Por qué se desbordan las canaletas.',
      intro: 'Un pequeño problema de drenaje puede convertirse en daño en la fascia, manchas en el exterior y acumulación de agua junto a la base. SkyGuard integra pendiente correcta y guardas confiables.',
      causesHeading: 'Fallos frecuentes que prevenimos',
      causes: [
        { num: '01', title: 'Acumulación de Hojas y Desechos', detail: 'Las hojas y sedimentos represan el agua dentro de la canaleta.' },
        { num: '02', title: 'Pendiente Incorrecta', detail: 'Una inclinación plana deja agua estancada forzando los soportes.' },
        { num: '03', title: 'Obstrucciones y Tapones', detail: 'Los codos bloqueados obligan al agua a rebalsar por el borde frontal.' },
        { num: '04', title: 'Canaletas Muy Pequeñas', detail: 'Techos inclinados y lluvias fuertes superan tramos angostos.' },
        { num: '05', title: 'Instalación Deficiente', detail: 'Uniones expuestas y mala fijación se desprenden y filtran agua.' },
      ],
      cta: 'Agendar cotización de canaletas',
      imageAlt: 'Comparativa de SkyGuard que muestra canaletas obstruidas frente a canaletas protegidas con flujo libre',
      zoomLabel: 'Ver gráfico en tamaño completo', graphicNote: 'Haz clic para ampliar',
    },
    gallery: {
      index: '04 / TRABAJO EN CAMPO',
      title: 'Instalaciones en San Antonio.',
      subtitle: 'Fotografías reales de obra, equipo móvil de fabricación y diagrama técnico de montaje.',
      filters: { all: 'Todo', installs: 'Obras y Detalles', fleet: 'Flota', diagrams: 'Diagramas' },
      expandLabel: 'Ampliar imagen',
      lightbox: { close: 'Cerrar', prev: 'Imagen anterior', next: 'Siguiente imagen', dialogLabel: 'Visor de imágenes' },
    },
    colors: {
      index: '05 / SELECTOR DE ACABADOS',
      title: 'Combina tu fachada en más de 20 colores.',
      subtitle: 'Prueba 12 acabados populares de aluminio frente a tres estilos de pared comunes en Texas antes de pedir tu cotización.',
      previewLabel: 'VISTA DE FASCIA Y CANALETA', wallLabel: 'Pared exterior',
      selectedLabel: 'Color seleccionado', requestWithColor: 'Cotizar en',
      openChart: 'Ver carta completa de colores',
      chartAlt: 'Carta de selección de colores en aluminio pintado con más de 20 acabados',
      disclaimer: 'Los colores en pantalla son aproximaciones digitales. El tono final se confirma con muestras físicas en sitio.',
      features: [
        'Acabado de aluminio resistente a la decoloración',
        'Combina con estuco, ladrillo y piedra caliza',
        'Combinación de colores personalizada disponible',
        'Todos los colores incluyen garantía',
      ],
    },
    financing: {
      index: '06 / FINANCIAMIENTO',
      title: 'Protege hoy, paga en mensualidades.',
      body: 'Si necesitas canaletas seamless o iluminación permanente sin pagar todo de contado, consulta nuestras opciones de financiamiento durante tu cotización.',
      checklist: ['Canaletas Seamless 5" y 6"', 'Guardas de Canaleta', 'Instalación Profesional', 'Varios Colores Disponibles', 'Financiamiento Disponible'],
      serviceLine: 'Servimos San Antonio, TX y áreas aledañas.',
      priceEyebrow: 'DESDE TAN SOLO', priceUnit: '/ mes',
      priceSub: 'Solicitud simple y aprobación rápida. Protege tu hogar sin desequilibrar tu presupuesto.',
      cta: 'Consultar Financiamiento',
      footnote: 'El pago mensual exacto depende del alcance del proyecto y las condiciones de aprobación durante tu estimado.',
    },
    about: {
      index: '07 / ACERCA DE SKYGUARD',
      title: 'Instalación local enfocada en líneas limpias y drenaje duradero.',
      body: 'En SkyGuard Gutters ayudamos a los propietarios de San Antonio a proteger su vivienda con canaletas seamless fabricadas en sitio e instalación confiable. Nuestro enfoque es claro: materiales de calidad, mano de obra cuidadosa y comunicación directa de inicio a fin.',
      pillars: [
        { title: 'Instalación Rápida', detail: 'La fabricación en sitio permite tiempos de entrega ágiles y limpios.' },
        { title: 'Profesionales Certificados', detail: 'Equipo enfocado en pendiente, fijación e ingletes precisos.' },
        { title: 'Cumplimiento a Tiempo', detail: 'Fechas claras y limpieza cuidadosa al finalizar la obra.' },
        { title: 'Totalmente Asegurados', detail: 'Protección exterior con licencia y seguro en San Antonio, TX.' },
      ],
      fleetCaption: 'Unidad móvil de servicio SkyGuard Gutters | 210-641-3242',
    },
    contact: {
      index: '08 / CONTACTO Y COTIZACIÓN',
      title: 'Solicita tu cotización gratis.',
      lead: 'Envía los detalles de tu proyecto por WhatsApp o correo electrónico. Sin compromiso, solo asesoría clara y un presupuesto justo.',
      cards: {
        call: 'Llama o Texto', whatsapp: 'WhatsApp', whatsappSub: 'Iniciar chat directo',
        email: 'Correo', instagram: 'Instagram', area: 'Zona de Servicio',
        areaValue: 'San Antonio, TX y Áreas Aledañas',
      },
      form: {
        heading: 'Solicitud de Presupuesto',
        nameLabel: 'Nombre Completo', namePlaceholder: 'Tu nombre completo',
        phoneLabel: 'Número de Teléfono', phonePlaceholder: '210-555-0199',
        serviceLabel: 'Servicio Necesario', servicePlaceholder: 'Selecciona un servicio',
        colorLabel: 'Color Preferido (Opcional)', colorNone: 'Por definir en sitio',
        addressLabel: 'Dirección o Código Postal', addressPlaceholder: 'Dirección o código postal en San Antonio',
        messageLabel: 'Detalles del Proyecto (Opcional)', messagePlaceholder: 'Casa de uno o dos pisos, medidas aproximadas o dudas sobre LED',
        submitWhatsapp: 'Enviar por WhatsApp', submitEmail: 'Enviar por Correo',
        copyDetails: 'Copiar Datos', copied: 'Datos copiados',
        validationName: 'Ingresa tu nombre.', validationPhone: 'Ingresa un número de teléfono válido.',
        validationService: 'Selecciona un servicio.', validationAddress: 'Ingresa la dirección o código postal.',
        confirmedWhatsapp: 'Se abrió WhatsApp con tu solicitud. Si no se abrió, envíala por correo o copia los datos abajo.',
        confirmedEmail: 'Se abrió tu correo con los detalles de tu solicitud. También puedes copiarlos abajo.',
        emailSubjectPrefix: 'Solicitud de Cotización Gratis',
        msgLabels: {
          header: 'Nueva Solicitud de Cotización: SkyGuard Gutters',
          name: 'Nombre', phone: 'Teléfono', service: 'Servicio', color: 'Color Preferido',
          address: 'Dirección / CP', message: 'Mensaje', notSpecified: 'Decidir en sitio',
        },
      },
    },
    mobileBar: { call: 'Llamar', whatsapp: 'WhatsApp', quote: 'Cotizar', aria: 'Acciones rápidas de contacto' },
    footer: {
      tagline: 'Canaletas seamless fabricadas en sitio, guardas e iluminación LED arquitectónica en San Antonio, TX y áreas aledañas.',
      linksHeading: 'Secciones', contactHeading: 'Contacto Directo',
      rights: 'SkyGuard Gutters. Todos los derechos reservados.',
      credentials: 'San Antonio, TX | Licenciados y Asegurados | 210-641-3242',
      instagramAria: 'SkyGuard Gutters en Instagram', whatsappAria: 'Escribir a SkyGuard Gutters por WhatsApp',
      emailAria: 'Enviar correo a SkyGuard Gutters', phoneAria: 'Llamar a SkyGuard Gutters',
    },
    common: { imageUnavailable: 'Vista previa no disponible' },
  },
};