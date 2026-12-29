import { useCallback, useEffect, useState } from 'react';
import type { Lang } from '../data/site';
import { TRANSLATIONS } from '../data/translations';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem('skyguard-lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return 'en';
}

export function useLanguage() {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useEffect(() => {
    const copy = TRANSLATIONS[lang];
    document.documentElement.lang = lang;
    document.title = copy.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', copy.meta.description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('skyguard-lang', next);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  return { lang, setLang, copy: TRANSLATIONS[lang] };
}
