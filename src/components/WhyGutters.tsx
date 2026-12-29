import { ArrowRight, Maximize2 } from 'lucide-react';
import type { SiteCopy } from '../data/translations';
import { SmartImage } from './SmartImage';

interface WhyGuttersProps {
  copy: SiteCopy['whyGutters'];
  unavailableLabel: string;
  onZoomGraphic: () => void;
}

export function WhyGutters({ copy, unavailableLabel, onZoomGraphic }: WhyGuttersProps) {
  return (
    <section
      id="why-gutters"
      className="border-b border-[var(--border)] bg-[var(--surface-alt)]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Precision gallery mat framing comparison graphic */}
          <div className="reveal lg:col-span-5">
            <button
              type="button"
              onClick={onZoomGraphic}
              aria-label={copy.zoomLabel}
              className="group block w-full overflow-hidden rounded-sm border border-[var(--border)] bg-white p-3 text-left transition-colors hover:border-[var(--border-strong)]"
            >
              <SmartImage
                src="/images/why-gutters-overflow-960.webp"
                srcSet="/images/why-gutters-overflow-640.webp 640w, /images/why-gutters-overflow-960.webp 960w"
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt={copy.imageAlt}
                width={960}
                height={1200}
                unavailableLabel={unavailableLabel}
                className="aspect-[4/5] w-full rounded-sm bg-white"
                imgClassName="object-contain hover-img-zoom"
              />
              <span className="mt-2.5 flex items-center justify-between border-t border-[#11182a]/10 pt-2 font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.08em] text-[#455266]">
                <span>{copy.graphicNote}</span>
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </button>
          </div>

          {/* Right: Numbered diagnostic ledger */}
          <div className="reveal lg:col-span-7">
            <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-[56ch] text-[0.98rem] leading-[1.65] text-[var(--ink-muted)]">
              {copy.intro}
            </p>

            <p className="mt-8 font-mono-meta text-[0.7rem] text-[var(--ink-subtle)]">
              {copy.causesHeading}
            </p>
            <ol className="mt-3 border-t border-[var(--border)] divide-y divide-[var(--border)]">
              {copy.causes.map((item) => (
                <li
                  key={item.num}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono-meta text-[var(--accent-brass)] sm:col-span-1">
                    {item.num}
                  </span>
                  <span className="font-[var(--font-display)] text-[1.05rem] font-bold text-[var(--ink)] sm:col-span-4">
                    {item.title}
                  </span>
                  <span className="text-[0.92rem] leading-[1.55] text-[var(--ink-muted)] sm:col-span-7">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ol>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 border-b border-[var(--ink)] pb-1 text-[0.9rem] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
            >
              <span>{copy.cta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
