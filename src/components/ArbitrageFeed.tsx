'use client';

import React, { useState, useEffect } from 'react';
import { ARBITRAGE_DEALS, ArbitrageDeal } from '@/data/arbitrage';
import { useLanguage } from '@/utils/i18n';
import { useAuth } from '@/utils/useAuth';
import {
  Zap,
  ArrowRight,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  Sparkles,
  Search,
  Filter,
  RefreshCw,
  Lock,
  ExternalLink,
  SlidersHorizontal,
} from 'lucide-react';

export default function ArbitrageFeed() {
  const { t, lang } = useLanguage();
  const { user, startTrial } = useAuth();

  const [deals, setDeals] = useState<ArbitrageDeal[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedTsmId, setCopiedTsmId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(true);
  const [lastRefreshedSec, setLastRefreshedSec] = useState(0);

  // Filters
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState<'all' | 'EU' | 'US'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'gear' | 'pets' | 'mats' | 'recipes' | 'mounts'>('all');
  const [minProfitFilter, setMinProfitFilter] = useState<number>(0);

  const fetchLiveDeals = async (forceRefresh = false) => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/arbitrage/live${forceRefresh ? '?refresh=1' : ''}`, { cache: 'no-store' });
      const data = await res.json();
      if (data.status === 'live' && Array.isArray(data.deals)) {
        setDeals(data.deals);
        setLastRefreshedSec(0);
      } else {
        setDeals([]);
      }
    } catch {
      setDeals([]);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLiveDeals(false);
  }, []);

  // Timer tick for "X seconds ago"
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefreshedSec((prev) => prev + 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    fetchLiveDeals(true);
  };

  const handleCopy = (id: string, name: string) => {
    navigator.clipboard.writeText(name);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyTsm = (id: string, tsmString: string) => {
    if (!isProUser) {
      alert(
        lang === 'da'
          ? 'TradeSkillMaster (TSM) og Auctionator import-strenge er en Pro-funktion. Start din 24-timers gratis prøveperiode med Discord for at låse op med det samme!'
          : 'TradeSkillMaster (TSM) import strings require FlipRadar Pro. Start your 24-hour free trial with Discord to unlock instantly!'
      );
      startTrial('flipradar');
      return;
    }
    navigator.clipboard.writeText(tsmString);
    setCopiedTsmId(id);
    setTimeout(() => setCopiedTsmId(null), 2000);
  };

  const isProUser = user?.status === 'trial' || user?.status === 'active';

  // Apply client filters
  const filteredDeals = deals.filter((deal) => {
    if (regionFilter !== 'all' && deal.region !== regionFilter) return false;
    if (categoryFilter !== 'all' && deal.category !== categoryFilter) return false;
    if (minProfitFilter > 0 && deal.estProfitGold < minProfitFilter) return false;
    if (
      search &&
      !deal.itemName.toLowerCase().includes(search.toLowerCase()) &&
      !deal.sourceRealm.toLowerCase().includes(search.toLowerCase()) &&
      !deal.targetRealm.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-4 sm:p-7 backdrop-blur-md shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs sm:text-sm uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4 fill-indigo-400" />
            <span>{t('fr_subtitle')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <span>{t('fr_title')}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-bold uppercase tracking-wider">
              Warband Real-Time
            </span>
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-1 max-w-2xl">
            {t('fr_desc')}
          </p>
        </div>

        {/* Live Refresh Status */}
        <div className="flex items-center gap-2.5 self-start lg:self-center shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              LIVE ({lastRefreshedSec}s {lang === 'da' ? 'siden' : 'ago'})
            </span>
          </div>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-all border border-neutral-700 cursor-pointer disabled:opacity-50"
            title="Opdater Live Feed Nu"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-indigo-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-3.5 mb-6 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'da' ? 'Søg genstand eller realm (f.eks. Silvermoon, Jordan, Tiger)...' : 'Search item or realm (e.g. Silvermoon, Jordan)...'}
              className="w-full pl-9 pr-3.5 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Region Tabs */}
          <div className="inline-flex rounded-lg bg-neutral-900 border border-neutral-800 p-0.5 shrink-0 text-xs font-medium">
            <button
              onClick={() => setRegionFilter('all')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                regionFilter === 'all' ? 'bg-indigo-600 text-white font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              {lang === 'da' ? 'Alle Realms' : 'All Realms'}
            </button>
            <button
              onClick={() => setRegionFilter('EU')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                regionFilter === 'EU' ? 'bg-indigo-600 text-white font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              🇪🇺 EU
            </button>
            <button
              onClick={() => setRegionFilter('US')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                regionFilter === 'US' ? 'bg-indigo-600 text-white font-bold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              🇺🇸 US
            </button>
          </div>

          {/* Min Profit Filter */}
          <select
            value={minProfitFilter}
            onChange={(e) => setMinProfitFilter(Number(e.target.value))}
            className="px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
          >
            <option value={0}>{lang === 'da' ? 'Alle profitter' : 'All Profits'}</option>
            <option value={10000}>+10.000g min. profit</option>
            <option value={30000}>+30.000g min. profit</option>
            <option value={100000}>+100.000g min. profit</option>
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 text-xs overflow-x-auto no-scrollbar py-1 w-full flex-nowrap">
          <span className="text-[11px] text-neutral-500 mr-1 font-semibold uppercase shrink-0">Kategori:</span>
          {[
            { id: 'all', label: lang === 'da' ? 'Alle' : 'All' },
            { id: 'gear', label: '🥊 BoE Gear' },
            { id: 'pets', label: '🪲 Battle Pets' },
            { id: 'mats', label: '🌿 Materials' },
            { id: 'recipes', label: '📜 Opskrifter' },
            { id: 'mounts', label: '🐅 Mounts' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id as any)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
                categoryFilter === cat.id
                  ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold'
                  : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-400 border border-neutral-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <span className="ml-auto text-[11px] text-neutral-500 font-mono shrink-0 hidden sm:inline">
            {filteredDeals.length} {lang === 'da' ? 'live handler fundet' : 'live deals found'}
          </span>
        </div>
      </div>

      {/* Free vs Pro Access Status Banner */}
      {!isProUser ? (
        <div className="p-3.5 mb-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-amber-300">
            <Clock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>{lang === 'da' ? 'Gratis Gæste-visning:' : 'Free Guest Mode:'}</strong>{' '}
              {lang === 'da'
                ? '15 minutters forsinkelse • 2 gratis deals synlige • 10 høj-margin handler låst'
                : '15 min delay • 2 free deals visible • 10 high-profit deals locked'}
            </span>
          </div>
          <button
            onClick={() => startTrial('flipradar')}
            className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-md shadow-amber-500/20 cursor-pointer text-center"
          >
            {lang === 'da' ? 'Lås Op i 24 Timer (0 kr)' : 'Unlock 24h Free (0 kr)'}
          </button>
        </div>
      ) : (
        <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3 text-xs text-emerald-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong>{lang === 'da' ? 'FlipRadar Pro Aktiv:' : 'FlipRadar Pro Active:'}</strong>{' '}
              {lang === 'da'
                ? '0 sekunders realtime live stream • Alle regioner (EU & US) samt 1-klik TSM import er låst op!'
                : '0-second realtime live stream • All regions (EU & US) and 1-click TSM import unlocked!'}
            </span>
          </div>
        </div>
      )}

      {/* Deals List */}
      <div className="space-y-3.5">
        {filteredDeals.map((deal, idx) => {
          // If not Pro, only allow 2 small deals; lock all deals with >20,000g profit or idx >= 2
          const isLocked = !isProUser && (idx >= 2 || deal.estProfitGold > 20000);

          return (
            <div
              key={deal.id}
              className={`relative bg-neutral-950/70 border rounded-2xl p-3.5 sm:p-5 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 ${
                isLocked
                  ? 'border-neutral-800/60 overflow-hidden'
                  : 'border-neutral-800 hover:border-indigo-500/50'
              }`}
            >
              {/* Blur Overlay for Locked Pro Deals */}
              {isLocked && (
                <div className="absolute inset-0 bg-neutral-950/90 backdrop-blur-md z-10 flex flex-col sm:flex-row items-center justify-between p-4 sm:px-6 sm:py-4 gap-3 border border-indigo-500/30 rounded-2xl">
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-white flex items-center gap-1.5 flex-wrap">
                        <span>Høj-Margin Arbitrage (+{deal.estProfitGold.toLocaleString()}g Profit)</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">PRO</span>
                      </h4>
                      <p className="text-[11px] sm:text-xs text-neutral-400">
                        {lang === 'da'
                          ? 'Reserveret til FlipRadar Pro & 24t Trial abonnenter.'
                          : 'Exclusive to FlipRadar Pro & 24h Trial members.'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => startTrial('flipradar')}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-500/20 shrink-0 cursor-pointer text-center"
                  >
                    {lang === 'da' ? 'Lås Op med 24t Trial' : 'Unlock with 24h Trial'}
                  </button>
                </div>
              )}

              {/* Left: Item info */}
              <div className="flex items-center gap-3 sm:gap-3.5 w-full lg:w-auto">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-2xl shadow-inner shrink-0">
                  {deal.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3
                      className={`font-bold text-sm sm:text-base truncate ${
                        deal.itemQuality === 'epic'
                          ? 'text-purple-400'
                          : deal.itemQuality === 'rare'
                          ? 'text-blue-400'
                          : 'text-green-400'
                      }`}
                    >
                      {deal.itemName}
                    </h3>
                    <button
                      onClick={() => handleCopy(deal.id, deal.itemName)}
                      title="Kopiér navn til søgning i WoW"
                      className="p-1 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all cursor-pointer shrink-0"
                    >
                      {copiedId === deal.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] text-neutral-500 mt-0.5">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-neutral-600" /> {deal.detectedMinutesAgo}m {lang === 'da' ? 'siden' : 'ago'}
                    </span>
                    <span>•</span>
                    <span>
                      {t('fr_volume')}: <strong className="text-neutral-300">{deal.volumeScore}</strong>
                    </span>
                    {deal.warbandReady && (
                      <>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-amber-400 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                          🛡️ Warband
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Middle: Route */}
              <div className="flex items-center justify-between gap-2 bg-neutral-900/60 border border-neutral-800/80 px-3.5 py-2 rounded-xl text-xs w-full lg:w-auto">
                <div className="text-left">
                  <span className="text-neutral-500 block text-[9px] uppercase font-semibold">{t('fr_buy_on')}</span>
                  <span className="font-semibold text-neutral-200 text-xs truncate max-w-[110px] block">{deal.sourceRealm}</span>
                  <span className="block font-mono text-amber-400 font-bold text-xs">{deal.sourcePriceGold.toLocaleString()}g</span>
                </div>

                <ArrowRight className="w-3.5 h-3.5 text-neutral-600 shrink-0 mx-1" />

                <div className="text-right sm:text-left">
                  <span className="text-neutral-500 block text-[9px] uppercase font-semibold">{t('fr_sell_on')}</span>
                  <span className="font-semibold text-neutral-200 text-xs truncate max-w-[110px] block">{deal.targetRealm}</span>
                  <span className="block font-mono text-emerald-400 font-bold text-xs">{deal.targetPriceGold.toLocaleString()}g</span>
                </div>
              </div>

              {/* Right: Profit & Action */}
              <div className="flex items-center justify-between lg:justify-end gap-3 w-full lg:w-auto pt-2.5 lg:pt-0 border-t lg:border-t-0 border-neutral-800/60">
                <div className="text-left lg:text-right">
                  <span className="text-[10px] text-neutral-500 block">{t('fr_est_profit')}</span>
                  <span className="text-base sm:text-lg font-black text-emerald-400 font-mono tracking-tight leading-none">
                    +{deal.estProfitGold.toLocaleString()}g
                  </span>
                  <span className="text-[10px] text-emerald-500/90 font-bold block mt-0.5">
                    +{deal.roiPercent}% ROI
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => handleCopyTsm(deal.id, deal.tsmString)}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-medium text-xs transition-all flex items-center justify-center gap-1 border border-neutral-700 cursor-pointer"
                    title="Kopiér TSM / Auctionator import streng"
                  >
                    {copiedTsmId === deal.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Kopieret!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Kopiér TSM</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => {
                      handleCopy(deal.id, deal.itemName);
                      alert(`Kopierede '${deal.itemName}'. Indsæt i spillet på ${deal.sourceRealm} for at købe til ${deal.sourcePriceGold}g!`);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md shadow-indigo-600/20 cursor-pointer text-center"
                  >
                    Snipe Nu ➔
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Pro Bar */}
      <div className="mt-6 p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Battle.net REST API Live 15m Cache • 100% Blizzard ToS Sikker</span>
        </span>
        {isProUser ? (
          <span className="flex items-center gap-1.5 text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FlipRadar Pro Aktiv – Alle Regioner & Warband Data Ulåst</span>
          </span>
        ) : (
          <a
            href="#pricing"
            className="text-indigo-400 hover:text-indigo-300 font-bold flex items-center gap-1 transition-colors"
          >
            <span>Start 24-timers trial for fuld live stream & Discord webhooks</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </div>
  );
}
