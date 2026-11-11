'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import InstagramDiscountModal from '@/components/InstagramDiscountModal';
import InstagramIcon from '@/components/InstagramIcon';
import LanguageSwitcher from '@/components/LanguageSwitcher';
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
} from 'lucide-react';

function HeaderAndNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-500/20 via-rose-500/10 to-amber-500/20 border-b border-amber-500/30 text-amber-300 text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1 font-bold">
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span>{t('banner_live')}</span>
        </span>
        <span className="hidden sm:inline">•</span>
        <span className="hidden sm:inline">{t('banner_desc')}</span>
        <button
          onClick={() => setIsDiscountModalOpen(true)}
          className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-[11px] font-bold transition-colors cursor-pointer"
        >
          <InstagramIcon className="w-3 h-3" />
          <span>{t('banner_social')}</span>
        </button>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-neutral-950/80 border-b border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-600 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-neutral-950 font-black text-lg group-hover:scale-105 transition-transform">
              W
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                wow.<span className="text-amber-400">guud.games</span>
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-bold rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700">
                Forever & Retail
              </span>
            </div>
          </Link>

          {/* Nav Routes */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-400">
            <Link
              href="/keep-or-toss"
              className={`hover:text-amber-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/keep-or-toss' ? 'text-amber-400 font-bold' : ''
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>{t('nav_keeptoss')}</span>
            </Link>

            <Link
              href="/flipradar"
              className={`hover:text-indigo-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/flipradar' ? 'text-indigo-400 font-bold' : ''
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{t('nav_flipradar')}</span>
            </Link>

            <Link
              href="/raidbrain"
              className={`hover:text-rose-400 transition-colors flex items-center gap-1.5 ${
                pathname === '/raidbrain' ? 'text-rose-400 font-bold' : ''
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>{t('nav_raidbrain')}</span>
            </Link>

            <Link
              href="/pricing"
              className={`hover:text-white transition-colors ${
                pathname === '/pricing' ? 'text-white font-bold' : ''
              }`}
            >
              {t('nav_pricing')}
            </Link>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher />
            <MemberProfile />

            <button
              onClick={() => setIsDiscountModalOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs transition-colors cursor-pointer"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>{t('nav_social_btn')}</span>
            </button>

            <Link
              href="/pricing"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-amber-500/20"
            >
              {t('nav_try_free')}
            </Link>
          </div>
        </div>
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
