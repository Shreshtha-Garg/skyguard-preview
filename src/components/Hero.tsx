import { ArrowDownRight, MessageCircle, Phone } from 'lucide-react';
import { SITE, STATS, type Lang } from '../data/site';
import type { SiteCopy } from '../data/translations';
import { SmartImage } from './SmartImage';

interface HeroProps {
  lang: Lang;
  copy: SiteCopy['hero'];
  unavailableLabel: string;
}

export function Hero({ lang, copy, unavailableLabel }: HeroProps) {
  return (
    <section id="home" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1280px] px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <p className="font-mono-meta mb-4 text-[var(--accent-brass)]">
              {copy.location}
            </p>
            <h1 className="font-[var(--font-display)] text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--ink)]">
              {copy.h1}
            </h1>
            <p className="mt-5 max-w-[54ch] text-[1.05rem] leading-[1.65] text-[var(--ink-muted)] sm:text-[1.1rem]">
              {copy.lead}
            </p>

            {/* Capability hairline list */}
            <ul
              aria-label={copy.specAria}
              className="mt-7 grid max-w-[560px] grid-cols-1 gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 sm:grid-cols-2"
            >
              {copy.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-center gap-2.5 text-[0.9rem] font-medium text-[var(--ink)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-3 shrink-0 bg-[var(--accent-brass-mark)]"
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            {/* Action row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[var(--brand)] px-6 text-[0.95rem] font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-hover)]"
              >
                <span>{copy.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[var(--border-input)] bg-[var(--surface)] px-5 text-[0.95rem] font-semibold tabular-nums text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.secondaryCta}</span>
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[0.9rem] font-medium whatsapp-link underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.whatsappLink}</span>
              </a>
            </div>
          </div>

          {/* Right crisp photograph column (no floating glassmorphism cards) */}
          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] p-2">
              <SmartImage
                src="/images/gallery-residential-project-768.webp"
                srcSet="/images/gallery-residential-project-560.webp 560w, /images/gallery-residential-project-768.webp 768w"
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt={copy.photoAlt}
                width={768}
                height={1024}
                loading="eager"
                fetchPriority="high"
                unavailableLabel={unavailableLabel}
                className="aspect-[4/5] max-h-[540px] w-full rounded-sm"
                imgClassName="object-cover object-center"
              />
              <figcaption className="flex items-center justify-between gap-2 px-1 pt-2.5 pb-0.5 font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">
                <span className="truncate">{copy.photoCaption}</span>
                <span className="shrink-0 whitespace-nowrap">{lang === "en" ? "PROJECT 01" : "PROYECTO 01"}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {/* Horizontal Specification Ledger */}
      <div className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-y divide-[var(--border)] sm:divide-y-0 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.code} className="px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
              <div className="font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-none tabular-nums tracking-[-0.03em] text-[var(--ink)]">
                {stat.value}
              </div>
              <div className="mt-2 font-mono-meta text-[0.7rem] text-[var(--ink-subtle)]">
                {stat.code} / {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
