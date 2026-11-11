import type { Metadata } from 'next';
import KeepOrToss from '@/components/KeepOrToss';
import SubpageCtaBox from '@/components/SubpageCtaBox';
import Link from 'next/link';
import { ArrowLeft, Search, Download, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Keep or Toss™ – WoW Addon & Universal Item Scanner (100k Items)',
  description:
    'Undgå at sælge værdifulde quest items, BoE epics, crafting materialer og sjældne opskrifter til vendors. Download Keep or Toss v1.0.1 til WoW: Forever og The War Within.',
  keywords: [
    'Keep or Toss WoW addon',
    'WoW item value scanner',
    'WoW junk vendor addon',
    'WoW Forever addons',
    'CurseForge Keep or Toss',
    'WoW Classic item filter',
  ],
  openGraph: {
    title: 'Keep or Toss™ – Universal WoW Item Scanner Addon',
    description: 'Klassificerer samtlige ~100.000 items i World of Warcraft uden memory-bloat. Hent addon til WoW: Forever og Retail.',
    url: 'https://wow.guud.games/keep-or-toss',
  },
};

export default function KeepOrTossPage() {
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
        <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          <Search className="w-3.5 h-3.5" />
          <span>In-Game Addon & Database v1.0.1</span>
        </div>
      </div>

      {/* Main Scanner Tool */}
      <KeepOrToss />

      {/* Addon Download & Guide Card */}
      <div className="mt-12 bg-neutral-900/40 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-neutral-800">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Download className="w-5 h-5 text-amber-400" />
              <span>Hent Keep or Toss™ In-Game Addon (v1.0.1)</span>
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm mt-1">
              Officiel CurseForge Project ID: <strong>1798498</strong> • Understøtter Retail 11.0.x og WoW: Forever / Classic 1.15.x.
            </p>
          </div>
          <a
            href="/addons/KeepOrToss-v1.0.1.zip"
            download
            className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 shrink-0 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download ZIP (Direkte)</span>
          </a>
        </div>

        {/* 3 Step Install Guide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold">TRIN 1</span>
            <h3 className="font-bold text-white text-sm">Pak mappen ud</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Pak <code>KeepOrToss-v1.0.1.zip</code> ud i din <code>World of Warcraft\_retail_\Interface\AddOns\</code> mappe (eller <code>_classic_era_</code>).
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold">TRIN 2</span>
            <h3 className="font-bold text-white text-sm">Aktiver i spillet</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Start spillet og sørg for at Keep or Toss er slået til i din Addons-liste på karakterskærmen.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-xs font-mono text-amber-400 font-bold">TRIN 3</span>
            <h3 className="font-bold text-white text-sm">Forbind med Pro nøgle</h3>
            <p className="text-xs leading-relaxed text-neutral-400">
              Skriv <code>/kot auth DIN-NØGLE</code> i spillets chat for at låse op for real-time AH kursestimater og auto-vendor logik.
            </p>
          </div>
        </div>
      </div>

      {/* High-Converting Pro Purchase / Free Trial Card */}
      <SubpageCtaBox variant="keep-or-toss" />
    </div>
  );
}
