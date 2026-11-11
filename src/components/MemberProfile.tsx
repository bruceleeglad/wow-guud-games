'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/utils/useAuth';
import { useLanguage } from '@/utils/i18n';
import {
  ShieldCheck,
  Zap,
  Key,
  Copy,
  Check,
  AlertTriangle,
  LogOut,
  ExternalLink,
  Clock,
  Sparkles,
  ChevronDown,
  X,
} from 'lucide-react';

export default function MemberProfile() {
  const {
    user,
    isLoading,
    loginWithDiscord,
    logout,
    cancelSubscription,
    copyAddonToken,
    getTrialHoursRemaining,
  } = useAuth();
  const { t, lang } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [showConfirmCancel, setShowConfirmCancel] = useState(false);
  const [isCanceling, setIsCanceling] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [discordInput, setDiscordInput] = useState('');

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setShowConfirmCancel(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyToken = async () => {
    const ok = await copyAddonToken();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCancel = async () => {
    setIsCanceling(true);
    await cancelSubscription();
    setIsCanceling(false);
    setShowConfirmCancel(false);
  };

  const hoursLeft = getTrialHoursRemaining();

  if (isLoading) {
    return (
      <div className="h-9 w-28 rounded-xl bg-neutral-800/50 animate-pulse border border-neutral-700/40" />
    );
  }

  // Not logged in -> Show Discord Connect Button
  if (!user) {
    return (
      <>
        <button
          onClick={() => setShowLoginModal(true)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#5865F2]/20 hover:bg-[#5865F2]/30 border border-[#5865F2]/40 text-[#5865F2] hover:text-white text-xs font-semibold transition-all shadow-sm cursor-pointer"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
          <span className="font-medium">
            {lang === 'da' ? 'Forbind Discord' : 'Connect Discord'}
          </span>
        </button>

        {/* Discord Connect Modal */}
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl">
              <button
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded-lg hover:bg-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#5865F2]/20 border border-[#5865F2]/40 flex items-center justify-center text-[#5865F2]">
                  <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {lang === 'da' ? 'Forbind med Discord' : 'Connect with Discord'}
                  </h3>
                  <p className="text-xs text-neutral-400">
                    {lang === 'da'
                      ? 'Lås 24-timers prøveperiode og din in-game auth-nøgle op'
                      : 'Unlock 24h free trial & your in-game addon auth key'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="/api/auth/discord"
                  className="w-full py-3 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-sm transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg shadow-[#5865F2]/25"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  <span>
                    {lang === 'da' ? 'Log ind med Discord (1-Klik OAuth)' : 'Sign in with Discord (1-Click OAuth)'}
                  </span>
                </a>

                <div className="relative flex items-center justify-center my-3">
                  <div className="border-t border-neutral-800 w-full" />
                  <span className="bg-neutral-900 px-3 text-[10px] text-neutral-500 uppercase font-semibold">
                    {lang === 'da' ? 'Eller hurtig test' : 'Or quick test'}
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-neutral-400 mb-1">
                    {lang === 'da' ? 'Indtast Discord tag manuelt:' : 'Enter Discord tag manually:'}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={discordInput}
                      onChange={(e) => setDiscordInput(e.target.value)}
                      placeholder="f.eks. Bruce#1337"
                      className="flex-1 px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#5865F2]"
                    />
                    <button
                      onClick={() => {
                        const tag = discordInput.trim() || 'WarcraftGamer';
                        loginWithDiscord({ username: tag });
                        setShowLoginModal(false);
                      }}
                      className="px-3 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs transition-colors cursor-pointer"
                    >
                      {lang === 'da' ? 'Test' : 'Test'}
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-neutral-950/60 border border-neutral-800/80 text-[11px] text-neutral-400 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{lang === 'da' ? '100% Risikofrit' : '100% Risk Free'}</span>
                  </div>
                  <p>
                    {lang === 'da'
                      ? 'Uhyre nemt at afmelde. Ét klik på din profil fjerner fornyelsen prompte.'
                      : 'Instant self-serve cancellation. Cancel with 1 click anytime.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // LOGGED IN VIEW
  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button in Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-200 text-xs font-medium transition-all shadow-sm cursor-pointer"
      >
        <div className="relative">
          <img
            src={user.avatarUrl}
            alt={user.username}
            className="w-5 h-5 rounded-full object-cover ring-1 ring-amber-500/50"
          />
          <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-1 ring-neutral-950" />
        </div>

        <span className="font-semibold text-white max-w-[100px] truncate">
          {user.username}
        </span>

        {/* Status Pill */}
        {user.status === 'trial' ? (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold">
            <Clock className="w-2.5 h-2.5" />
            <span>{hoursLeft}t</span>
          </span>
        ) : user.status === 'active' ? (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
            PRO
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 text-[10px]">
            Afmeldt
          </span>
        )}

        <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl p-4 text-xs z-50 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150">
          {/* Header */}
          <div className="flex items-center gap-3 pb-3 border-b border-neutral-800">
            <img
              src={user.avatarUrl}
              alt={user.username}
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-amber-500/40"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white text-sm truncate">{user.username}</span>
                <span className="text-[10px] text-neutral-500">#{user.discriminator}</span>
              </div>
              <p className="text-[11px] text-neutral-400 truncate">{user.email || 'Discord Verificeret'}</p>
            </div>
          </div>

          {/* Current Subscription Status */}
          <div className="my-3 p-3 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-neutral-400 font-medium">Abonnement:</span>
              <span className="font-bold text-amber-400 flex items-center gap-1">
                <Zap className="w-3 h-3 fill-amber-400" />
                FlipRadar Pro
              </span>
            </div>

            <div className="flex items-center justify-between text-[11px]">
              <span className="text-neutral-500">Status:</span>
              {user.status === 'trial' ? (
                <span className="text-amber-400 font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  24t Trial ({hoursLeft} timer tilbage)
                </span>
              ) : user.status === 'active' ? (
                <span className="text-emerald-400 font-semibold">Aktivt månedligt</span>
              ) : (
                <span className="text-zinc-400 font-semibold">Opsagt (Ingen opkrævning)</span>
              )}
            </div>

            {user.status === 'trial' && (
              <p className="text-[10px] text-neutral-500 pt-1 border-t border-neutral-800/60">
                Fornyes automatisk til 39 kr./mdr., medmindre du opsiger før tid.
              </p>
            )}
          </div>

          {/* In-Game Addon Auth Token */}
          <div className="mb-3 p-3 rounded-xl bg-gradient-to-br from-amber-500/5 to-amber-500/10 border border-amber-500/20">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                <Key className="w-3 h-3" />
                WoW Addon Auth-Nøgle
              </span>
              <span className="text-[10px] text-amber-500/80 font-mono">Live</span>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <code className="flex-1 px-2 py-1 rounded bg-neutral-950 text-[11px] font-mono text-amber-200 select-all border border-amber-500/30 truncate">
                {user.addonToken}
              </code>
              <button
                onClick={handleCopyToken}
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                title="Kopiér /kot auth kommando til WoW"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-neutral-950" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Kopieret' : 'Kopiér'}</span>
              </button>
            </div>
            <p className="text-[10px] text-neutral-400 mt-1">
              Skriv <code className="text-amber-300">/kot auth {user.addonToken}</code> i WoW chatten.
            </p>
          </div>

          {/* 1-Click Cancellation Section */}
          <div className="pt-2 border-t border-neutral-800">
            {user.status === 'canceled' ? (
              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-center text-zinc-400 text-[11px]">
                ✓ Prøveperioden er opsagt. Du opkræves ikke.
              </div>
            ) : showConfirmCancel ? (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 space-y-2">
                <div className="flex items-center gap-1.5 text-rose-300 font-bold text-[11px]">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Sikker på du vil opsige?</span>
                </div>
                <p className="text-[10px] text-neutral-300 leading-relaxed">
                  Dit kort vil <strong>ikke</strong> blive opkrævet de 39 kr. Din adgang stopper ved udløb.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={handleCancel}
                    disabled={isCanceling}
                    className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] transition-colors cursor-pointer text-center"
                  >
                    {isCanceling ? 'Opsiger...' : 'Ja, opsig nu'}
                  </button>
                  <button
                    onClick={() => setShowConfirmCancel(false)}
                    className="flex-1 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium text-[11px] transition-colors cursor-pointer text-center"
                  >
                    Behold
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirmCancel(true)}
                className="w-full py-2 px-3 rounded-xl bg-neutral-950 hover:bg-rose-950/30 border border-neutral-800 hover:border-rose-500/40 text-neutral-400 hover:text-rose-300 text-[11px] font-semibold transition-all flex items-center justify-between cursor-pointer"
              >
                <span>Opsig prøveperiode (1 klik)</span>
                <span className="text-[10px] text-neutral-500">Uden gebyr</span>
              </button>
            )}
          </div>

          {/* Footer: Stripe link & Logout */}
          <div className="mt-3 pt-2 border-t border-neutral-800/60 flex items-center justify-between text-[11px] text-neutral-500">
            <span className="flex items-center gap-1 text-[10px]">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Stripe Sikret
            </span>
            <button
              onClick={() => {
                logout();
                setIsOpen(false);
              }}
              className="text-neutral-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>Log ud</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
