import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/gallery';
import type { Lang } from '../data/site';
import type { SiteCopy } from '../data/translations';
import { SmartImage } from './SmartImage';

interface GalleryProps {
  lang: Lang;
  copy: SiteCopy['gallery'];
  unavailableLabel: string;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

const FILTER_ORDER: GalleryCategory[] = ['all', 'installs', 'fleet', 'diagrams'];

export function Gallery({ lang, copy, unavailableLabel, onOpenLightbox }: GalleryProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');

  const counts = useMemo(
    () => ({
      all: GALLERY_ITEMS.length,
      installs: GALLERY_ITEMS.filter((i) => i.category === 'installs').length,
      fleet: GALLERY_ITEMS.filter((i) => i.category === 'fleet').length,
      diagrams: GALLERY_ITEMS.filter((i) => i.category === 'diagrams').length,
    }),
    []
  );

  const visibleItems = useMemo(
    () =>
      filter === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const byId = useMemo(
    () => new Map(GALLERY_ITEMS.map((item) => [item.id, item])),
    []
  );

  const openItem = (item: GalleryItem) => {
    const idx = visibleItems.findIndex((i) => i.id === item.id);
    onOpenLightbox(visibleItems, Math.max(0, idx));
  };

  const renderCard = (item: GalleryItem, aspectOverride?: string, fillHeight = false) => (
    <button
      key={item.id}
      type="button"
      onClick={() => openItem(item)}
      aria-label={`${copy.expandLabel}: ${item.title[lang]}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--border-strong)]"
    >
      <div className={item.matWhite ? 'flex flex-1 items-center justify-center bg-white p-3 sm:p-4' : fillHeight ? 'relative flex-1 min-h-0' : 'flex-1'}>
        <SmartImage
          src={item.src}
          srcSet={item.srcSet}
          sizes={item.sizes}
          alt={item.alt[lang]}
          width={item.width}
          height={item.height}
          unavailableLabel={unavailableLabel}
          className={`w-full ${fillHeight ? 'h-full min-h-[300px] max-h-[440px] lg:max-h-none aspect-[4/5] lg:aspect-auto' : (aspectOverride ?? item.aspectClass)} ${item.matWhite ? 'bg-white' : ''}`}
          imgClassName={`${item.matWhite ? 'object-contain' : 'object-cover object-center'} hover-img-zoom`}
        />
      </div>
      <div className="flex items-start justify-between gap-3 border-t border-[var(--border)] px-3.5 py-3">
        <div className="min-w-0">
          <p className="font-[var(--font-mono)] text-[0.66rem] uppercase tracking-[0.09em] text-[var(--ink-subtle)]">
            {item.tag[lang]}
          </p>
          <p className="mt-0.5 font-[var(--font-display)] text-[0.95rem] font-semibold leading-snug text-[var(--ink)]">
            {item.title[lang]}
          </p>
        </div>
        <Maximize2
          className="mt-1 h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition-colors group-hover:text-[var(--ink)]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    </button>
  );

  // Curated asymmetric layout for "All" view matching real natural photo aspect ratios
  const residential = byId.get('residential-dusk')!;
  const fleet = byId.get('fleet-truck')!;
  const brick = byId.get('brick-black-run')!;
  const crew = byId.get('crew-install')!;
  const closeup = byId.get('downspout-closeup')!;
  const bronze = byId.get('bronze-corner')!;
  const diagram = byId.get('assembly-diagram')!;

  return (
    <section id="gallery" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="reveal flex flex-col gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="mt-2 max-w-[56ch] text-[0.96rem] text-[var(--ink-muted)]">
              {copy.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label={copy.title}
            className="flex flex-wrap gap-2"
          >
            {FILTER_ORDER.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(cat)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-sm border px-3.5 text-[0.85rem] font-medium transition-colors ${
                    active
                      ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--brand-ink)]'
                      : 'border-[var(--border-input)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]'
                  }`}
                >
                  <span>{copy.filters[cat]}</span>
                  <span className="font-[var(--font-mono)] text-[0.7rem] opacity-80 tabular-nums">
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filter === 'all' ? (
          <div className="mt-8 space-y-4">
            {/* Row 1: Two landscape items + tall portrait feature */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-8">
                {renderCard(fleet, 'aspect-[4/3]')}
                {renderCard(diagram, 'aspect-[4/3]')}
                {renderCard(brick, 'aspect-[3/4]')}
                {renderCard(crew, 'aspect-[3/4]')}
              </div>
              <div className="flex flex-col gap-4 lg:col-span-4 lg:h-full">
                {renderCard(bronze, undefined, true)}
              </div>
            </div>
            {/* Row 2: Two remaining portrait highlights */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-2">
              {renderCard(residential, 'aspect-[3/4] lg:aspect-[4/3]')}
              {renderCard(closeup, 'aspect-[4/5] lg:aspect-[4/3]')}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => renderCard(item))}
          </div>
        )}
      </div>
    </section>
  );
}
