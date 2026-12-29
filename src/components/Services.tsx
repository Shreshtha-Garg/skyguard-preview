import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Droplets,
  Lightbulb,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';
import { CORE_SERVICES, LED_PRESETS, type CoreService } from '../data/services';
import type { Lang } from '../data/site';
import type { SiteCopy } from '../data/translations';

interface ServicesProps {
  lang: Lang;
  copy: SiteCopy['services'];
  onSelectService: (serviceValue: string) => void;
}

function ServiceIcon({ name }: { name: CoreService['icon'] }) {
  const cls = 'h-5 w-5 shrink-0 text-[var(--accent-brass)]';
  switch (name) {
    case 'droplets':
      return <Droplets className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'truck':
      return <Truck className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} strokeWidth={1.5} aria-hidden="true" />;
  }
}

// Crisp architectural soffit LED node positions along a Texas gable & eave silhouette
const LED_NODES: { x: number; y: number }[] = [
  { x: 42, y: 158 }, { x: 70, y: 158 }, { x: 98, y: 158 }, { x: 126, y: 158 },
  { x: 154, y: 158 }, { x: 182, y: 158 },
  // Center gable slope up & down
  { x: 205, y: 140 }, { x: 229, y: 121 }, { x: 253, y: 102 }, { x: 277, y: 83 },
  { x: 300, y: 66 },
  { x: 323, y: 83 }, { x: 347, y: 102 }, { x: 371, y: 121 }, { x: 395, y: 140 },
  // Right eave
  { x: 418, y: 158 }, { x: 446, y: 158 }, { x: 474, y: 158 }, { x: 502, y: 158 },
  { x: 530, y: 158 }, { x: 558, y: 158 },
];

