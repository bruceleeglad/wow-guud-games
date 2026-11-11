'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage, type Language } from '@/utils/i18n';
import { ChevronDown, Check } from 'lucide-react';

export const LANGUAGES: { code: Language; label: string; full: string; flag: string }[] = [
  { code: 'en', label: 'EN', full: 'English', flag: '🇬🇧' },
  { code: 'de', label: 'DE', full: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', label: 'FR', full: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'ES', full: 'Español', flag: '🇪🇸' },
  { code: 'da', label: 'DA', full: 'Dansk', flag: '🇩🇰' },
];

export default function LanguageSwitcher({ align = 'right' }: { align?: 'left' | 'right' }) {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-200 text-xs font-semibold transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0"
        aria-expanded={isOpen}
      >
        <span className="text-sm leading-none">{current.flag}</span>
        <span className="hidden sm:inline font-bold">{current.full}</span>
        <span className="sm:hidden font-bold">{current.label}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-amber-400' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} mt-2 w-44 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-xl`}>
          <div className="text-[10px] uppercase font-extrabold tracking-wider text-neutral-500 px-2.5 py-1.5">
            Select Language
          </div>
          <div className="space-y-0.5">
            {LANGUAGES.map((l) => {
              const isSelected = lang === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => {
                    setLang(l.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/15 text-amber-300 font-bold'
                      : 'text-neutral-300 hover:bg-neutral-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm leading-none">{l.flag}</span>
                    <span>{l.full}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
