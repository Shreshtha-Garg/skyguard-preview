import { useEffect, useState } from 'react';
import { Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { NAV_ITEMS, SITE, type Lang, type Theme } from '../data/site';
import type { SiteCopy } from '../data/translations';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  copy: SiteCopy['header'];
  activeSection: string;
}

export function Header({
  lang,
  setLang,
  theme,
  toggleTheme,
  copy,
  activeSection,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 h-16 w-full border-b transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-sm'
          : 'border-[var(--border)]/70 bg-[var(--bg)]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="shrink-0" onClick={() => setMenuOpen(false)}>
          <BrandMark />
        </a>

        <nav aria-label={copy.navAria} className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative whitespace-nowrap py-1 text-[0.875rem] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--ink)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                {item.label[lang]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[var(--accent-brass-mark)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Segmented EN | ES control */}
          <div
            role="group"
            aria-label={copy.langToggleAria}
            className="inline-flex h-8 shrink-0 items-center overflow-hidden rounded-sm border border-[var(--border-input)] bg-[var(--surface)]"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`h-full px-2 font-[var(--font-mono)] text-[0.7rem] font-medium tracking-[0.06em] transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--brand)] text-[var(--brand-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`h-full px-2 font-[var(--font-mono)] text-[0.7rem] font-medium tracking-[0.06em] transition-colors ${
                lang === 'es'
                  ? 'bg-[var(--brand)] text-[var(--brand-ink)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              ES
            </button>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--border-input)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>

          {/* Desktop Primary CTA */}
          <a
            href="#contact"
            className="hidden h-9 shrink-0 items-center whitespace-nowrap rounded-sm bg-[var(--brand)] px-4 text-[0.875rem] font-semibold text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-hover)] lg:inline-flex"
          >
            {copy.freeQuote}
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--border-input)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-[var(--border)] bg-[var(--surface)] lg:hidden"
        >
          <div className="mx-auto max-w-[1280px] divide-y divide-[var(--border)] px-4 py-2 sm:px-6">
            <nav aria-label={copy.navAria} className="flex flex-col py-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[var(--border)]/60 text-[0.95rem] font-medium text-[var(--ink)] last:border-b-0"
                >
                  <span>{item.label[lang]}</span>
                  <span className="font-[var(--font-mono)] text-[0.7rem] text-[var(--ink-subtle)]">
                    /
                  </span>
                </a>
              ))}
            </nav>
            <div className="grid grid-cols-2 gap-2.5 py-3">
              <a
                href={SITE.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[var(--border-input)] text-[0.875rem] font-semibold text-[var(--ink)]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[var(--brand)] text-[0.875rem] font-semibold text-[var(--brand-ink)]"
              >
                {copy.freeQuote}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
