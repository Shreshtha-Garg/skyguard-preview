import { ClipboardList, MessageCircle, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import type { SiteCopy } from '../data/translations';

interface MobileActionBarProps {
  copy: SiteCopy['mobileBar'];
}

export function MobileActionBar({ copy }: MobileActionBarProps) {
  return (
    <nav
      aria-label={copy.aria}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-sm md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid h-[58px] grid-cols-3 divide-x divide-[var(--border)]">
        <a
          href={SITE.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[0.74rem] font-semibold text-[var(--ink)]"
        >
          <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          <span>{copy.call}</span>
        </a>
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[0.74rem] font-semibold text-[var(--ink)]"
        >
          <MessageCircle className="whatsapp-icon h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          <span>{copy.whatsapp}</span>
        </a>
        <a
          href="#contact"
          className="flex flex-col items-center justify-center gap-0.5 bg-[var(--brand)] text-[0.74rem] font-semibold text-[var(--brand-ink)]"
        >
          <ClipboardList className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          <span>{copy.quote}</span>
        </a>
      </div>
    </nav>
  );
}
