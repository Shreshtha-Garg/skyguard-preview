import { Mail, MessageCircle, Phone } from 'lucide-react';
import { NAV_ITEMS, SITE, type Lang } from '../data/site';
import type { SiteCopy } from '../data/translations';
import { BrandMark } from './BrandMark';
import { InstagramIcon } from './InstagramIcon';

interface FooterProps {
  lang: Lang;
  copy: SiteCopy['footer'];
}

export function Footer({ lang, copy }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#0b1120] text-[#cbd5e1] pb-24 md:pb-10">
      <div className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home">
              <BrandMark compact onDark />
            </a>
            <p className="mt-4 max-w-[42ch] text-[0.9rem] leading-[1.6] text-[#9fb0c7]">
              {copy.tagline}
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={SITE.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.instagramAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#f1f5f9] transition-colors hover:border-[#d9b44a] hover:text-[#d9b44a]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={copy.whatsappAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#f1f5f9] transition-colors hover:border-[#4ade80] hover:text-[#4ade80]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={SITE.emailHref}
                aria-label={copy.emailAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#f1f5f9] transition-colors hover:border-[#d9b44a] hover:text-[#d9b44a]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={SITE.phoneHref}
                aria-label={copy.phoneAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-[#f1f5f9] transition-colors hover:border-[#d9b44a] hover:text-[#d9b44a]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono-meta text-[0.7rem] text-[#d9b44a]">
              {copy.linksHeading}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-[0.9rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[#cbd5e1] transition-colors hover:text-white"
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-mono-meta text-[0.7rem] text-[#d9b44a]">
              {copy.contactHeading}
            </h2>
            <ul className="mt-4 space-y-2 text-[0.9rem] text-[#cbd5e1]">
              <li>
                <a href={SITE.phoneHref} className="tabular-nums hover:text-white">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className="break-all hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 font-[var(--font-mono)] text-[0.68rem] uppercase tracking-[0.06em] text-[#8fa2bd] sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.copyrightYear} {copy.rights}</p>
          <p>{copy.credentials}</p>
        </div>
      </div>
    </footer>
  );
}
