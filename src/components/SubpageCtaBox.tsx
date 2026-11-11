'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/utils/useAuth';
import { useLanguage, type Language } from '@/utils/i18n';
import {
  ShieldCheck,
  Check,
  Sparkles,
  Zap,
  Bot,
  Search,
  ArrowRight,
  Clock,
} from 'lucide-react';

interface SubpageCtaBoxProps {
  variant: 'raidbrain' | 'keep-or-toss' | 'flipradar';
}

const UI_TEXT = {
  trust_tos: {
    da: '100% Blizzard ToS Sikker',
    en: '100% Blizzard ToS Compliant',
    de: '100% Blizzard ToS-konform',
    fr: '100% conforme aux ToS Blizzard',
    es: '100% compatible con ToS de Blizzard',
  },
  trust_cancel: {
    da: 'Opsig med 1-klik på din profil',
    en: '1-click cancel in profile',
    de: '1-Klick-Kündigung im Profil',
    fr: 'Résiliation en 1 clic dans le profil',
    es: 'Cancela en 1 clic desde tu perfil',
  },
  trust_instant: {
    da: 'Øjeblikkelig aktivering',
    en: 'Instant activation',
    de: 'Sofortige Aktivierung',
    fr: 'Activation instantanée',
    es: 'Activación instantánea',
  },
  trial_header: {
    da: '24 Timers Prøveperiode',
    en: '24-Hour Free Trial',
    de: '24-Stunden Testphase',
    fr: 'Essai Gratuit 24h',
    es: 'Prueba Gratuita 24h',
  },
  price_zero: {
    da: '0 kr.',
    en: '€0',
    de: '0 €',
    fr: '0 €',
    es: '0 €',
  },
  first_24h: {
    da: 'første 24 timer',
    en: 'first 24 hours',
    de: 'erste 24 Stunden',
    fr: 'premières 24 heures',
    es: 'primeras 24 horas',
  },
  no_commitment: {
    da: 'Ingen binding',
    en: 'No commitment',
    de: 'Keine Mindestlaufzeit',
    fr: 'Sans engagement',
    es: 'Sin permanencia',
  },
  lbl_trial: {
    da: 'Prøveperiode:',
    en: 'Free trial:',
    de: 'Testphase:',
    fr: 'Période d\'essai :',
    es: 'Prueba gratuita:',
  },
  val_trial: {
    da: '24 timer gratis (0 kr.)',
    en: '24 hours free (€0)',
    de: '24 Stunden kostenlos (0 €)',
    fr: '24 heures gratuites (0 €)',
    es: '24 horas gratis (0 €)',
  },
  lbl_social: {
    da: 'Social rabat (IG/TikTok):',
    en: 'Social discount (IG/TikTok):',
    de: 'Social-Rabatt (IG/TikTok):',
    fr: 'Remise réseaux (IG/TikTok) :',
    es: 'Descuento social (IG/TikTok):',
  },
  val_social: {
    da: '-25% livstidsrabat',
    en: '-25% lifetime discount',
    de: '-25% lebenslanger Rabatt',
    fr: '-25% de remise à vie',
    es: '-25% descuento de por vida',
  },
  lbl_binding: {
    da: 'Binding:',
    en: 'Commitment:',
    de: 'Kündigungsfrist:',
    fr: 'Engagement :',
    es: 'Permanencia:',
  },
  val_binding: {
    da: '0 dage (1-klik afmeld)',
    en: '0 days (1-click cancel)',
    de: '0 Tage (1-Klick Kündigung)',
    fr: '0 jour (résiliation 1 clic)',
    es: '0 días (cancela con 1 clic)',
  },
  loading: {
    da: 'Opretter forbindelse til Stripe...',
    en: 'Connecting to Stripe...',
    de: 'Verbindung zu Stripe...',
    fr: 'Connexion à Stripe...',
    es: 'Conectando con Stripe...',
  },
  footer_assurance: {
    da: 'Sikker betaling via Stripe. Afmeld når som helst direkte via profilikonet øverst.',
    en: 'Secure payment via Stripe. Cancel anytime directly via the profile icon at the top.',
    de: 'Sichere Zahlung über Stripe. Jederzeit kündbar über das Profil-Icon oben.',
    fr: 'Paiement sécurisé via Stripe. Annulez à tout moment via l\'icône de profil en haut.',
    es: 'Pago seguro mediante Stripe. Cancela en cualquier momento desde tu perfil.',
  },
};

