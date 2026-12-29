import { ArrowRight, Check } from 'lucide-react';
import type { SiteCopy } from '../data/translations';

interface FinancingProps {
  copy: SiteCopy['financing'];
  onAskFinancing: () => void;
}

export function Financing({ copy, onAskFinancing }: FinancingProps) {
  return (
    <section id="financing" className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="reveal lg:col-span-7">
            <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-[1.65] text-[var(--ink-muted)]">
              {copy.body}
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
              {copy.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[0.92rem] font-medium text-[var(--ink)]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[var(--accent-brass)]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono-meta text-[0.7rem] text-[var(--ink-subtle)]">
              {copy.serviceLine}
            </p>
          </div>

          <div className="reveal lg:col-span-5">
            <div className="rounded-sm border border-[var(--border)] border-t-[3px] border-t-[var(--accent-brass-mark)] bg-[var(--surface)] p-6 sm:p-8">
              <p className="font-mono-meta text-[0.7rem] text-[var(--ink-subtle)]">
                {copy.priceEyebrow}
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-[var(--font-display)] text-[clamp(3rem,6vw,4rem)] font-bold leading-none tabular-nums tracking-[-0.04em] text-[var(--ink)]">
                  $40
                </span>
                <span className="text-[1rem] font-medium text-[var(--ink-muted)]">
                  {copy.priceUnit}
                </span>
              </div>
              <p className="mt-4 text-[0.94rem] leading-[1.6] text-[var(--ink-muted)]">
                {copy.priceSub}
              </p>
              <button
                type="button"
                onClick={onAskFinancing}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--brand)] px-5 text-[0.94rem] font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-hover)]"
              >
                <span>{copy.cta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <p className="mt-4 border-t border-[var(--border)] pt-3 text-[0.78rem] leading-[1.5] text-[var(--ink-subtle)]">
                {copy.footnote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
