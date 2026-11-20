import type { Metadata } from 'next';
import Pricing from '@/components/Pricing';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Priser & 24t Gratis Prøveperiode | FlipRadar Pro & WoW Guud Games',
  description:
    'Start 24 timers gratis prøveperiode på FlipRadar Pro. Ubegrænset real-time cross-realm scanning, TSM-strenge, Discord alerts. 39 kr./mdr. – 1-klik opsigelse uden binding.',
  keywords: [
    'FlipRadar priser',
    'WoW arbitrage subscription',
    'WoW gold trial',
    'FlipRadar Pro free trial',
    'WoW Guud Games abonnement',
  ],
  alternates: {
    canonical: 'https://wow.guud.games/pricing',
  },
  openGraph: {
    title: 'FlipRadar Pro – 24 Timers Gratis Prøveperiode',
    description: 'Få fuld adgang til alle cross-realm arbitrage handler i 24 timer for 0 kr. 1-klik opsigelse på din profil.',
    url: 'https://wow.guud.games/pricing',
  },
};

export default function PricingPage() {
  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
      {/* Breadcrumb / Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Tilbage til oversigten</span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>100% Risikofrit • 1-Klik Selvbetjent Opsigelse</span>
        </div>
      </div>

      {/* Main Pricing Cards */}
      <Pricing />

      {/* Trust & FAQ Section */}
      <div className="mt-16 bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 sm:p-10 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Ofte Stillede Spørgsmål om Prøveperiode & Abonnement
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm mt-2">
            Gennemsigtige vilkår uden skjulte gebyrer eller kringlede opsigelsesprocesser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="bg-neutral-950/60 border border-neutral-800 p-5 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Hvordan opsiger jeg min 24-timers prøveperiode?</span>
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Det er super enkelt: Åbn din profil øverst til højre og tryk på den røde knap <strong>&quot;Opsig prøveperiode (1 klik)&quot;</strong>. Dit abonnement afbrydes øjeblikkeligt uden nogen form for opkrævning.
            </p>
          </div>

          <div className="bg-neutral-950/60 border border-neutral-800 p-5 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Er værktøjerne lovlige ifølge Blizzard ToS?</span>
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Ja, 100%. Vores in-game addon bruger udelukkende Blizzards officielle Lua API, og FlipRadar anvender officielle Battle.net REST endpoints. Vi rører aldrig ved spillets hukommelse.
            </p>
          </div>

          <div className="bg-neutral-950/60 border border-neutral-800 p-5 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Hvad sker der, når prøveperioden udløber?</span>
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Hvis du vælger at beholde fordelene, fortsætter dit Pro-abonnement automatisk til blot 39 kr./mdr. (eller 29 kr./mdr. med din sociale 25% rabatkode). Du kan til enhver tid opsige med et klik.
            </p>
          </div>

          <div className="bg-neutral-950/60 border border-neutral-800 p-5 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Hvilke servere og regioner understøttes?</span>
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Samtlige forbundne realms i både EU og US, inklusive store realms som Silvermoon, Gehennas, Firemaw, Tarren Mill, Illidan, Area 52 og nye WoW: Forever Classic+ realms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
