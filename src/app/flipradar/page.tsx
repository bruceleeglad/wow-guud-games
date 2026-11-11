import type { Metadata } from 'next';
import ArbitrageFeed from '@/components/ArbitrageFeed';
import SubpageCtaBox from '@/components/SubpageCtaBox';
import Link from 'next/link';
import { ArrowLeft, Zap, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'FlipRadar™ – Live Cross-Realm Arbitrage & Gold Sniping | WoW: Forever & Retail',
  description:
    'Scan auktionhuse i realtid på tværs af EU og US realms i World of Warcraft. Udnyt prisforskelle med Warband-banken, TSM import-strenge og profit-kalkulator.',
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
    description: 'Find billige BoE epics, battle pets og materialer på andre realms og sælg dem dyrt via Warband Banken.',
    url: 'https://wow.guud.games/flipradar',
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
          <span>Tilbage til oversigten</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
          <Zap className="w-3.5 h-3.5" />
          <span>Direkte Live Terminal</span>
        </div>
      </div>

      {/* Main Terminal Feed */}
      <ArbitrageFeed />

      {/* SEO Explainer Section */}
      <div className="mt-12 bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-neutral-400">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span>Hvordan virker WoW Warband Cross-Realm Arbitrage?</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">1. Real-Time Realm Scanning</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              FlipRadar scanner løbende Blizzards forbundne auktionshuse i EU og US for markante kursafvigelser på BoE gear, battle pets, opskrifter og råvarer.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">2. Warband Bank Flytning</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              I The War Within og WoW: Forever kan account-bound og unbundne genstande overføres 100% kvit og frit mellem realms via Warband Banken uden server-transfers.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">3. 1-Klik TSM Import</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Kopier den færdige TradeSkillMaster søgestreng med et klik og snip varen direkte i dit auktionshus for lynhurtig profit.
            </p>
          </div>
        </div>
      </div>

      {/* High-Converting Pro Purchase / Free Trial Card */}
      <SubpageCtaBox variant="flipradar" />
    </div>
  );
}
