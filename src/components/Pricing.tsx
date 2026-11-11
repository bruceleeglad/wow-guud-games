'use client';

import React, { useState, useEffect } from 'react';
import InstagramIcon from './InstagramIcon';
import { useLanguage, type Language } from '@/utils/i18n';
import { useAuth } from '@/utils/useAuth';
import { Check, Sparkles, Zap, Shield, Crown, Tag } from 'lucide-react';

interface Props {
  onOpenDiscountModal?: () => void;
}

interface PlanConfig {
  id: string;
  name: string;
  badge: Record<Language, string>;
  originalPrice: Record<Language, string>;
  discountedPrice: Record<Language, string>;
  period: Record<Language, string>;
  usd: string;
  desc: Record<Language, string>;
  features: Record<Language, string[]>;
  cta: Record<Language, string>;
  popular: boolean;
  color: string;
}

const PLANS_DATA: PlanConfig[] = [
  {
    id: 'flipradar',
    name: 'FlipRadar Pro',
    badge: {
      en: 'Gold Masters',
      de: 'Gold-Meister',
      fr: 'Maîtres de l\'Or',
      es: 'Maestros del Oro',
      da: 'Gold Masters',
    },
    originalPrice: {
      en: '€4.99',
      de: '€4.99',
      fr: '€4.99',
      es: '€4.99',
      da: '39 kr',
    },
    discountedPrice: {
      en: '€3.74',
      de: '€3.74',
      fr: '€3.74',
      es: '€3.74',
      da: '29 kr',
    },
    period: {
      en: '/ mo',
      de: '/ Monat',
      fr: '/ mois',
      es: '/ mes',
      da: '/ mdr',
    },
    usd: '$4.99/mo',
    desc: {
      en: 'For goldmakers and auction house snipers on WoW: Forever and Retail.',
      de: 'Für Goldmacher und Auktionshaus-Sniper auf WoW: Forever und Retail.',
      fr: 'Pour les fabricants d\'or et snipers d\'hôtel des ventes sur WoW: Forever et Retail.',
      es: 'Para comerciantes y snipers de subastas en WoW: Forever y Retail.',
      da: 'For guldmagere og auction house snipers på WoW: Forever og Retail.',
    },
    features: {
      en: [
        'Live Cross-Realm Arbitrage Scanner (EU & US)',
        'Real-time Warband Bank snipe alerts',
        'Unlimited Keep or Toss™ item lookups',
        'Historical price & volume charts',
        'Export to TSM / Auctionator import strings',
      ],
      de: [
        'Live Cross-Realm Arbitrage Scanner (EU & US)',
        'Echtzeit-Alerts für Kriegsmeuten-Bank Snipes',
        'Unbegrenzte Keep or Toss™ Gegenstands-Abfragen',
        'Historische Preis- und Nachfrage-Graphen',
        'Export als TSM / Auctionator Import-Strings',
      ],
      fr: [
        'Scanner d\'arbitrage inter-royaumes en direct (EU & US)',
        'Alertes de snipes Banque de Bataillon en temps réel',
        'Recherches d\'objets Keep or Toss™ illimitées',
        'Graphiques historiques de prix et volumes',
        'Export de chaînes d\'import TSM / Auctionator',
      ],
      es: [
        'Escáner de arbitraje entre reinos en vivo (EU & US)',
        'Alertas en tiempo real de Banca de Tropa',
        'Búsquedas ilimitadas en Keep or Toss™',
        'Gráficos históricos de precios y volumen',
        'Exportación a cadenas de importación de TSM / Auctionator',
      ],
      da: [
        'Live Cross-Realm Arbitrage Scanner (EU & US)',
        'Warband-bank snipe alerts i realtid',
        'Ubegrænset Keep or Toss™ opslag',
        'Historisk pris- og efterspørgselsgraf',
        'Eksport til TSM / Auctionator importstrenge',
      ],
    },
    cta: {
      en: 'Start 24-Hour Free Trial',
      de: '24 Stunden kostenlos testen',
      fr: 'Essai gratuit de 24 heures',
      es: 'Iniciar prueba de 24 horas',
      da: 'Start 24 timers prøveperiode',
    },
    popular: false,
    color: 'indigo',
  },
  {
    id: 'bundle',
    name: 'Champion All-Access',
    badge: {
      en: 'Most Popular',
      de: 'Am beliebtesten',
      fr: 'Le Plus Populaire',
      es: 'Más Popular',
      da: 'Mest Populære',
    },
    originalPrice: {
      en: '€8.99',
      de: '€8.99',
      fr: '€8.99',
      es: '€8.99',
      da: '69 kr',
    },
    discountedPrice: {
      en: '€6.74',
      de: '€6.74',
      fr: '€6.74',
      es: '€6.74',
      da: '51 kr',
    },
    period: {
      en: '/ mo',
      de: '/ Monat',
      fr: '/ mois',
      es: '/ mes',
      da: '/ mdr',
    },
    usd: '$9.99/mo',
    desc: {
      en: 'Complete bundle: Both gold arbitrage and AI Raid Leader in one subscription.',
      de: 'Komplettpaket: Gold-Arbitrage und KI Raid-Leader in einem Abonnement.',
      fr: 'Pack complet : Arbitrage d\'or et Raid Leader IA en un seul abonnement.',
      es: 'Paquete completo: Arbitraje de oro y Raid Leader IA en una suscripción.',
      da: 'Komplet pakke: Både guld-arbitrage og AI Raid Leader i ét abonnement.',
    },
    features: {
      en: [
        'Everything in FlipRadar Pro (Unlimited gold scanner)',
        'Everything in RaidBrain Guild (Up to 3 Discord servers)',
        'AI Wipe Debrief in under 15 seconds',
        'Priority Cloud Compute queue on raid reset days',
        'Exclusive Discord VIP role & early feature access',
      ],
      de: [
        'Alles aus FlipRadar Pro (Unbegrenzter Gold-Scanner)',
        'Alles aus RaidBrain Guild (Bis zu 3 Discord-Server)',
        'KI Wipe-Debrief in unter 15 Sekunden',
        'Priorisierte Cloud-Warteschlange am Raid-Reset (Mittwoch)',
        'Exklusive Discord VIP-Rolle & früher Zugriff auf neue Tools',
      ],
      fr: [
        'Tout de FlipRadar Pro (Scanner d\'or illimité)',
        'Tout de RaidBrain Guild (Jusqu\'à 3 serveurs Discord)',
        'Débriefing IA de wipe en moins de 15 secondes',
        'File d\'attente prioritaire le jour de réinitialisation des raids',
        'Rôle VIP Discord exclusif & accès anticipé aux nouveaux outils',
      ],
      es: [
        'Todo lo de FlipRadar Pro (Escáner de oro ilimitado)',
        'Todo lo de RaidBrain Guild (Hasta 3 servidores de Discord)',
        'Análisis de wipes con IA en menos de 15 segundos',
        'Cola prioritaria en la nube los días de reinicio de raid',
        'Rol VIP exclusivo en Discord y acceso anticipado',
      ],
      da: [
        'Alt i FlipRadar Pro (Ubegrænset guldscanner)',
        'Alt i RaidBrain Guild (Op til 3 Discord servere)',
        'AI Wipe Debrief på under 15 sekunder',
        'Prioriteret Cloud Compute kø ved raid-reset (onsdag)',
        'Eksklusiv Discord VIP rolle & tidlig adgang til nye værktøjer',
      ],
    },
    cta: {
      en: 'Get Champion All-Access',
      de: 'Champion-Zugang sichern',
      fr: 'Obtenir l\'Accès Champion',
      es: 'Obtener Acceso Champion',
      da: 'Få Champion Adgang Nu',
    },
    popular: true,
    color: 'amber',
  },
  {
    id: 'raidbrain',
    name: 'RaidBrain Guild',
    badge: {
      en: 'Raid Leaders',
      de: 'Raidleiter',
      fr: 'Chefs de Raid',
      es: 'Líderes de Raid',
      da: 'Raid Leaders',
    },
    originalPrice: {
      en: '€6.99',
      de: '€6.99',
      fr: '€6.99',
      es: '€6.99',
      da: '55 kr',
    },
    discountedPrice: {
      en: '€5.24',
      de: '€5.24',
      fr: '€5.24',
      es: '€5.24',
      da: '41 kr',
    },
    period: {
      en: '/ mo',
      de: '/ Monat',
      fr: '/ mois',
      es: '/ mes',
      da: '/ mdr',
    },
    usd: '$7.99/mo',
    desc: {
      en: 'For guild leaders and raid officers who want to eliminate stupid wipes.',
      de: 'Für Gildenleiter und Raid-Offiziere, die unnötige Wipes beenden wollen.',
      fr: 'Pour les maîtres de guilde et officiers voulant éliminer les wipes inutiles.',
      es: 'Para líderes de hermandad y oficiales que quieren evitar wipes absurdos.',
      da: 'For guild leaders og raid officers, der vil stoppe meningsløse wipes.',
    },
    features: {
      en: [
        'Official Discord Bot for your guild server',
        'Automatic Warcraft Logs analysis after wipes',
        'Top 3 wipe root-causes delivered in under 15 seconds',
        'Consumable & Enchants audit for the full raid roster',
        'Handles up to 40-man raids (Classic & Forever)',
      ],
      de: [
        'Offizieller Discord Bot für deinen Gilden-Server',
        'Automatische Warcraft Logs Analyse nach Wipes',
        'Top 3 Wipe-Ursachen in unter 15 Sekunden serviert',
        'Fläschchen, Buff-Food & Verzauberungs-Audit für den Raid',
        'Unterstützt bis zu 40-Spieler-Raids (Classic & Forever)',
      ],
      fr: [
        'Bot Discord officiel pour votre serveur de guilde',
        'Analyse automatique de Warcraft Logs après les wipes',
        'Top 3 des causes du wipe livrées en moins de 15 secondes',
        'Audit des consommables et enchantements pour tout le roster',
        'Gère les raids jusqu\'à 40 joueurs (Classic & Forever)',
      ],
      es: [
        'Bot oficial de Discord para el servidor de tu hermandad',
        'Análisis automático de Warcraft Logs tras cada wipe',
        'Top 3 causas de wipe entregadas en menos de 15 segundos',
        'Auditoría de consumibles y encantamientos de toda la banda',
        'Soporta bandas de hasta 40 jugadores (Classic y Forever)',
      ],
      da: [
        'Officiel Discord Bot til jeres guild-server',
        'Automatisk Warcraft Logs analyse efter wipes',
        'Top 3 wipe-årsager serveret på under 15 sekunder',
        'Consumable & Enchants audit for hele raid rosteren',
        'Håndterer op til 40-mands raids (Classic & Forever)',
      ],
    },
    cta: {
      en: 'Add to Discord Server',
      de: 'Zu Discord Server hinzufügen',
      fr: 'Ajouter au Serveur Discord',
      es: 'Añadir a Servidor de Discord',
      da: 'Tilføj til Discord Server',
    },
    popular: false,
    color: 'rose',
  },
];

