import { useState } from 'react';
import { ArrowRight, Check, Maximize2 } from 'lucide-react';
import { GUTTER_COLORS, WALL_BACKDROPS, type GutterColor, type WallBackdrop } from '../data/colors';
import type { Lang } from '../data/site';
import type { SiteCopy } from '../data/translations';

interface ColorOptionsProps {
  lang: Lang;
  copy: SiteCopy['colors'];
  selectedColorId: string;
  onSelectColor: (colorId: string) => void;
  onQuoteWithColor: (colorId: string) => void;
  onOpenChart: () => void;
}

function getShadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const r = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export function ColorOptions({
  lang,
  copy,
  selectedColorId,
  onSelectColor,
  onQuoteWithColor,
  onOpenChart,
}: ColorOptionsProps) {
  const [wallId, setWallId] = useState<WallBackdrop['id']>('limestone');
  const activeColor: GutterColor =
    GUTTER_COLORS.find((c) => c.id === selectedColorId) ?? GUTTER_COLORS[0];
  const activeWall: WallBackdrop =
    WALL_BACKDROPS.find((w) => w.id === wallId) ?? WALL_BACKDROPS[1];

  const gutterLight = getShadeHex(activeColor.hex, 1.12);
  const gutterShadow = getShadeHex(activeColor.hex, 0.72);
  const gutterEdge = getShadeHex(activeColor.hex, 0.56);

  return (
    <section id="colors" className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="reveal max-w-[68ch]">
          <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
          <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
            {copy.title}
          </h2>
          <p className="mt-3 text-[0.98rem] leading-[1.65] text-[var(--ink-muted)]">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* LEFT: Live Texas Home Fascia, Gutter & Downspout Elevation SVG */}
          <div className="reveal lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
                <span className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">
                  {copy.previewLabel}
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label={copy.wallLabel}>
                  {WALL_BACKDROPS.map((wall) => {
                    const active = wall.id === wallId;
                    return (
                      <button
                        key={wall.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setWallId(wall.id)}
                        className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-sm border px-2.5 text-[0.75rem] font-medium transition-colors ${
                          active
                            ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                            : 'border-[var(--border-input)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rounded-[1px] border border-black/20"
                          style={{ backgroundColor: wall.wallHex }}
                        />
                        <span>{wall.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Architectural SVG Roofline, Fascia, K-Style Gutter, Curved Elbow & Downspout */}
              <svg
                viewBox="0 0 640 380"
                className="h-auto w-full"
                role="img"
                aria-label={`${activeColor.label[lang]} gutter preview on ${activeWall.label[lang]} exterior`}
              >
                <defs>
                  {/* Stucco subtle grain */}
                  <pattern id="tex-stucco" width="24" height="24" patternUnits="userSpaceOnUse">
                    <rect width="24" height="24" fill={activeWall.wallHex} />
                    <circle cx="5" cy="7" r="0.8" fill="rgba(0,0,0,0.05)" />
                    <circle cx="16" cy="14" r="0.9" fill="rgba(0,0,0,0.04)" />
                    <circle cx="11" cy="21" r="0.7" fill="rgba(255,255,255,0.22)" />
                  </pattern>
                  {/* Texas limestone coursing */}
                  <pattern id="tex-limestone" width="96" height="44" patternUnits="userSpaceOnUse">
                    <rect width="96" height="44" fill={activeWall.wallHex} />
                    <line x1="0" y1="22" x2="96" y2="22" stroke="rgba(40,34,26,0.16)" strokeWidth="1" />
                    <line x1="0" y1="44" x2="96" y2="44" stroke="rgba(40,34,26,0.16)" strokeWidth="1" />
                    <line x1="48" y1="0" x2="48" y2="22" stroke="rgba(40,34,26,0.14)" strokeWidth="1" />
                    <line x1="22" y1="22" x2="22" y2="44" stroke="rgba(40,34,26,0.14)" strokeWidth="1" />
                    <line x1="74" y1="22" x2="74" y2="44" stroke="rgba(40,34,26,0.14)" strokeWidth="1" />
                  </pattern>
                  {/* Warm brick coursing */}
                  <pattern id="tex-brick" width="60" height="28" patternUnits="userSpaceOnUse">
                    <rect width="60" height="28" fill={activeWall.wallHex} />
                    <line x1="0" y1="14" x2="60" y2="14" stroke="rgba(240,232,220,0.28)" strokeWidth="1.2" />
                    <line x1="0" y1="28" x2="60" y2="28" stroke="rgba(240,232,220,0.28)" strokeWidth="1.2" />
                    <line x1="30" y1="0" x2="30" y2="14" stroke="rgba(240,232,220,0.26)" strokeWidth="1.2" />
                    <line x1="0" y1="14" x2="0" y2="28" stroke="rgba(240,232,220,0.26)" strokeWidth="1.2" />
                    <line x1="60" y1="14" x2="60" y2="28" stroke="rgba(240,232,220,0.26)" strokeWidth="1.2" />
                  </pattern>
                  {/* Shingle lines */}
                  <pattern id="tex-roof" width="36" height="16" patternUnits="userSpaceOnUse">
                    <rect width="36" height="16" fill={activeWall.roofHex} />
                    <line x1="0" y1="16" x2="36" y2="16" stroke="rgba(0,0,0,0.28)" strokeWidth="1" />
                    <line x1="18" y1="0" x2="18" y2="16" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  </pattern>
                </defs>

                {/* Crisp daylight sky */}
                <rect width="640" height="110" fill="#CFDCE8" />

                {/* Pitched shingled roof */}
                <polygon points="0,0 640,0 640,118 0,118" fill="url(#tex-roof)" />
                {/* Drip edge shadow line */}
                <rect x="0" y="114" width="640" height="6" fill="rgba(0,0,0,0.34)" />

                {/* Soffit overhang underside */}
                <rect x="0" y="120" width="640" height="24" fill={activeWall.trimHex} />
                <line x1="0" y1="144" x2="640" y2="144" stroke="rgba(0,0,0,0.18)" strokeWidth="1" />

                {/* Fascia shadow band */}
                <rect x="0" y="144" width="640" height="26" fill={activeWall.trimHex} />

                {/* Exterior Texas wall surface */}
                <rect
                  x="0"
                  y="170"
                  width="640"
                  height="182"
                  fill={`url(#tex-${activeWall.texture})`}
                />
                {/* Shadow cast beneath eaves */}
                <rect x="0" y="170" width="640" height="14" fill="rgba(0,0,0,0.18)" />

                {/* Architectural window */}
                <g>
                  <rect x="92" y="216" width="160" height="106" fill="#233142" stroke={activeWall.trimHex} strokeWidth="9" />
                  <line x1="172" y1="216" x2="172" y2="322" stroke={activeWall.trimHex} strokeWidth="5" />
                  <line x1="92" y1="269" x2="252" y2="269" stroke={activeWall.trimHex} strokeWidth="5" />
                  <polygon points="100,224 140,224 110,264 100,264" fill="rgba(255,255,255,0.12)" />
                </g>

                {/* Concrete grade / foundation edge */}
                <rect x="0" y="352" width="640" height="28" fill="#8C8980" />
                <line x1="0" y1="352" x2="640" y2="352" stroke="rgba(0,0,0,0.22)" strokeWidth="1" />

                {/* === SEAMLESS K-STYLE GUTTER RUN === */}
                {/* Top highlight lip */}
                <rect x="0" y="118" width="640" height="5" fill={gutterLight} stroke={gutterEdge} strokeWidth="0.6" />
                {/* Upper curve body */}
                <rect x="0" y="123" width="640" height="10" fill={activeColor.hex} />
                {/* Lower recessed ogee shadow */}
                <rect x="0" y="133" width="640" height="10" fill={gutterShadow} />
                {/* Bottom drip edge */}
                <rect x="0" y="143" width="640" height="3" fill={gutterEdge} />
                {/* Hidden hanger tick marks */}
                {[60, 180, 300, 420, 540].map((hx) => (
                  <rect key={hx} x={hx} y="118" width="4" height="5" fill={gutterEdge} opacity="0.45" />
                ))}

                {/* === DOWNSPOUT + ELBOWS === */}
                {/* Wall drop shadow behind downspout */}
                <rect x="498" y="146" width="26" height="206" fill="rgba(0,0,0,0.2)" />
                {/* Upper transition outlet & elbow */}
                <rect x="488" y="144" width="32" height="12" rx="1" fill={gutterShadow} stroke={gutterEdge} strokeWidth="0.8" />
                <path d="M490 156 H518 V176 L516 184 H492 L490 176 Z" fill={activeColor.hex} stroke={gutterEdge} strokeWidth="0.8" />
                {/* Main vertical downspout column with subtle fluting */}
                <rect x="492" y="182" width="24" height="156" fill={activeColor.hex} stroke={gutterEdge} strokeWidth="0.8" />
                <line x1="499" y1="182" x2="499" y2="338" stroke={gutterLight} strokeWidth="1.2" opacity="0.6" />
                <line x1="509" y1="182" x2="509" y2="338" stroke={gutterShadow} strokeWidth="1.2" opacity="0.8" />
                {/* Straps */}
                <rect x="488" y="218" width="32" height="7" rx="1" fill={gutterShadow} stroke={gutterEdge} strokeWidth="0.8" />
                <rect x="488" y="294" width="32" height="7" rx="1" fill={gutterShadow} stroke={gutterEdge} strokeWidth="0.8" />
                {/* Bottom kick-out elbow discharging away from slab */}
                <path d="M492 336 H516 V345 L466 362 L462 350 L492 338 Z" fill={gutterShadow} stroke={gutterEdge} strokeWidth="0.8" />

                {/* Clean architectural spec callout badge */}
                <g>
                  <rect x="24" y="178" width={Math.max(210, 142 + activeColor.label[lang].length * 8)} height="22" rx="2" fill="rgba(11,17,32,0.86)" />
                  <text
                    x="34"
                    y="193"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="10.5"
                    letterSpacing="0.07em"
                    fill="#f1f5f9"
                  >
                    {`5" / 6" K-STYLE | ${activeColor.label[lang].toUpperCase()}`}
                  </text>
                </g>
              </svg>

              {/* Selected color summary bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] px-4 py-4">
                <div className="flex items-center gap-3">
                  <span
                    className="metal-swatch h-10 w-10 shrink-0 rounded-sm border border-[var(--border-strong)]"
                    style={{ backgroundColor: activeColor.hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono-meta text-[0.66rem] text-[var(--ink-subtle)]">
                      {copy.selectedLabel} | {activeColor.hex}
                    </p>
                    <p className="font-[var(--font-display)] text-[1.05rem] font-bold text-[var(--ink)]">
                      {activeColor.label[lang]}{' '}
                      <span className="font-normal text-[0.88rem] text-[var(--ink-muted)]">
                        / {activeColor.tone[lang]}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onQuoteWithColor(activeColor.id)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[var(--brand)] px-4 text-[0.88rem] font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-hover)]"
                >
                  <span>
                    {copy.requestWithColor} {activeColor.label[lang]}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: 12 Rectangular Aluminum Material Swatch Chips + Features + Reference Chart Trigger */}
          <div className="reveal lg:col-span-6">
            <div
              role="radiogroup"
              aria-label={copy.title}
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3"
            >
              {GUTTER_COLORS.map((swatch) => {
                const selected = swatch.id === activeColor.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectColor(swatch.id)}
                    className={`group flex flex-col overflow-hidden rounded-sm border text-left transition-colors ${
                      selected
                        ? 'border-[var(--ink)] bg-[var(--surface)] ring-1 ring-[var(--ink)]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className="metal-swatch relative block h-11 w-full border-b border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {selected && (
                        <span
                          className={`absolute right-2 top-2 inline-flex h-5 w-5 items-center justify-center rounded-sm ${
                            swatch.lightChip
                              ? 'bg-[#11182a] text-white'
                              : 'bg-white text-[#11182a]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                        </span>
                      )}
                    </span>
                    <span className="flex items-baseline justify-between gap-1 px-2.5 py-2">
                      <span className="text-[0.86rem] font-semibold text-[var(--ink)]">
                        {swatch.label[lang]}
                      </span>
                      <span className="font-[var(--font-mono)] text-[0.62rem] text-[var(--ink-subtle)]">
                        {swatch.hex}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
              {copy.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 text-[0.9rem] text-[var(--ink-muted)]"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-brass)]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <p className="max-w-[44ch] text-[0.8rem] leading-[1.5] text-[var(--ink-subtle)]">
                {copy.disclaimer}
              </p>
              <button
                type="button"
                onClick={onOpenChart}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-sm border border-[var(--border-input)] bg-[var(--surface)] px-3.5 text-[0.84rem] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span>{copy.openChart}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
