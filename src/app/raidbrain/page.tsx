import type { Metadata } from 'next';
import RaidBrainDemo from '@/components/RaidBrainDemo';
import SubpageCtaBox from '@/components/SubpageCtaBox';
import Link from 'next/link';
import { ArrowLeft, Bot, Sparkles, ShieldCheck, Users, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'RaidBrain AI™ – Post-Wipe AI Analyse & Discord Bot | WoW Raid Diagnostics',
  description:
    'Få lynhurtig forklaring på hvorfor dit raid wipede. AI analyserer Warcraft Logs og combat data på 5 sekunder og leverer taktiske instrukser direkte til jeres Discord.',
  keywords: [
    'RaidBrain AI',
    'WoW raid wipe analyzer',
    'Warcraft Logs AI bot',
    'WoW combat log explainer',
    'WoW Discord raid bot',
    'Mythic raid debrief AI',
  ],
  openGraph: {
    title: 'RaidBrain AI™ – Post-Wipe AI Debrief Bot',
    description: 'Slut med at bruge 20 minutter på at grave i Warcraft Logs. Få præcis årsag og taktiske modtræk på 5 sekunder.',
    url: 'https://wow.guud.games/raidbrain',
  },
};

export default function RaidBrainPage() {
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
        <div className="flex items-center gap-2 text-xs text-rose-400 font-semibold bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">
          <Bot className="w-3.5 h-3.5" />
          <span>RaidBrain AI Bot & Live Debrief</span>
        </div>
      </div>

      {/* Main Interactive Demo */}
      <RaidBrainDemo />

      {/* Guild Explainer */}
      <div className="mt-12 bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6 text-sm text-neutral-400">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-rose-400" />
          <span>Bygget til Guild Masters, Raid Leaders og Mythic+ Teams</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">Hurtigere Repositionering</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              I stedet for tavshed eller endeløs diskussion forklarer RaidBrain øjeblikkeligt hvad der knækkede holdet (mekanisk fejl, manglende dispel eller healer OOM).
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">Discord Bot Integration</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Forbind botten med jeres Discord guild kanal. Efter hvert kill eller wipe postes et visuelt overblik med grafer og vigtige forbedringspunkter.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-white text-base">100% Blizzard ToS Sikker</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Ingen in-game injektion eller klamme hacks. RaidBrain læser udelukkende godkendte combat logs og public Warcraft Logs endpoints.
            </p>
          </div>
        </div>
      </div>

      {/* High-Converting Pro Purchase / Free Trial Card */}
      <SubpageCtaBox variant="raidbrain" />
    </div>
  );
}
