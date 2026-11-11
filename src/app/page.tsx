'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import KeepOrToss from '@/components/KeepOrToss';
import ArbitrageFeed from '@/components/ArbitrageFeed';
import RaidBrainDemo from '@/components/RaidBrainDemo';
import Pricing from '@/components/Pricing';
import { useLanguage } from '@/utils/i18n';
import {
  Sparkles,
  Zap,
  Bot,
  Search,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Flame,
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'keep-toss' | 'arbitrage' | 'raidbrain'>('keep-toss');
  const { t } = useLanguage();

  return (
    <div className="flex flex-col flex-1">
      {/* Hero Section */}
      <section className="relative pt-16 pb-12 sm:pt-24 sm:pb-20 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-br from-amber-500/10 via-indigo-500/10 to-transparent blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{t('hero_badge')}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            {t('hero_title_1')} <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500">
              {t('hero_title_2')}
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            {t('hero_desc')}
          </p>

          {/* Value props bullets */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-400 font-medium">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('hero_bullet_tos')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>{t('hero_bullet_lag')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bot className="w-4 h-4 text-indigo-400" />
              <span>{t('hero_bullet_ai')}</span>
            </div>
          </div>

          {/* Dedicated Subpage Launch Cards */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-4xl mx-auto">
            {/* Card 1: Keep or Toss */}
            <Link
              href="/keep-or-toss"
              className="p-5 rounded-2xl bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base flex items-center justify-between">
                  <span>Keep or Toss™</span>
                  <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  In-game addon og universal 100k database. Scan taskerne og undgå at smide formuer ud.
                </p>
              </div>
              <span className="mt-4 text-[11px] font-bold text-amber-400 flex items-center gap-1">
                <span>Åbn Addon Siden</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>

            {/* Card 2: FlipRadar */}
            <Link
              href="/flipradar"
              className="p-5 rounded-2xl bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 hover:border-indigo-500/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base flex items-center justify-between">
                  <span>FlipRadar™ Arbitrage</span>
                  <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Cross-realm scanning i realtid. Find prisforskelle i EU & US og flyt varer med Warband Banken.
                </p>
              </div>
              <span className="mt-4 text-[11px] font-bold text-indigo-400 flex items-center gap-1">
                <span>Åbn Live Terminal</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>

            {/* Card 3: RaidBrain AI */}
            <Link
              href="/raidbrain"
              className="p-5 rounded-2xl bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 hover:border-rose-500/50 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Bot className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base flex items-center justify-between">
                  <span>RaidBrain AI™</span>
                  <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-rose-400 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Post-wipe debrief og årsagsforklaring direkte i Discord på under 5 sekunder efter et wipe.
                </p>
              </div>
              <span className="mt-4 text-[11px] font-bold text-rose-400 flex items-center gap-1">
                <span>Åbn RaidBrain AI</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Tool Playground */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 w-full pb-16">
        <div className="flex items-center justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-neutral-900 border border-neutral-800 max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('keep-toss')}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'keep-toss'
                  ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>{t('tab_1')}</span>
            </button>

            <button
              onClick={() => setActiveTab('arbitrage')}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'arbitrage'
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>{t('tab_2')}</span>
            </button>

            <button
              onClick={() => setActiveTab('raidbrain')}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'raidbrain'
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/25'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Bot className="w-4 h-4" />
              <span>{t('tab_3')}</span>
            </button>
          </div>
        </div>

        {/* Dynamic Tool Display */}
        <div className="transition-all duration-300">
          {activeTab === 'keep-toss' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Link
                  href="/keep-or-toss"
                  className="text-xs text-amber-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Åbn Keep or Toss på sin egen side</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <KeepOrToss />
            </div>
          )}

          {activeTab === 'arbitrage' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Link
                  href="/flipradar"
                  className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Åbn FlipRadar Live Terminal i fuld skærm</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <ArbitrageFeed />
            </div>
          )}

          {activeTab === 'raidbrain' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Link
                  href="/raidbrain"
                  className="text-xs text-rose-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Åbn RaidBrain AI på sin egen side</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
              <RaidBrainDemo />
            </div>
          )}
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="bg-neutral-950/60 border-t border-b border-neutral-900 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{t('pillar_1_title')}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {t('pillar_1_desc')}
              </p>
            </div>

            <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{t('pillar_2_title')}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {t('pillar_2_desc')}
              </p>
            </div>

            <div className="bg-neutral-900/40 border border-neutral-800/80 rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-4">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{t('pillar_3_title')}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {t('pillar_3_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 w-full py-16">
        <Pricing />
      </section>
    </div>
  );
}
