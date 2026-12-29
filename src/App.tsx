import { useMemo, useState } from 'react';
import { About } from './components/About';
import { ColorOptions } from './components/ColorOptions';
import { Contact } from './components/Contact';
import { Financing } from './components/Financing';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Lightbox, type LightboxSlide } from './components/Lightbox';
import { MobileActionBar } from './components/MobileActionBar';
import { Services } from './components/Services';
import { WhyGutters } from './components/WhyGutters';
import type { GalleryItem } from './data/gallery';
import { NAV_ITEMS } from './data/site';
import { useActiveSection } from './hooks/useActiveSection';
import { useLanguage } from './hooks/useLanguage';
import { useReveal } from './hooks/useReveal';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, copy } = useLanguage();

  const [selectedService, setSelectedService] = useState('');
  const [selectedColorId, setSelectedColorId] = useState('bronze');
  const [quoteColorId, setQuoteColorId] = useState('');

  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const navIds = useMemo(() => NAV_ITEMS.map((i) => i.id), []);
  const activeSection = useActiveSection(navIds);

  useReveal(lang);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectService = (serviceValue: string) => {
    setSelectedService(serviceValue);
    scrollToContact();
  };

  const handleQuoteWithColor = (colorId: string) => {
    setQuoteColorId(colorId);
    if (!selectedService) setSelectedService('Seamless Gutters 5"');
    scrollToContact();
  };

  const handleAskFinancing = () => {
    setSelectedService('Financing Inquiry');
    scrollToContact();
  };

  const openGalleryLightbox = (items: GalleryItem[], index: number) => {
    setLightboxSlides(
      items.map((item) => ({
        src: item.src,
        alt: item.alt[lang],
        title: item.title[lang],
        caption: item.caption[lang],
        matWhite: item.matWhite,
      }))
    );
    setLightboxIndex(index);
  };

  const openOverflowGraphic = () => {
    setLightboxSlides([
      {
        src: '/images/why-gutters-overflow-960.webp',
        alt: copy.whyGutters.imageAlt,
        title: copy.whyGutters.title,
        caption: copy.whyGutters.intro,
        matWhite: true,
      },
    ]);
    setLightboxIndex(0);
  };

  const openColorChart = () => {
    setLightboxSlides([
      {
        src: '/images/color-options-1040.webp',
        alt: copy.colors.chartAlt,
        title: copy.colors.title,
        caption: copy.colors.disclaimer,
        matWhite: true,
      },
    ]);
    setLightboxIndex(0);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[var(--brand)] focus:px-4 focus:py-2 focus:text-[var(--brand-ink)]"
      >
        {copy.skipToContent}
      </a>

      <Header
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        copy={copy.header}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero lang={lang} copy={copy.hero} unavailableLabel={copy.common.imageUnavailable} />

        <Services
          lang={lang}
          copy={copy.services}
          onSelectService={handleSelectService}
        />

        <WhyGutters
          copy={copy.whyGutters}
          unavailableLabel={copy.common.imageUnavailable}
          onZoomGraphic={openOverflowGraphic}
        />

        <Gallery
          lang={lang}
          copy={copy.gallery}
          unavailableLabel={copy.common.imageUnavailable}
          onOpenLightbox={openGalleryLightbox}
        />

        <ColorOptions
          lang={lang}
          copy={copy.colors}
          selectedColorId={selectedColorId}
          onSelectColor={(id) => {
            setSelectedColorId(id);
            setQuoteColorId(id);
          }}
          onQuoteWithColor={handleQuoteWithColor}
          onOpenChart={openColorChart}
        />

        <Financing copy={copy.financing} onAskFinancing={handleAskFinancing} />

        <About copy={copy.about} unavailableLabel={copy.common.imageUnavailable} />

        <Contact
          lang={lang}
          copy={copy.contact}
          selectedService={selectedService}
          onChangeService={setSelectedService}
          selectedColorId={quoteColorId}
          onChangeColor={(id) => {
            setQuoteColorId(id);
            if (id) setSelectedColorId(id);
          }}
        />
      </main>

      <Footer lang={lang} copy={copy.footer} />

      <MobileActionBar copy={copy.mobileBar} />

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        copy={copy.gallery.lightbox}
      />
    </div>
  );
}

export default App;