export default function Pricing({ onOpenDiscountModal }: Props) {
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
  const { lang, t } = useLanguage();
  const { startTrial } = useAuth();

  useEffect(() => {
    const code = localStorage.getItem('wow_ig_discount_code');
    if (code) {
      setActiveCode(code);
    }
  }, []);

  const handleCheckout = async (planId: string) => {
    setLoadingPlanId(planId);
    if (planId === 'flipradar') {
      try {
        await startTrial('flipradar');
      } catch (e) {
        console.error(e);
      }
    }
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId,
          discountCode: activeCode,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || 'Kunne ikke oprette Stripe Checkout session');
      }

      window.location.href = data.url;
    } catch (err: any) {
      alert(`Fejl ved opstart af betaling: ${err.message}`);
      setLoadingPlanId(null);
    }
  };

  const loadingText = {
    en: 'Connecting to secure Stripe checkout...',
    de: 'Verbindung zu sicherem Stripe-Checkout wird hergestellt...',
    fr: 'Connexion sécurisée à Stripe en cours...',
    es: 'Conectando con pago seguro de Stripe...',
    da: 'Opretter sikker Stripe forbindelse...',
  }[lang] || 'Connecting to Stripe...';

  const couponActiveText = {
    en: '25% discount applied with code',
    de: '25% Rabatt angewendet mit Code',
    fr: '25% de remise appliquée avec le code',
    es: '25% de descuento aplicado con el código',
    da: '25% rabat er fratrukket alle priser med koden',
  }[lang] || '25% discount applied';

  const couponTagText = {
    en: '-25% Applied',
    de: '-25% Angewendet',
    fr: '-25% Appliqué',
    es: '-25% Aplicado',
    da: '-25% Anvendt',
  }[lang] || '-25%';

  return (
    <section id="pricing" className="py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('pricing_badge')}</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t('pricing_title')}
        </h2>
        <p className="text-neutral-400 text-base mt-2">
          {t('pricing_desc')}
        </p>
      </div>

      {/* Instagram / TikTok Viral Discount Banner */}
      <div className="max-w-3xl mx-auto mb-10">
        {activeCode ? (
          <div className="bg-emerald-950/40 border border-emerald-500/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-lg shadow-emerald-500/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-400">
                  {t('pricing_active_coupon')}
                </span>
                <p className="text-sm font-semibold text-white">
                  {couponActiveText} <code className="text-amber-400 font-mono font-bold">{activeCode}</code>
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-neutral-950 font-bold text-xs shrink-0">
              {couponTagText}
            </span>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-rose-950/30 via-purple-950/20 to-amber-950/30 border border-rose-500/30 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shrink-0">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs uppercase font-extrabold tracking-wider text-rose-400">
                  {t('pricing_viral_badge')}
                </span>
                <p className="text-sm font-semibold text-white">
                  {t('pricing_viral_desc')}
                </p>
              </div>
            </div>
            <button
              onClick={onOpenDiscountModal}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-rose-500/20 shrink-0 cursor-pointer"
            >
              {t('pricing_viral_btn')}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PLANS_DATA.map((plan) => {
          const isAmber = plan.popular;
          const original = plan.originalPrice[lang] || plan.originalPrice.en;
          const discounted = plan.discountedPrice[lang] || plan.discountedPrice.en;
          const displayPrice = activeCode ? discounted : original;
          const period = plan.period[lang] || plan.period.en;
          const desc = plan.desc[lang] || plan.desc.en;
          const badge = plan.badge[lang] || plan.badge.en;
          const cta = plan.cta[lang] || plan.cta.en;
          const features = plan.features[lang] || plan.features.en;
          const isLoading = loadingPlanId === plan.id;

          return (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                isAmber
                  ? 'bg-gradient-to-b from-amber-950/40 via-neutral-900 to-neutral-900 border-2 border-amber-500/60 shadow-2xl shadow-amber-500/10 scale-100 lg:-translate-y-2'
                  : 'bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {isAmber && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-extrabold text-xs uppercase tracking-wider shadow-md">
                  {badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  {!isAmber && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-400">
                      {badge}
                    </span>
                  )}
                </div>
                <p className="text-neutral-400 text-sm mb-6 min-h-[40px]">{desc}</p>

                <div className="flex items-baseline gap-2 mb-6">
                  {activeCode ? (
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-amber-400">{discounted}</span>
                      <span className="text-lg line-through text-neutral-500 font-semibold">{original}</span>
                    </div>
                  ) : (
                    <span className="text-4xl font-black text-white">{original}</span>
                  )}
                  <span className="text-neutral-400 text-sm font-medium">{period}</span>
                  <span className="text-neutral-500 text-xs">({plan.usd})</span>
                </div>

                <div className="border-t border-neutral-800 pt-6 mb-8 space-y-3">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-neutral-300">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isAmber ? 'text-amber-400' : 'text-emerald-400'
                        }`}
                      />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={isLoading}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 cursor-pointer ${
                    isAmber
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 shadow-amber-500/25'
                      : 'bg-neutral-800 hover:bg-neutral-700 text-white'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>{loadingText}</span>
                    </>
                  ) : (
                    <>
                      {isAmber && <Crown className="w-4 h-4" />}
                      <span>{cta}</span>
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] text-neutral-500 mt-2.5">
                  {t('pricing_security')}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