export function Services({ lang, copy, onSelectService }: ServicesProps) {
  const [presetId, setPresetId] = useState(LED_PRESETS[0].id);
  const activePreset = LED_PRESETS.find((p) => p.id === presetId) ?? LED_PRESETS[0];

  return (
    <section id="services" className="bg-[var(--bg)]">
      {/* Part A: 6 Core Gutter & Protection Services (Asymmetric Sticky Editorial Split) */}
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="reveal lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-[38ch] text-[0.98rem] leading-[1.65] text-[var(--ink-muted)]">
              {copy.intro}
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 border-b border-[var(--ink)] pb-1 text-[0.9rem] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
            >
              <span>{copy.cta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
              {CORE_SERVICES.map((svc, idx) => (
                <article
                  key={svc.id}
                  style={{ '--reveal-delay': `${Math.min(idx * 40, 120)}ms` } as React.CSSProperties}
                  className="reveal group grid grid-cols-1 gap-3 py-6 transition-colors sm:grid-cols-12 sm:items-start sm:gap-4 sm:py-7"
                >
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <span className="font-mono-meta text-[var(--ink-subtle)]">{svc.index}</span>
                    <ServiceIcon name={svc.icon} />
                  </div>
                  <div className="sm:col-span-7">
                    <h3 className="font-[var(--font-display)] text-[1.2rem] font-bold text-[var(--ink)]">
                      {svc.title[lang]}
                    </h3>
                    <p className="mt-1.5 max-w-[54ch] text-[0.95rem] leading-[1.6] text-[var(--ink-muted)]">
                      {svc.description[lang]}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:col-span-3 sm:flex-col sm:items-end">
                    <span className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">
                      {svc.spec[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(svc.serviceOption)}
                      className="inline-flex items-center gap-1 text-[0.82rem] font-medium text-[var(--accent-blue)] underline-offset-4 hover:underline"
                    >
                      <span>{lang === 'en' ? 'Quote' : 'Cotizar'}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Permanent Architectural LED Lighting Band (always dark midnight #0B1120) */}
      <div className="border-y border-white/10 bg-[#0b1120] text-[#f1f5f9]">
        <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Copy + 2 LED services */}
            <div className="reveal lg:col-span-5">
              <p className="font-mono-meta text-[#d9b44a]">{copy.ledIndex}</p>
              <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.45rem)] font-bold leading-[1.12] text-white">
                {copy.ledTitle}
              </h2>
              <p className="mt-4 max-w-[46ch] text-[0.98rem] leading-[1.65] text-[#a3b3c9]">
                {copy.ledLead}
              </p>

              <div className="mt-7 divide-y divide-white/10 border-y border-white/10">
                <div className="flex gap-3.5 py-4">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#f4c97a]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className="font-[var(--font-display)] text-[1.05rem] font-bold text-white">
                      {copy.ledItemOneTitle}
                    </h3>
                    <p className="mt-1 text-[0.9rem] leading-[1.55] text-[#a3b3c9]">
                      {copy.ledItemOneDesc}
                    </p>
                  </div>
                </div>
                <div className="flex gap-3.5 py-4">
                  <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#7dd3fc]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className="font-[var(--font-display)] text-[1.05rem] font-bold text-white">
                      {copy.ledItemTwoTitle}
                    </h3>
                    <p className="mt-1 text-[0.9rem] leading-[1.55] text-[#a3b3c9]">
                      {copy.ledItemTwoDesc}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectService('Permanent LED Lighting')}
                className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#d9b44a] px-5 text-[0.92rem] font-semibold text-[#0b1120] transition-colors hover:bg-[#e4c362]"
              >
                <span>{copy.ledCta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Kelvin / Preset Roofline Elevation SVG */}
            <div className="reveal lg:col-span-7">
              <div className="rounded-sm border border-white/15 bg-[#0f1627] p-4 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="font-mono-meta text-[0.68rem] text-[#9fb0c7]">
                    {copy.ledPreviewLabel}
                  </span>
                  <span className="font-mono-meta text-[0.7rem] text-[#d9b44a]">
                    {activePreset.code} | {activePreset.label[lang]}
                  </span>
                </div>

                {/* SVG Texas Gable Night Elevation */}
                <div className="mt-4 overflow-hidden rounded-sm border border-white/10 bg-[#070c17]">
                  <svg
                    viewBox="0 0 600 280"
                    className="h-auto w-full"
                    role="img"
                    aria-label={`${copy.ledPreviewLabel}: ${activePreset.label[lang]}`}
                  >
                    <defs>
                      <radialGradient id="led-wash" cx="50%" cy="48%" r="48%">
                        <stop offset="0%" stopColor={activePreset.glowHex} stopOpacity="0.24" />
                        <stop offset="100%" stopColor={activePreset.glowHex} stopOpacity="0" />
                      </radialGradient>
                      <filter id="led-pinpoint" x="-80%" y="-80%" width="260%" height="260%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Night sky + subtle glow wash along eaves */}
                    <rect width="600" height="280" fill="#070c17" />
                    <rect x="0" y="60" width="600" height="160" fill="url(#led-wash)" />

                    {/* Horizon ground line */}
                    <rect x="0" y="246" width="600" height="34" fill="#0c1322" />
                    <line x1="0" y1="246" x2="600" y2="246" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

                    {/* Main roof silhouette */}
                    <polygon points="32,156 184,156 300,62 416,156 568,156 568,144 430,100 300,48 170,100 32,144" fill="#131c2e" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />

                    {/* Exterior walls */}
                    <rect x="44" y="160" width="512" height="86" fill="#101828" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <polygon points="184,160 300,68 416,160" fill="#121b2d" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                    {/* Subtle architectural windows & garage */}
                    <rect x="78" y="182" width="64" height="40" fill="#0b1120" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                    <line x1="110" y1="182" x2="110" y2="222" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <rect x="262" y="188" width="76" height="58" fill="#0b1120" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
                    <rect x="424" y="186" width="98" height="60" fill="#0b1120" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                    <line x1="424" y1="206" x2="522" y2="206" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                    <line x1="424" y1="226" x2="522" y2="226" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                    {/* Recessed gutter & soffit LED track line */}
                    <path
                      d="M36 156 H184 L300 64 L416 156 H564"
                      fill="none"
                      stroke="rgba(255,255,255,0.32)"
                      strokeWidth="2.5"
                    />

                    {/* Pinpoint LED cones & emitters */}
                    {LED_NODES.map((node, i) => {
                      const c = activePreset.colors[i % activePreset.colors.length];
                      return (
                        <g key={`${node.x}-${node.y}`}>
                          <polygon
                            points={`${node.x - 1},${node.y + 1} ${node.x + 1},${node.y + 1} ${node.x + 10},${node.y + 34} ${node.x - 10},${node.y + 34}`}
                            fill={c}
                            opacity="0.16"
                          />
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="3"
                            fill={c}
                            filter="url(#led-pinpoint)"
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Preset Controls */}
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={copy.ledPreviewLabel}>
                  {LED_PRESETS.map((preset) => {
                    const active = preset.id === activePreset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPresetId(preset.id)}
                        className={`flex min-h-[44px] flex-col items-start justify-center rounded-sm border px-3 py-2 text-left transition-colors ${
                          active
                            ? 'border-[#d9b44a] bg-white/[0.07] text-white'
                            : 'border-white/15 bg-transparent text-[#a3b3c9] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="inline-flex gap-0.5" aria-hidden="true">
                            {preset.colors.slice(0, 3).map((hex) => (
                              <span
                                key={hex}
                                className="h-2 w-2 rounded-[1px]"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </span>
                          <span className="font-[var(--font-mono)] text-[0.65rem] tracking-[0.06em] opacity-80">
                            {preset.code}
                          </span>
                        </span>
                        <span className="mt-0.5 text-[0.82rem] font-medium">
                          {preset.label[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-[0.85rem] text-[#c7d3e4]">
                  {activePreset.description[lang]}
                </p>
                <p className="mt-2 font-[var(--font-mono)] text-[0.68rem] text-[#8fa2bd]">
                  {copy.ledDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
