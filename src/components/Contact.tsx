import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { GUTTER_COLORS } from '../data/colors';
import { SERVICE_FORM_OPTIONS } from '../data/services';
import { SITE, type Lang } from '../data/site';
import type { SiteCopy } from '../data/translations';
import { InstagramIcon } from './InstagramIcon';

interface ContactProps {
  lang: Lang;
  copy: SiteCopy['contact'];
  selectedService: string;
  onChangeService: (value: string) => void;
  selectedColorId: string;
  onChangeColor: (value: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  service?: string;
  address?: string;
}

export function Contact({
  lang,
  copy,
  selectedService,
  onChangeService,
  selectedColorId,
  onChangeColor,
}: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'none' | 'whatsapp' | 'email'>('none');
  const [copied, setCopied] = useState(false);

  const f = copy.form;

  const getColorName = () => {
    if (!selectedColorId) return f.msgLabels.notSpecified;
    const match = GUTTER_COLORS.find((c) => c.id === selectedColorId);
    return match ? match.label[lang] : f.msgLabels.notSpecified;
  };

  const buildSummary = () => {
    const l = f.msgLabels;
    const lines = [
      l.header,
      '',
      `${l.name}: ${name.trim()}`,
      `${l.phone}: ${phone.trim()}`,
      `${l.service}: ${selectedService}`,
      `${l.color}: ${getColorName()}`,
      `${l.address}: ${address.trim()}`,
    ];
    if (message.trim()) {
      lines.push(`${l.message}: ${message.trim()}`);
    }
    return lines.join('\n');
  };

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = f.validationName;
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) next.phone = f.validationPhone;
    if (!selectedService) next.service = f.validationService;
    if (!address.trim()) next.address = f.validationAddress;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleWhatsappSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = encodeURIComponent(buildSummary());
    window.open(`${SITE.whatsappHref}?text=${text}`, '_blank', 'noopener,noreferrer');
    setStatus('whatsapp');
    setCopied(false);
  };

  const handleEmailClick = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(`${f.emailSubjectPrefix}: ${selectedService}`);
    const body = encodeURIComponent(buildSummary());
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setStatus('email');
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const inputBase =
    'min-h-[44px] w-full rounded-sm border border-[var(--border-input)] bg-[var(--bg)] px-3.5 text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors focus:border-[var(--ink)] focus:outline-none';

  return (
    <section id="contact" className="bg-[var(--bg)]">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="reveal lg:col-span-5">
            <p className="font-mono-meta text-[var(--accent-brass)]">{copy.index}</p>
            <h2 className="mt-3 font-[var(--font-display)] text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-[var(--ink)]">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-[44ch] text-[0.98rem] leading-[1.65] text-[var(--ink-muted)]">
              {copy.lead}
            </p>

            <div className="mt-8 border-t border-[var(--border)] divide-y divide-[var(--border)]">
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-4 py-4 transition-colors hover:bg-[var(--surface)]/70"
              >
                <Phone className="h-5 w-5 shrink-0 text-[var(--accent-brass)]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">{copy.cards.call}</p>
                  <p className="mt-0.5 text-[1.05rem] font-semibold tabular-nums text-[var(--ink)]">
                    {SITE.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 py-4 transition-colors hover:bg-[var(--surface)]/70"
              >
                <MessageCircle className="whatsapp-icon h-5 w-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">{copy.cards.whatsapp}</p>
                  <p className="mt-0.5 text-[0.98rem] font-semibold text-[var(--ink)]">
                    {copy.cards.whatsappSub}
                  </p>
                </div>
              </a>

              <a
                href={SITE.emailHref}
                className="flex items-center gap-4 py-4 transition-colors hover:bg-[var(--surface)]/70"
              >
                <Mail className="h-5 w-5 shrink-0 text-[var(--accent-brass)]" strokeWidth={1.5} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">{copy.cards.email}</p>
                  <p className="mt-0.5 break-all text-[0.98rem] font-semibold text-[var(--ink)]">
                    {SITE.email}
                  </p>
                </div>
              </a>

              <a
                href={SITE.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 py-4 transition-colors hover:bg-[var(--surface)]/70"
              >
                <InstagramIcon className="h-5 w-5 shrink-0 text-[var(--accent-brass)]" />
                <div>
                  <p className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">{copy.cards.instagram}</p>
                  <p className="mt-0.5 text-[0.98rem] font-semibold text-[var(--ink)]">
                    {SITE.instagramHandle}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 py-4">
                <MapPin className="h-5 w-5 shrink-0 text-[var(--ink-subtle)]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="font-mono-meta text-[0.68rem] text-[var(--ink-subtle)]">{copy.cards.area}</p>
                  <p className="mt-0.5 text-[0.95rem] font-medium text-[var(--ink)]">
                    {copy.cards.areaValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <form
              noValidate
              onSubmit={handleWhatsappSubmit}
              className="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8"
            >
              <h3 className="font-[var(--font-display)] text-[1.35rem] font-bold text-[var(--ink)]">
                {f.heading}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className="mb-1.5 block font-mono-meta text-[0.7rem] text-[var(--ink-muted)]">
                    {f.nameLabel} *
                  </label>
                  <input
                    id="quote-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder={f.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className={inputBase}
                  />
                  {errors.name && (
                    <p id="err-name" role="alert" className="mt-1 text-[0.8rem] text-[var(--danger)]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-phone" className="mb-1.5 block font-mono-meta text-[0.7rem] text-[var(--ink-muted)]">
                    {f.phoneLabel} *
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder={f.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    className={`${inputBase} tabular-nums`}
                  />
                  {errors.phone && (
                    <p id="err-phone" role="alert" className="mt-1 text-[0.8rem] text-[var(--danger)]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-service" className="mb-1.5 block font-mono-meta text-[0.7rem] text-[var(--ink-muted)]">
                    {f.serviceLabel} *
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    required
                    value={selectedService}
                    onChange={(e) => {
                      onChangeService(e.target.value);
                      if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                    }}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'err-service' : undefined}
                    className={inputBase}
                  >
                    <option value="">{f.servicePlaceholder}</option>
                    {SERVICE_FORM_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label[lang]}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="err-service" role="alert" className="mt-1 text-[0.8rem] text-[var(--danger)]">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-color" className="mb-1.5 block font-mono-meta text-[0.7rem] text-[var(--ink-muted)]">
                    {f.colorLabel}
                  </label>
                  <select
                    id="quote-color"
                    name="color"
                    value={selectedColorId}
                    onChange={(e) => onChangeColor(e.target.value)}
                    className={inputBase}
                  >
                    <option value="">{f.colorNone}</option>
                    {GUTTER_COLORS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="quote-address" className="mb-1.5 block font-mono-meta text-[0.7rem] text-[var(--ink-muted)]">
                    {f.addressLabel} *
                  </label>
                  <input
                    id="quote-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errors.address) setErrors((p) => ({ ...p, address: undefined }));
                    }}
                    placeholder={f.addressPlaceholder}
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'err-address' : undefined}
                    className={inputBase}
                  />
                  {errors.address && (
                    <p id="err-address" role="alert" className="mt-1 text-[0.8rem] text-[var(--danger)]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="quote-message" className="mb-1.5 block font-mono-meta text-[0.7rem] text-[var(--ink-muted)]">
                    {f.messageLabel}
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={f.messagePlaceholder}
                    className="w-full rounded-sm border border-[var(--border-input)] bg-[var(--bg)] px-3.5 py-2.5 text-[0.95rem] text-[var(--ink)] placeholder:text-[var(--ink-subtle)] transition-colors focus:border-[var(--ink)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[var(--whatsapp)] px-5 text-[0.94rem] font-semibold text-[var(--whatsapp-ink)] transition-colors hover:bg-[var(--whatsapp-hover)]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  <span>{f.submitWhatsapp}</span>
                </button>
                <button
                  type="button"
                  onClick={handleEmailClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[var(--border-input)] bg-transparent px-5 text-[0.94rem] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  <span>{f.submitEmail}</span>
                </button>
              </div>

              {status !== 'none' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[var(--success-border)] bg-[var(--success-bg)] px-4 py-3 text-[0.88rem] text-[var(--success-ink)]"
                >
                  <p className="max-w-[46ch]">
                    {status === 'whatsapp' ? f.confirmedWhatsapp : f.confirmedEmail}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-sm border border-[var(--success-border)] px-3 text-[0.8rem] font-semibold"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        <span>{f.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                        <span>{f.copyDetails}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
