'use client';

import React, { useState } from 'react';
import { SAMPLE_WIPE_DEBRIEF } from '@/data/raidLogs';
import { useLanguage } from '@/utils/i18n';
import { Bot, Skull, Zap, AlertTriangle, Shield, CheckCircle, ExternalLink } from 'lucide-react';

export default function RaidBrainDemo() {
  const [logUrl, setLogUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(true);
  const { t, lang } = useLanguage();

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setShowResult(true);
    }, 1500);
  };

  const labels = {
    en: {
      postWipeDebrief: 'Automatic Post-Wipe Debrief • Mythic Team 1',
      wipeTime: 'Wipe time',
      bossHealth: 'Boss remaining',
      pillar1: '1. Primary Wipe Cause',
      pillar2: '2. Avoidable Damage & Deaths',
      pillar3: '3. Solution for Next Pull',
      aiFootnote: 'Powered by Cloud AI Pipeline',
      fullReplay: 'View full combat replay on wow.guud.games ➔',
      inHazard: 's in',
    },
    de: {
      postWipeDebrief: 'Automatisches Post-Wipe Debrief • Mythisch Team 1',
      wipeTime: 'Wipe-Zeit',
      bossHealth: 'Boss verbleibend',
      pillar1: '1. Hauptursache des Wipes',
      pillar2: '2. Vermeidbare Tode & Schaden',
      pillar3: '3. Lösung für den nächsten Pull',
      aiFootnote: 'Betrieben durch Cloud KI Pipeline',
      fullReplay: 'Vollständiges Combat-Replay auf wow.guud.games ➔',
      inHazard: 's in',
    },
    fr: {
      postWipeDebrief: 'Débriefing automatique post-wipe • Équipe Mythique 1',
      wipeTime: 'Temps du wipe',
      bossHealth: 'Boss restant',
      pillar1: '1. Cause principale du wipe',
      pillar2: '2. Dégâts et morts évitables',
      pillar3: '3. Solution pour le prochain pull',
      aiFootnote: 'Propulsé par le pipeline Cloud IA',
      fullReplay: 'Voir le replay complet sur wow.guud.games ➔',
      inHazard: 's dans',
    },
    es: {
      postWipeDebrief: 'Resumen automático post-wipe • Equipo Mítico 1',
      wipeTime: 'Tiempo de wipe',
      bossHealth: 'Jefe restante',
      pillar1: '1. Causa principal del wipe',
      pillar2: '2. Daño y muertes evitables',
      pillar3: '3. Solución para el siguiente pull',
      aiFootnote: 'Impulsado por el pipeline de IA en la nube',
      fullReplay: 'Ver repetición completa en wow.guud.games ➔',
      inHazard: 's en',
    },
    da: {
      postWipeDebrief: 'Automatisk Post-Wipe Debrief • Mythic Hold 1',
      wipeTime: 'Wipe tid',
      bossHealth: 'Boss tilbage',
      pillar1: '1. Hovedårsag til Wipe',
      pillar2: '2. Undgåelige Dødsfald',
      pillar3: '3. Løsning Næste Pull',
      aiFootnote: 'Drevet af Cloud AI Pipeline',
      fullReplay: 'Se fuldt combat-replay på wow.guud.games ➔',
      inHazard: 's i',
    },
  }[lang] || {
    postWipeDebrief: 'Automatic Post-Wipe Debrief • Mythic Team 1',
    wipeTime: 'Wipe time',
    bossHealth: 'Boss remaining',
    pillar1: '1. Primary Wipe Cause',
    pillar2: '2. Avoidable Damage & Deaths',
    pillar3: '3. Solution for Next Pull',
    aiFootnote: 'Powered by Cloud AI Pipeline',
    fullReplay: 'View full combat replay on wow.guud.games ➔',
    inHazard: 's in',
  };

  return (
    <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm uppercase tracking-wider mb-1">
            <Bot className="w-4 h-4" />
            <span>{t('rb_subtitle')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{t('rb_title')}</h2>
          <p className="text-neutral-400 text-sm mt-1">
            {t('rb_desc')}
          </p>
        </div>

        <button
          onClick={() => alert('Discord Bot link: Add RaidBrain to your guild server for automated wipe debriefs.')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-[#5865F2]/20 shrink-0 self-start sm:self-auto cursor-pointer"
        >
          <span>{t('rb_add_discord')}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Input box */}
      <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={logUrl}
          onChange={(e) => setLogUrl(e.target.value)}
          placeholder={t('rb_log_ph')}
          className="flex-1 bg-neutral-950/80 border border-neutral-700/80 rounded-xl px-4 py-3 text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500/80 focus:ring-1 focus:ring-rose-500/50 text-sm"
        />
        <button
          type="submit"
          disabled={analyzing}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-sm transition-all shadow-md shadow-rose-600/20 disabled:opacity-50 shrink-0 cursor-pointer"
        >
          {analyzing ? t('rb_btn_analyzing') : t('rb_btn_analyze')}
        </button>
      </form>

      {/* Discord Message Card Simulation */}
      {showResult && (
        <div className="bg-[#1E1F22] border border-[#2B2D31] rounded-xl p-5 sm:p-6 text-sm font-sans shadow-xl">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-[#2B2D31] pb-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-white text-lg font-bold shadow-md">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base">RaidBrain AI</span>
                <span className="px-1.5 py-0.5 rounded bg-[#5865F2] text-[10px] text-white font-bold uppercase tracking-wider">BOT</span>
                <span className="text-xs text-neutral-400">21:44</span>
              </div>
              <span className="text-xs text-neutral-400">{labels.postWipeDebrief}</span>
            </div>
          </div>

          {/* Wipe Metadata Banner */}
          <div className="p-3 rounded-lg bg-[#2B2D31] mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Skull className="w-4 h-4 text-rose-400" />
              <strong className="text-white text-sm">{SAMPLE_WIPE_DEBRIEF.encounterName}</strong>
            </div>
            <div className="flex items-center gap-4 text-neutral-300">
              <span>{labels.wipeTime}: <strong>04:08</strong></span>
              <span>{labels.bossHealth}: <strong className="text-rose-400 font-bold">{SAMPLE_WIPE_DEBRIEF.bossHealthPercent}%</strong></span>
            </div>
          </div>

          {/* AI Summary */}
          <p className="text-neutral-200 text-sm leading-relaxed mb-4">
            {SAMPLE_WIPE_DEBRIEF.aiDebriefSummary}
          </p>

          {/* 3 Pillars of Debrief */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-4">
            {/* 1. Primary Cause */}
            <div className="bg-[#2B2D31]/70 border border-rose-500/30 rounded-lg p-3.5">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-xs mb-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{labels.pillar1}</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {SAMPLE_WIPE_DEBRIEF.primaryCause}
              </p>
            </div>

            {/* 2. Avoidable Damage */}
            <div className="bg-[#2B2D31]/70 border border-amber-500/30 rounded-lg p-3.5">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs mb-1.5">
                <Zap className="w-4 h-4 shrink-0" />
                <span>{labels.pillar2}</span>
              </div>
              <div className="space-y-1.5 text-xs text-neutral-300">
                {SAMPLE_WIPE_DEBRIEF.avoidableDeaths.map((d, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span style={{ color: d.classColor }} className="font-semibold">{d.playerName}</span>
                    <span className="text-neutral-400">{d.secondsInHazard}{labels.inHazard} {d.ability}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Key Win Condition */}
            <div className="bg-[#2B2D31]/70 border border-emerald-500/30 rounded-lg p-3.5">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs mb-1.5">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{labels.pillar3}</span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {SAMPLE_WIPE_DEBRIEF.keyWinCondition}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-neutral-500 border-t border-[#2B2D31] pt-3">
            <span>{labels.aiFootnote}</span>
            <span className="text-rose-400 font-semibold cursor-pointer hover:underline">{labels.fullReplay}</span>
          </div>
        </div>
      )}
    </div>
  );
}
