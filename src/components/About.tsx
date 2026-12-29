import { Award, CalendarCheck, Clock, ShieldCheck } from 'lucide-react';
import type { SiteCopy } from '../data/translations';
import { SmartImage } from './SmartImage';

interface AboutProps {
  copy: SiteCopy['about'];
  unavailableLabel: string;
}

const PILLAR_ICONS = [Clock, Award, CalendarCheck, ShieldCheck];

export function About({ copy, unavailableLabel }: AboutProps) {
  return (
    <section id="about" className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="reveal lg:col-span-7">
            <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="mt-5 max-w-[60ch] text-[1.02rem] leading-[1.7] text-[var(--ink-muted)]">
              {copy.body}
            </p>

            <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[var(--border)] pt-7 sm:grid-cols-2">
              {copy.pillars.map((pillar, i) => {
                const Icon = PILLAR_ICONS[i] ?? ShieldCheck;
                return (
                  <div key={pillar.title} className="flex items-start gap-3">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-brass)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-[var(--font-display)] text-[1rem] font-bold text-[var(--ink)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[0.88rem] leading-[1.55] text-[var(--ink-muted)]">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <figure className="reveal lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] p-2">
              <SmartImage
                src="/images/gallery-fleet-888.webp"
                srcSet="/images/gallery-fleet-640.webp 640w, /images/gallery-fleet-888.webp 888w"
                sizes="(max-width: 1023px) 100vw, 40vw"
                alt={copy.fleetCaption}
                width={888}
                height={666}
                unavailableLabel={unavailableLabel}
                className="aspect-[4/3] w-full rounded-sm"
                imgClassName="object-cover object-center"
              />
              <figcaption className="px-1 pt-2.5 pb-0.5 font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">
                {copy.fleetCaption}
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
