'use client';

import React, { useState } from 'react';
import { FOREVER_ITEMS, WowItem } from '@/data/items';
import { Search, CheckCircle2, XCircle, TrendingUp, Sparkles, AlertCircle, Download } from 'lucide-react';
import { useLanguage } from '@/utils/i18n';

export default function KeepOrToss() {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Alle');

  const downloadText = {
    en: 'Download In-Game Addon (.zip)',
    de: 'In-Game Addon Herunterladen (.zip)',
    fr: 'Télécharger l\'Addon en Jeu (.zip)',
    es: 'Descargar Addon para el Juego (.zip)',
    da: 'Hent In-Game Addon (.zip)',
  }[lang] || 'Download In-Game Addon (.zip)';

  const categories = [
    { key: 'Alle', label: t('cat_all') },
    { key: 'Crafting', label: t('cat_crafting') },
    { key: 'Quest Item', label: t('cat_quest') },
    { key: 'Consumable', label: t('cat_consumable') },
    { key: 'Gear', label: t('cat_gear') },
  ];

  const filteredItems = FOREVER_ITEMS.filter((item) => {
    const q = query.toLowerCase();
    const matchesQuery =
      item.name.toLowerCase().includes(q) ||
      (item.name_de && item.name_de.toLowerCase().includes(q)) ||
      (item.name_fr && item.name_fr.toLowerCase().includes(q)) ||
      (item.name_es && item.name_es.toLowerCase().includes(q)) ||
      (item.name_da && item.name_da.toLowerCase().includes(q)) ||
      (item.reason_en && item.reason_en.toLowerCase().includes(q)) ||
      (item.reason_de && item.reason_de.toLowerCase().includes(q)) ||
      (item.reason_fr && item.reason_fr.toLowerCase().includes(q)) ||
      (item.reason_es && item.reason_es.toLowerCase().includes(q)) ||
      (item.reason_da && item.reason_da.toLowerCase().includes(q));

    const matchesCategory = selectedCategory === 'Alle' || item.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  const getVerdictLabel = (verdict: 'KEEP' | 'TOSS' | 'AUCTION') => {
    if (verdict === 'KEEP') {
      if (lang === 'de') return 'BEHALTEN';
      if (lang === 'fr') return 'GARDER';
      if (lang === 'es') return 'GUARDAR';
      if (lang === 'da') return 'BEHOLD';
      return 'KEEP';
    }
    if (verdict === 'AUCTION') {
      if (lang === 'fr') return 'FLIP HV';
      if (lang === 'es') return 'FLIP SUBASTA';
      return 'AH FLIP';
    }
    if (verdict === 'TOSS') {
      if (lang === 'de') return 'HÄNDLER';
      if (lang === 'fr') return 'MARCHAND';
      if (lang === 'es') return 'VENDER';
      return 'VENDOR';
    }
    return verdict;
  };

  const getCategoryLabel = (cat: string) => {
    if (cat === 'Crafting') return t('cat_crafting');
    if (cat === 'Quest Item') return t('cat_quest');
    if (cat === 'Consumable') return t('cat_consumable');
    if (cat === 'Gear') return t('cat_gear');
    return cat;
  };

  const vendorLabel = {
    en: 'Vendor:',
    de: 'Händler:',
    fr: 'Marchand :',
    es: 'Comerciante:',
    da: 'Vendor:',
  }[lang] || 'Vendor:';

  const ahLabel = {
    en: 'AH Median:',
    de: 'AH Median:',
    fr: 'Médiane HV :',
    es: 'Mediana Subasta:',
    da: 'AH Median:',
  }[lang] || 'AH Median:';

  return (
    <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>{t('kt_subtitle')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t('kt_title')}</h2>
          <p className="text-neutral-400 text-sm mt-1">{t('kt_desc')}</p>
        </div>

        <a
          href="/addons/KeepOrToss-v1.0.0.zip"
          download="KeepOrToss-v1.0.0.zip"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-500/20 shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{downloadText}</span>
        </a>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('kt_search_ph')}
          className="w-full bg-neutral-950/80 border border-neutral-700/80 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-neutral-500 focus:outline-none focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/50 text-sm font-medium"
        />
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === cat.key
                ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/20'
                : 'bg-neutral-800/80 text-neutral-400 hover:bg-neutral-700 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => {
          const displayName =
            lang === 'de' ? item.name_de :
            lang === 'fr' ? item.name_fr :
            lang === 'es' ? item.name_es :
            lang === 'da' ? item.name_da :
            item.name;

          const displayReason =
            lang === 'de' ? item.reason_de :
            lang === 'fr' ? item.reason_fr :
            lang === 'es' ? item.reason_es :
            lang === 'da' ? item.reason_da :
            item.reason_en;

          const displayForeverNote =
            lang === 'de' ? item.foreverNote_de :
            lang === 'fr' ? item.foreverNote_fr :
            lang === 'es' ? item.foreverNote_es :
            lang === 'da' ? item.foreverNote_da :
            item.foreverNote_en;

          return (
            <div
              key={item.id}
              className="bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700 rounded-xl p-4 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-xl shadow-inner">
                      {item.icon}
                    </div>
                    <div>
                      <h3
                        className={`font-bold text-base leading-tight ${
                          item.quality === 'epic'
                            ? 'text-purple-400'
                            : item.quality === 'rare'
                            ? 'text-blue-400'
                            : item.quality === 'uncommon'
                            ? 'text-green-400'
                            : item.quality === 'poor'
                            ? 'text-neutral-500'
                            : 'text-neutral-200'
                        }`}
                      >
                        {displayName}
                      </h3>
                      {lang !== 'en' && displayName !== item.name && (
                        <span className="text-[11px] text-neutral-500 font-mono block">
                          EN: {item.name}
                        </span>
                      )}
                      <span className="text-xs text-neutral-500">{getCategoryLabel(item.category)}</span>
                    </div>
                  </div>

                  {/* Verdict Badge */}
                  <div>
                    {item.verdict === 'KEEP' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs tracking-wide">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {getVerdictLabel('KEEP')}
                      </span>
                    )}
                    {item.verdict === 'AUCTION' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-xs tracking-wide">
                        <TrendingUp className="w-3.5 h-3.5" /> {getVerdictLabel('AUCTION')}
                      </span>
                    )}
                    {item.verdict === 'TOSS' && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold text-xs tracking-wide">
                        <XCircle className="w-3.5 h-3.5" /> {getVerdictLabel('TOSS')}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-neutral-300 mt-2 leading-relaxed">{displayReason}</p>

                {displayForeverNote && (
                  <div className="mt-3 p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/20 text-xs text-amber-200/90 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Forever:</strong> {displayForeverNote}
                    </span>
                  </div>
                )}
              </div>

              {/* Price Footer */}
              <div className="flex items-center justify-between border-t border-neutral-800/80 pt-3 mt-4 text-xs">
                <span className="text-neutral-500">
                  {vendorLabel} <strong className="text-neutral-300">{item.vendorPrice}</strong>
                </span>
                <span className="text-neutral-500">
                  {ahLabel} <strong className="text-amber-400 font-mono font-semibold">{item.ahMedianPrice}</strong>
                </span>
              </div>
            </div>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="col-span-full py-12 text-center text-neutral-500">
            No items found for &quot;{query}&quot;.
          </div>
        )}
      </div>
    </div>
  );
}
