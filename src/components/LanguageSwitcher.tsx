'use client';

import React from 'react';
import { useLanguage, type Language } from '@/utils/i18n';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'EN', flag: '🇬🇧' },
    { code: 'de', label: 'DE', flag: '🇩🇪' },
    { code: 'fr', label: 'FR', flag: '🇫🇷' },
    { code: 'es', label: 'ES', flag: '🇪🇸' },
    { code: 'da', label: 'DA', flag: '🇩🇰' },
  ];

  return (
    <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 rounded-xl p-1 text-xs">
      <Globe className="w-3.5 h-3.5 text-neutral-500 ml-1.5 hidden sm:inline" />
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`flex items-center gap-1 px-2 py-1 rounded-lg font-bold text-xs transition-all cursor-pointer ${
            lang === l.code
              ? 'bg-amber-500 text-neutral-950 shadow-sm'
              : 'text-neutral-400 hover:text-white'
          }`}
          title={l.label}
        >
          <span className="text-xs">{l.flag}</span>
          <span className="text-[10px] uppercase">{l.label}</span>
        </button>
      ))}
    </div>
  );
}
