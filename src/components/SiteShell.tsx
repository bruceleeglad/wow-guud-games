'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import InstagramDiscountModal from '@/components/InstagramDiscountModal';
import InstagramIcon from '@/components/InstagramIcon';
import LanguageSwitcher, { LANGUAGES } from '@/components/LanguageSwitcher';
import MemberProfile from '@/components/MemberProfile';
import { LanguageProvider, useLanguage } from '@/utils/i18n';
import { AuthProvider } from '@/utils/useAuth';
import {
  Flame,
  Search,
  Zap,
  Bot,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

function HeaderAndNav() {
  const pathname = usePathname();
  const { t, lang, setLang } = useLanguage();
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-500/20 via-rose-500/10 to-amber-500/20 border-b border-amber-500/30 text-amber-300 text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1 font-bold shrink-0">
          <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>{t('banner_live')}</span>
        </span>
        <span className="hidden sm:inline">•</span>
        <span className="hidden sm:inline truncate">{t('banner_desc')}</span>
        <button
          onClick={() => setIsDiscountModalOpen(true)}
          className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <InstagramIcon className="w-3 h-3 shrink-0" />
          <span>{t('banner_social')}</span>
        </button>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-neutral-950/90 border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-600 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-neutral-950 font-black text-lg group-hover:scale-105 transition-transform shrink-0">
              W
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-white whitespace-nowrap">
                wow.<span className="text-amber-400">guud.games</span>
              </span>
              <span className="hidden xl:inline-block px-2 py-0.5 text-[10px] font-bold rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800 whitespace-nowrap">
                Forever & Retail
              </span>
            </div>
          </Link>

          {/* Desktop Nav Routes */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-sm font-medium shrink-0">
            <Link
              href="/keep-or-toss"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap inline-flex items-center gap-1.5 transition-all text-sm shrink-0 ${
                pathname === '/keep-or-toss'
                  ? 'bg-neutral-900 border border-neutral-800 text-amber-400 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-amber-400 hover:bg-neutral-900/60'
              }`}
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">{t('nav_keeptoss')}</span>
            </Link>

            <Link
              href="/flipradar"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap inline-flex items-center gap-1.5 transition-all text-sm shrink-0 ${
                pathname === '/flipradar'
                  ? 'bg-neutral-900 border border-neutral-800 text-indigo-400 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-indigo-400 hover:bg-neutral-900/60'
              }`}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">{t('nav_flipradar')}</span>
            </Link>

            <Link
              href="/raidbrain"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap inline-flex items-center gap-1.5 transition-all text-sm shrink-0 ${
                pathname === '/raidbrain'
                  ? 'bg-neutral-900 border border-neutral-800 text-rose-400 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-rose-400 hover:bg-neutral-900/60'
              }`}
            >
              <Bot className="w-3.5 h-3.5 shrink-0" />
              <span className="whitespace-nowrap">{t('nav_raidbrain')}</span>
            </Link>

            <Link
              href="/pricing"
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap inline-flex items-center transition-all text-sm shrink-0 ${
                pathname === '/pricing'
                  ? 'bg-neutral-900 border border-neutral-800 text-white font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-900/60'
              }`}
            >
              <span className="whitespace-nowrap">{t('nav_pricing')}</span>
            </Link>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop Only: Profile & Language (Cleanly placed in mobile drawer on phones) */}
            <div className="hidden md:flex items-center gap-2 sm:gap-3">
              <LanguageSwitcher />
              <MemberProfile />
            </div>

            <Link
              href="/pricing"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-500/20 whitespace-nowrap shrink-0"
            >
              {t('nav_try_free')}
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-amber-400" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-800/80 bg-neutral-950/98 backdrop-blur-2xl px-4 py-4 space-y-2.5 animate-in slide-in-from-top-2 duration-150">
            <Link
              href="/keep-or-toss"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                pathname === '/keep-or-toss'
                  ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold'
                  : 'text-neutral-300 hover:bg-neutral-900'
              }`}
            >
              <Search className="w-4 h-4 text-amber-400" />
              <span>{t('nav_keeptoss')}</span>
            </Link>

            <Link
              href="/flipradar"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                pathname === '/flipradar'
                  ? 'bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-bold'
                  : 'text-neutral-300 hover:bg-neutral-900'
              }`}
            >
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>{t('nav_flipradar')}</span>
            </Link>

            <Link
              href="/raidbrain"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                pathname === '/raidbrain'
                  ? 'bg-rose-500/10 border border-rose-500/30 text-rose-400 font-bold'
                  : 'text-neutral-300 hover:bg-neutral-900'
              }`}
            >
              <Bot className="w-4 h-4 text-rose-400" />
              <span>{t('nav_raidbrain')}</span>
            </Link>

            <Link
              href="/pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                pathname === '/pricing'
                  ? 'bg-white/10 border border-white/20 text-white font-bold'
                  : 'text-neutral-300 hover:bg-neutral-900'
              }`}
            >
              <span>{t('nav_pricing')}</span>
            </Link>

            {/* Mobile Language Selector: 1-Tap Pills (Zero clipping, zero dropdown bugs) */}
            <div className="pt-3 border-t border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span className="font-semibold uppercase tracking-wider text-[10px]">
                  {lang === 'da' ? 'Vælg sprog' : 'Language'}
                </span>
                <span className="text-amber-400 font-bold text-xs">
                  {LANGUAGES.find((l) => l.code === lang)?.full}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`py-2 px-1 rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                      lang === l.code
                        ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/25 font-black'
                        : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:bg-neutral-800'
                    }`}
                  >
                    <span className="text-base leading-none">{l.flag}</span>
                    <span className="text-[10px] uppercase font-mono">{l.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Member Profile / Discord in Mobile Menu */}
            <div className="pt-2 flex items-center justify-center w-full">
              <div className="w-full flex justify-center [&>div]:w-full [&>a]:w-full [&>a]:justify-center [&>button]:w-full [&>button]:justify-center">
                <MemberProfile />
              </div>
            </div>

            {/* Social Discount Button */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsDiscountModalOpen(true);
              }}
              className="w-full mt-2 py-2 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>{t('banner_social')}</span>
            </button>
          </div>
        )}
      </header>

      {/* Instagram Discount Modal */}
      <InstagramDiscountModal
        isOpen={isDiscountModalOpen}
        onClose={() => setIsDiscountModalOpen(false)}
      />
    </>
  );
}

function GlobalFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-12 text-xs text-neutral-500 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center font-bold text-amber-400">
              W
            </div>
            <div>
              <span className="font-bold text-neutral-300">wow.guud.games</span>
              <p className="text-[11px] text-neutral-500">
                Uafhængigt community-værktøj. World of Warcraft er et varemærke tilhørende Blizzard Entertainment.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/keep-or-toss" className="hover:text-neutral-300 transition-colors">
              {t('nav_keeptoss')}
            </Link>
            <Link href="/flipradar" className="hover:text-neutral-300 transition-colors">
              {t('nav_flipradar')}
            </Link>
            <Link href="/raidbrain" className="hover:text-neutral-300 transition-colors">
              {t('nav_raidbrain')}
            </Link>
            <Link href="/pricing" className="hover:text-neutral-300 transition-colors">
              {t('nav_pricing')}
            </Link>
            <a
              href="https://discord.gg"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-300 transition-colors flex items-center gap-1"
            >
              <span>Discord</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="text-[11px] text-neutral-500">
            © 2026 Guud Games • 100% Blizzard ToS Sikker
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-[#09090b] text-neutral-100">
          <HeaderAndNav />
          <main className="flex-1 flex flex-col">{children}</main>
          <GlobalFooter />
        </div>
      </AuthProvider>
    </LanguageProvider>
  );
}
