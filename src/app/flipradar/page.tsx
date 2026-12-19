import type { Metadata } from 'next';
import ArbitrageFeed from '@/components/ArbitrageFeed';
import SubpageCtaBox from '@/components/SubpageCtaBox';
import Link from 'next/link';
import { ArrowLeft, Zap, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'FlipRadar™ – Live Cross-Realm Arbitrage & Gold Sniping | WoW Retail & Classic+',
  description:
    'Scan connected EU and US Auction Houses in real time. Profit from cross-realm spreads using the Warband Bank, 1-click TSM import strings, and net-profit calculations.',
  keywords: [
    'WoW Cross-Realm Arbitrage',
    'FlipRadar',
    'Warband Bank Gold',
    'WoW gold sniping',
    'The War Within gold making',
    'WoW Forever auction house',
    'TSM cross realm import',
  ],
  openGraph: {
    title: 'FlipRadar™ – Live Cross-Realm Arbitrage Scanner',
    description: 'Find undervalued BoE epics, battle pets, and recipes across realms and flip them via your Warband Bank.',
    url: 'https://wow.guud.games/flipradar',
    locale: 'en_US',
  },
};

export default function FlipRadarPage() {
  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-6">
      {/* Breadcrumb / Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to overview</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <Zap className="w-3.5 h-3.5" />
          <span>Live Terminal</span>
        </div>
      </div>

      {/* Main Terminal Feed */}
      <ArbitrageFeed />

      {/* SEO Explainer Section */}
      <div className="mt-12 bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-neutral-400">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span>How WoW Warband Cross-Realm Arbitrage Works</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">1. Real-Time Realm Scanning</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              FlipRadar continuously scans connected Blizzard Auction Houses across EU and US realms for high-margin spreads on BoE gear, battle pets, recipes, and mounts.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">2. Free Warband Bank Transfers</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Move non-soulbound flips between realms via your Warband Bank with zero server transfer fees and instant profit calculations (5% AH cut included).
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">3. 1-Click TSM Import</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Copy ready-to-paste TradeSkillMaster search strings (`i:&lt;itemId&gt;`) with one click and snipe deals straight in your Auction House.
            </p>
          </div>
        </div>
      </div>

      {/* High-Converting Pro Purchase / Free Trial Card */}
      <SubpageCtaBox variant="flipradar" />
    </div>
  );
}