export default function SubpageCtaBox({ variant }: SubpageCtaBoxProps) {
  const { startTrial } = useAuth();
  const { lang, currency } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);

  const getText = (item: Record<Language, string>): string => {
    return item[lang] || item['en'];
  };

  // Configuration per tool variant
  const config = {
    raidbrain: {
      planId: 'raidbrain',
      accentColor: 'rose',
      borderClass: 'border-rose-500/30 hover:border-rose-500/50',
      badgeClass: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      gradientClass: 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400 text-white shadow-rose-500/25',
      icon: <Bot className="w-5 h-5 text-rose-400" />,
      badgeText: {
        da: 'RaidBrain AI Pro • 24t Gratis Prøveperiode',
        en: 'RaidBrain AI Pro • 24h Free Trial',
        de: 'RaidBrain AI Pro • 24h Kostenlose Testphase',
        fr: 'RaidBrain AI Pro • Essai Gratuit 24h',
        es: 'RaidBrain AI Pro • Prueba Gratuita 24h',
      }[lang] || 'RaidBrain AI Pro • 24h Free Trial',
      title: {
        da: 'Klar til at eliminere wipes i jeres raid?',
        en: 'Ready to eliminate wipes in your raids?',
        de: 'Bereit, Wipes in deinem Raid zu eliminieren?',
        fr: 'Prêt à éliminer les wipes de vos raids ?',
        es: '¿Listo para eliminar wipes en tus bandas?',
      }[lang] || 'Ready to eliminate wipes in your raids?',
      description: {
        da: 'Lås op for ubegrænset AI-analyse af jeres Warcraft Logs. Botten poster automatisk mekaniske fejl, manglende dispels, interrupts og taktiske modtræk direkte i Discord inden for 15 sekunder.',
        en: 'Unlock unlimited AI combat log analysis. The bot automatically posts mechanical errors, missing dispels, interrupts, and tactical counterplays in Discord within 15 seconds.',
        de: 'Schalte unbegrenzte KI-Analysen deiner Warcraft Logs frei. Der Bot postet mechanische Fehler, verpasste Dispels und Taktiken in unter 15 Sekunden auf Discord.',
        fr: 'Débloquez l\'analyse IA illimitée de vos Warcraft Logs. Le bot publie automatiquement les erreurs et tactiques sur Discord en moins de 15 secondes.',
        es: 'Desbloquea análisis de combate ilimitados con IA. El bot publica errores, disipaciones y tácticas en Discord en menos de 15 segundos.',
      }[lang] || 'Unlock unlimited AI combat log analysis in Discord.',
      bullets: {
        da: [
          'Automatisk wipe-forklaring i jeres Discord på under 15 sekunder',
          'Afslør mekaniske fejl, manglende interrupts og healer cooldowns',
          'Ubegrænset antal combat logs (WoW: Forever, Classic & Retail)',
          'Consumables, buff-food & enchants audit for hele raid rosteren',
        ],
        en: [
          'Automatic wipe debrief in Discord in under 15 seconds',
          'Pinpoint mechanical mistakes, missed interrupts & healer CDs',
          'Unlimited combat log debriefs (WoW: Forever, Classic & Retail)',
          'Consumables, food & enchant audit for the whole roster',
        ],
        de: [
          'Automatisches Wipe-Debrief auf Discord in unter 15 Sekunden',
          'Mechanische Fehler, verpasste Kicks & Heiler-CDs aufdecken',
          'Unbegrenzte Logs (WoW: Forever, Classic & Retail)',
          'Fläschchen- und Verzauberungs-Audit für den gesamten Kader',
        ],
        fr: [
          'Débriefing automatique des wipes sur Discord en moins de 15s',
          'Détectez les erreurs, interruptions manquées et cooldowns',
          'Logs illimités (WoW: Forever, Classic et Retail)',
          'Audit des consommables et enchantements pour tout le roster',
        ],
        es: [
          'Informe automático de wipes en Discord en menos de 15s',
          'Detecta errores mecánicos, cortes fallidos y CDs de sanadores',
          'Logs ilimitados (WoW: Forever, Classic y Retail)',
          'Auditoría de consumibles y encantamientos para toda la banda',
        ],
      }[lang] || [
        'Automatic wipe debrief in Discord in under 15 seconds',
        'Pinpoint mechanical mistakes, missed interrupts & healer CDs',
        'Unlimited combat log debriefs (WoW: Forever, Classic & Retail)',
      ],
      priceText: {
        da: '0 kr. i dag, derefter 55 kr./mdr.',
        en: '€0 today, then €6.99/mo',
        de: '0 € heute, danach 6,99 €/Monat',
        fr: '0 € aujourd\'hui, puis 6,99 €/mois',
        es: '0 € hoy, luego 6,99 €/mes',
      }[lang] || '€0 today, then €6.99/mo',
      ctaText: {
        da: 'Prøv RaidBrain Pro Gratis (0 kr.)',
        en: 'Try RaidBrain Pro Free (€0)',
        de: 'RaidBrain Pro kostenlos testen (0 €)',
        fr: 'Essayer RaidBrain Pro Gratuitement (0 €)',
        es: 'Probar RaidBrain Pro Gratis (0 €)',
      }[lang] || 'Try RaidBrain Pro Free (€0)',
      secondaryText: {
        da: 'Se alle guild pakker på Priser',
        en: 'View all guild plans on Pricing',
        de: 'Alle Gilden-Pakete bei Preisen ansehen',
        fr: 'Voir tous les packs guilde sur Tarifs',
        es: 'Ver todos los planes de hermandad en Precios',
      }[lang] || 'View all plans on Pricing',
    },
    'keep-or-toss': {
      planId: 'flipradar',
      accentColor: 'amber',
      borderClass: 'border-amber-500/30 hover:border-amber-500/50',
      badgeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      gradientClass: 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-neutral-950 font-black shadow-amber-500/25',
      icon: <Search className="w-5 h-5 text-amber-400" />,
      badgeText: {
        da: 'Keep or Toss™ Pro Nøgle • 24t Gratis Prøveperiode',
        en: 'Keep or Toss™ Pro Key • 24h Free Trial',
        de: 'Keep or Toss™ Pro Key • 24h Kostenlose Testphase',
        fr: 'Keep or Toss™ Clé Pro • Essai Gratuit 24h',
        es: 'Keep or Toss™ Clave Pro • Prueba Gratuita 24h',
      }[lang] || 'Keep or Toss™ Pro Key • 24h Free Trial',
      title: {
        da: 'Lås op for Live Auktionshus Priser Direkte i Spillet',
        en: 'Unlock Live Auction House Prices In-Game',
        de: 'Live-Auktionshaus-Preise direkt im Spiel freischalten',
        fr: 'Débloquez les Prix HDV en Direct dans le Jeu',
        es: 'Precios de Subasta en Vivo Directamente en el Juego',
      }[lang] || 'Unlock Live Auction House Prices In-Game',
      description: {
        da: 'Opgrader din Keep or Toss™ in-game addon med en officiel Pro nøgle. Få øjeblikkelige realtidspriser i item tooltips og auto-vendor junk uden risiko for at miste sjældne Classic+ opskrifter og BoE epics.',
        en: 'Upgrade your Keep or Toss™ in-game addon with an official Pro key. Get real-time AH prices in tooltips and auto-vendor junk without the risk of selling rare recipes or epics.',
        de: 'Hol dir den offiziellen Pro-Key für Keep or Toss™. Erhalte Echtzeit-AH-Preise in Tooltips und verkaufe Müll automatisch ohne Risiko für seltene Rezepte.',
        fr: 'Mettez à niveau votre addon Keep or Toss™ avec une clé Pro. Prix HDV en temps réel dans les infobulles et vente automatique d\'objets inutiles sans risque.',
        es: 'Mejora tu addon Keep or Toss™ con una clave Pro. Precios en tiempo real en descripciones y venta automática segura de objetos basura.',
      }[lang] || 'Upgrade your Keep or Toss™ in-game addon with an official Pro key.',
      bullets: {
        da: [
          'Real-time auktionshus kurser i tooltips uden at åbne browseren',
          'Smart Auto-Vendor funktion der renser taskerne med 1 klik',
          'Fuld database med samtlige ~100.000 items (WoW: Forever & Retail)',
          'Inkluderer også fuld adgang til FlipRadar™ Cross-Realm Arbitrage',
        ],
        en: [
          'Real-time AH market values in tooltips without alt-tabbing',
          'Smart Auto-Vendor feature cleans your bags with 1 click',
          'Full database covering ~100k items (WoW: Forever & Retail)',
          'Also includes complete access to FlipRadar™ Cross-Realm Arbitrage',
        ],
        de: [
          'Echtzeit-AH-Marktwerte in Tooltips ohne Alt-Tab',
          'Smarte Auto-Vendor Funktion leert deine Taschen mit 1 Klick',
          'Volle Datenbank mit ~100.000 Items (WoW: Forever & Retail)',
          'Enthält auch vollen Zugang zu FlipRadar™ Cross-Realm Arbitrage',
        ],
        fr: [
          'Valeurs de marché HDV en temps réel sans quitter le jeu',
          'Fonction Auto-Vendeur intelligente vidant vos sacs en 1 clic',
          'Base de données complète de ~100.000 objets',
          'Comprend l\'accès complet à FlipRadar™ Arbitrage Inter-Royaumes',
        ],
        es: [
          'Valores de subasta en tiempo real en el juego sin salir a Windows',
          'Función Auto-Venta inteligente que limpia tus bolsas con 1 clic',
          'Base de datos completa con ~100.000 objetos',
          'Incluye acceso completo a FlipRadar™ Arbitraje entre reinos',
        ],
      }[lang] || [
        'Real-time AH market values in tooltips without alt-tabbing',
        'Smart Auto-Vendor feature cleans your bags with 1 click',
        'Full database covering ~100k items (WoW: Forever & Retail)',
      ],
      priceText: {
        da: '0 kr. i dag, derefter 29 kr./mdr.',
        en: '€0 today, then €3.74/mo',
        de: '0 € heute, danach 3,74 €/Monat',
        fr: '0 € aujourd\'hui, puis 3,74 €/mois',
        es: '0 € hoy, luego 3,74 €/mes',
      }[lang] || '€0 today, then €3.74/mo',
      ctaText: {
        da: 'Hent Pro Nøgle Gratis (0 kr. i 24t)',
        en: 'Get Pro Key Free (24h Trial)',
        de: 'Pro-Key kostenlos sichern (24h Test)',
        fr: 'Obtenir Clé Pro Gratuitement (Essai 24h)',
        es: 'Obtener Clave Pro Gratis (Prueba 24h)',
      }[lang] || 'Get Pro Key Free (24h Trial)',
      secondaryText: {
        da: 'Se alle fordele på Priser',
        en: 'See all benefits on Pricing',
        de: 'Alle Vorteile bei Preisen ansehen',
        fr: 'Voir tous les avantages sur Tarifs',
        es: 'Ver todas las ventajas en Precios',
      }[lang] || 'See all benefits on Pricing',
    },
    flipradar: {
      planId: 'flipradar',
      accentColor: 'indigo',
      borderClass: 'border-indigo-500/30 hover:border-indigo-500/50',
      badgeClass: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      gradientClass: 'bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-400 hover:to-blue-400 text-white shadow-indigo-500/25',
      icon: <Zap className="w-5 h-5 text-indigo-400" />,
      badgeText: {
        da: 'FlipRadar™ Pro • 24t Gratis Prøveperiode',
        en: 'FlipRadar™ Pro • 24h Free Trial',
        de: 'FlipRadar™ Pro • 24h Kostenlose Testphase',
        fr: 'FlipRadar™ Pro • Essai Gratuit 24h',
        es: 'FlipRadar™ Pro • Prueba Gratuita 24h',
      }[lang] || 'FlipRadar™ Pro • 24h Free Trial',
      title: {
        da: 'Lås Op For Alle Live Arbitrage Handler & TSM Strenge',
        en: 'Unlock All Live Arbitrage Deals & TSM Strings',
        de: 'Alle Live-Arbitrage-Deals & TSM-Strings freischalten',
        fr: 'Débloquez Toutes les Bonnes Affaires & Chaînes TSM',
        es: 'Desbloquea Todas las Oportunidades y Cadenas TSM',
      }[lang] || 'Unlock All Live Arbitrage Deals & TSM Strings',
      description: {
        da: 'Fjern 15-minutters forsinkelsen og få adgang til alle 10+ låste guld-deals med +100.000g fortjeneste. Kopier færdige TSM sniper-strenge og flyt guld kvit og frit via din Warband Bank.',
        en: 'Remove the 15-minute price delay and unlock all 10+ hidden deals with 100k+ profit margins. Copy instant TSM sniper strings and transfer gold for free with your Warband Bank.',
        de: 'Entferne die 15-Minuten-Verzögerung und schalte alle 10+ geheimen Deals mit 100k+ Gewinn frei. Kopiere TSM-Strings und übertrage Gold gratis per Kriegsmeuten-Bank.',
        fr: 'Supprimez le délai de 15 minutes et accédez à plus de 10 offres secrètes avec plus de 100k de profit. Chaînes d\'import TSM en un clic.',
        es: 'Elimina el retraso de 15 minutos y accede a más de 10 ofertas secretas con más de 100k de ganancia. Copia cadenas de TSM con 1 clic.',
      }[lang] || 'Remove the 15-minute price delay and unlock all 10+ hidden deals.',
      bullets: {
        da: [
          'Fjern 15-minutters forsinkelse – se handler sekunder efter de listes',
          'Lås op for alle 10+ hemmelige handler med op til +5.500.000g profit',
          '1-Klik TradeSkillMaster (TSM) import-strenge til direkte sniping',
          'Inkluderer også Keep or Toss™ Pro Addon nøgle og realtime kurser',
        ],
        en: [
          'Zero delay live feed – see bargains seconds after they are posted',
          'Unlock all 10+ high-margin deals with up to +5,500,000g profit',
          '1-Click TSM import strings for instant in-game sniping',
          'Also includes Keep or Toss™ Pro in-game addon authentication key',
        ],
        de: [
          'Echtzeit-Feed ohne Verzögerung – Deals direkt nach dem Einstellen',
          'Alle 10+ Top-Deals mit bis zu +5.500.000g Gewinn freischalten',
          '1-Klick TSM-Import-Strings zum schnellen Snipen im Spiel',
          'Enthält auch den Keep or Toss™ Pro Addon-Schlüssel',
        ],
        fr: [
          'Flux en direct sans délai – découvrez les offres dès leur publication',
          'Débloquez les 10+ meilleures opportunités jusqu\'à +5.500.000g',
          'Chaînes d\'import TSM en 1 clic pour un achat instantané',
          'Comprend également la clé Pro pour l\'addon Keep or Toss™',
        ],
        es: [
          'Feed en tiempo real sin retardo – ve las gangas al segundo',
          'Desbloquea las 10+ mejores ofertas con hasta +5.500.000g de beneficio',
          'Cadenas de importación TSM con 1 clic para sniping inmediato',
          'También incluye la clave Pro del addon Keep or Toss™',
        ],
      }[lang] || [
        'Zero delay live feed – see bargains seconds after they are posted',
        'Unlock all 10+ high-margin deals with up to +5,500,000g profit',
        '1-Click TSM import strings for instant in-game sniping',
      ],
      priceText: {
        da: '0 kr. i dag, derefter 29 kr./mdr.',
        en: '€0 today, then €3.74/mo',
        de: '0 € heute, danach 3,74 €/Monat',
        fr: '0 € aujourd\'hui, puis 3,74 €/mois',
        es: '0 € hoy, luego 3,74 €/mes',
      }[lang] || '€0 today, then €3.74/mo',
      ctaText: {
        da: 'Lås Op For FlipRadar Pro (0 kr. i 24t)',
        en: 'Unlock FlipRadar Pro Free (24h Trial)',
        de: 'FlipRadar Pro kostenlos freischalten (24h Test)',
        fr: 'Débloquer FlipRadar Pro Gratuitement (Essai 24h)',
        es: 'Desbloquear FlipRadar Pro Gratis (Prueba 24h)',
      }[lang] || 'Unlock FlipRadar Pro Free (24h Trial)',
      secondaryText: {
        da: 'Se priser og pakker',
        en: 'View pricing & plans',
        de: 'Preise und Pakete ansehen',
        fr: 'Voir les tarifs et formules',
        es: 'Ver precios y planes',
      }[lang] || 'View pricing & plans',
    },
  }[variant];

  const handleStartTrial = async () => {
    setIsLoading(true);
    try {
      // Start instant local trial
      await startTrial(config.planId);

      // Create Stripe checkout session
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: config.planId,
          discountCode: typeof window !== 'undefined' ? localStorage.getItem('wow_ig_discount_code') : null,
        }),
      });

      const data = await res.json();
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }

      window.location.href = '/pricing';
    } catch (err) {
      console.error(err);
      window.location.href = '/pricing';
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`mt-12 rounded-3xl bg-gradient-to-br from-neutral-900/90 via-neutral-950 to-neutral-950 border ${config.borderClass} p-4 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden transition-all duration-300`}>
      {/* Background Ambient Glow */}
      <div className={`absolute -right-20 -top-20 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none ${
        variant === 'raidbrain' ? 'bg-rose-500' : variant === 'keep-or-toss' ? 'bg-amber-500' : 'bg-indigo-500'
      }`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column: Value Prop & Bullets */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${config.badgeClass}`}>
              {config.icon}
              <span>{config.badgeText}</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
            {config.title}
          </h3>

          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            {config.description}
          </p>

          {/* Bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {config.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                </div>
                <span className="text-xs sm:text-sm text-neutral-300 leading-snug">
                  {bullet}
                </span>
              </div>
            ))}
          </div>

          {/* Trust Guarantees */}
          <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{getText(UI_TEXT.trust_tos)}</span>
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{getText(UI_TEXT.trust_cancel)}</span>
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>{getText(UI_TEXT.trust_instant)}</span>
            </span>
          </div>
        </div>

        {/* Right Column: High-Converting Purchase / Trial Box */}
        <div className="lg:col-span-5">
          <div className="bg-neutral-950/90 border border-neutral-800 rounded-2xl p-4 sm:p-7 space-y-5 sm:space-y-6 shadow-xl relative backdrop-blur-xl">
            {/* Header / Price Callout */}
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                {getText(UI_TEXT.trial_header)}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-black text-white">
                  {getText(UI_TEXT.price_zero)}
                </span>
                <span className="text-neutral-400 text-xs sm:text-sm font-medium">
                  {getText(UI_TEXT.first_24h)}
                </span>
              </div>
              <p className="text-xs text-neutral-400 mt-1">
                {config.priceText} • {getText(UI_TEXT.no_commitment)}
              </p>
            </div>

            {/* Quick Summary Pill */}
            <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs text-neutral-300 space-y-2">
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>{getText(UI_TEXT.lbl_trial)}</span>
                <span className="font-bold text-emerald-400">{getText(UI_TEXT.val_trial)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>{getText(UI_TEXT.lbl_social)}</span>
                <span className="font-bold text-rose-400">{getText(UI_TEXT.val_social)}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>{getText(UI_TEXT.lbl_binding)}</span>
                <span className="font-bold text-neutral-200">{getText(UI_TEXT.val_binding)}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleStartTrial}
                disabled={isLoading}
                className={`w-full py-3.5 px-6 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${config.gradientClass} disabled:opacity-60`}
              >
                {isLoading ? (
                  <span>{getText(UI_TEXT.loading)}</span>
                ) : (
                  <>
                    <span>{config.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </>
                )}
              </button>

              <Link
                href="/pricing"
                className="w-full py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <span>{config.secondaryText}</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              </Link>
            </div>

            {/* Small Footer Assurance */}
            <p className="text-[11px] text-center text-neutral-500">
              {getText(UI_TEXT.footer_assurance)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
