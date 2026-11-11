'use client';

import React, { useState, useEffect } from 'react';
import InstagramIcon from './InstagramIcon';
import TikTokIcon from './TikTokIcon';
import { useLanguage, type Language } from '@/utils/i18n';
import {
  X,
  CheckCircle2,
  Copy,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  Flame,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onApplyDiscount?: (code: string) => void;
}

const MODAL_STRINGS: Record<Language, {
  badge: string;
  title: string;
  desc: string;
  tab_ig: string;
  tab_tt: string;
  ig_step1_title: string;
  ig_step1_desc: string;
  ig_step2_title: string;
  ig_step2_desc: string;
  tt_step1_title: string;
  tt_step1_desc: string;
  tt_step2_title: string;
  tt_step2_desc: string;
  ig_label: string;
  ig_ph: string;
  tt_label: string;
  tt_ph: string;
  btn_verify: string;
  btn_verifying: string;
  success_title: string;
  success_desc: string;
  copied: string;
  copy: string;
  btn_go_pricing: string;
  footer_api: string;
  footer_valid: string;
  err_ig: string;
  err_tt: string;
}> = {
  en: {
    badge: 'Viral Social Rewards',
    title: 'Get 25% Off Everything',
    desc: 'Share with your network on Instagram Story or TikTok, and instantly unlock 25% off all plans.',
    tab_ig: 'Instagram Story',
    tab_tt: 'TikTok Video',
    ig_step1_title: 'Post an Instagram Story',
    ig_step1_desc: 'Show a Keep or Toss lookup or FlipRadar snipe and tag @guudgames.',
    ig_step2_title: 'Enter your handle',
    ig_step2_desc: 'Our Story Webhook validates the post and unlocks your discount immediately.',
    tt_step1_title: 'Upload a TikTok video',
    tt_step1_desc: 'Show your AH flips, gold profits, or wipe clips with @guudgames or #wowforever.',
    tt_step2_title: 'Paste video link',
    tt_step2_desc: 'Our automated TikTok oEmbed scanner verifies your clip in under 1 second.',
    ig_label: 'Your Instagram Handle',
    ig_ph: 'your_instagram_handle',
    tt_label: 'Link to your TikTok Video',
    tt_ph: 'https://www.tiktok.com/@user/video/...',
    btn_verify: 'Verify & Unlock 25% Discount',
    btn_verifying: 'Checking post via API...',
    success_title: 'Post Verified! 🎉',
    success_desc: 'Thank you for sharing! Your personal 25% discount code is now active:',
    copied: 'Copied!',
    copy: 'Copy',
    btn_go_pricing: 'View Pricing & Use Discount',
    footer_api: 'Meta & TikTok API Validated',
    footer_valid: 'Valid for 48 hours',
    err_ig: 'Please enter your Instagram handle',
    err_tt: 'Please enter the link to your TikTok video',
  },
  de: {
    badge: 'Virale Social Rewards',
    title: '25% Rabatt auf alles erhalten',
    desc: 'Teile mit deinem Netzwerk auf Instagram Story oder TikTok und schalte sofort 25% Rabatt frei.',
    tab_ig: 'Instagram Story',
    tab_tt: 'TikTok Video',
    ig_step1_title: 'Teile eine Instagram Story',
    ig_step1_desc: 'Zeige ein Keep or Toss Item oder FlipRadar Gold-Snipe und markiere @guudgames.',
    ig_step2_title: 'Benutzernamen eingeben',
    ig_step2_desc: 'Unser Webhook bestätigt die Story und schaltet den Rabatt sofort frei.',
    tt_step1_title: 'TikTok Video hochladen',
    tt_step1_desc: 'Zeige AH-Flips, Goldgewinne oder Raid-Reaktionen mit @guudgames oder #wowforever.',
    tt_step2_title: 'Video-Link einfügen',
    tt_step2_desc: 'Unser automatischer oEmbed Scanner verifiziert das Video in unter 1 Sekunde.',
    ig_label: 'Dein Instagram Benutzername',
    ig_ph: 'dein_instagram_handle',
    tt_label: 'Link zu deinem TikTok Video',
    tt_ph: 'https://www.tiktok.com/@user/video/...',
    btn_verify: 'Verifizieren & 25% Rabatt sichern',
    btn_verifying: 'Prüfe Beitrag via API...',
    success_title: 'Beitrag Bestätigt! 🎉',
    success_desc: 'Vielen Dank fürs Teilen! Dein persönlicher 25% Rabattcode ist jetzt aktiv:',
    copied: 'Kopiert!',
    copy: 'Kopieren',
    btn_go_pricing: 'Zu den Preisen & Rabatt nutzen',
    footer_api: 'Meta & TikTok API Validiert',
    footer_valid: 'Gültig für 48 Stunden',
    err_ig: 'Bitte gib deinen Instagram-Benutzernamen ein',
    err_tt: 'Bitte gib den Link zu deinem TikTok-Video ein',
  },
  fr: {
    badge: 'Récompenses Virales',
    title: 'Obtenez 25% de Réduction sur Tout',
    desc: 'Partagez avec votre réseau sur Instagram Story ou TikTok et débloquez instantanément 25% de remise.',
    tab_ig: 'Instagram Story',
    tab_tt: 'Vidéo TikTok',
    ig_step1_title: 'Partagez une Story Instagram',
    ig_step1_desc: 'Montrez une recherche Keep or Toss ou un snipe FlipRadar et taguez @guudgames.',
    ig_step2_title: 'Entrez votre nom d\'utilisateur',
    ig_step2_desc: 'Notre Webhook vérifie la Story et débloque immédiatement votre réduction.',
    tt_step1_title: 'Publiez une vidéo TikTok',
    tt_step1_desc: 'Montrez vos flips d\'or ou vos réactions de raid avec @guudgames ou #wowforever.',
    tt_step2_title: 'Collez le lien de la vidéo',
    tt_step2_desc: 'Notre scanner oEmbed vérifie la vidéo en moins d\'une seconde.',
    ig_label: 'Votre identifiant Instagram',
    ig_ph: 'votre_nom_instagram',
    tt_label: 'Lien de votre vidéo TikTok',
    tt_ph: 'https://www.tiktok.com/@user/video/...',
    btn_verify: 'Vérifier & Débloquer 25% de Réduction',
    btn_verifying: 'Vérification de la publication...',
    success_title: 'Publication Validée ! 🎉',
    success_desc: 'Merci pour le partage ! Votre code de réduction de 25% est désormais actif :',
    copied: 'Copié !',
    copy: 'Copier',
    btn_go_pricing: 'Voir les Tarifs & Appliquer',
    footer_api: 'Validé par API Meta & TikTok',
    footer_valid: 'Valable pendant 48 heures',
    err_ig: 'Veuillez renseigner votre identifiant Instagram',
    err_tt: 'Veuillez renseigner le lien de votre vidéo TikTok',
  },
  es: {
    badge: 'Recompensas Sociales Virales',
    title: 'Obtén un 25% de Descuento en Todo',
    desc: 'Comparte con tu comunidad en Instagram Story o TikTok y desbloquea al instante un 25% de descuento.',
    tab_ig: 'Instagram Story',
    tab_tt: 'Vídeo de TikTok',
    ig_step1_title: 'Comparte una Story de Instagram',
    ig_step1_desc: 'Muestra una consulta de Keep or Toss o un snipe de FlipRadar y etiqueta a @guudgames.',
    ig_step2_title: 'Escribe tu usuario',
    ig_step2_desc: 'Nuestro webhook valida la publicación y desbloquea el descuento de inmediato.',
    tt_step1_title: 'Publica un vídeo en TikTok',
    tt_step1_desc: 'Muestra tus ganancias de oro o clips de raid con @guudgames o #wowforever.',
    tt_step2_title: 'Pega el enlace del vídeo',
    tt_step2_desc: 'Nuestro escáner oEmbed verifica el vídeo en menos de 1 segundo.',
    ig_label: 'Tu usuario de Instagram',
    ig_ph: 'tu_usuario_instagram',
    tt_label: 'Enlace de tu vídeo de TikTok',
    tt_ph: 'https://www.tiktok.com/@user/video/...',
    btn_verify: 'Verificar y Desbloquear 25% Descuento',
    btn_verifying: 'Comprobando publicación...',
    success_title: '¡Publicación Verificada! 🎉',
    success_desc: '¡Gracias por compartir! Tu código de descuento del 25% ya está activo:',
    copied: '¡Copiado!',
    copy: 'Copiar',
    btn_go_pricing: 'Ver Precios y Usar Descuento',
    footer_api: 'Validado por API de Meta y TikTok',
    footer_valid: 'Válido durante 48 horas',
    err_ig: 'Por favor, escribe tu nombre de usuario de Instagram',
    err_tt: 'Por favor, introduce el enlace a tu vídeo de TikTok',
  },
  da: {
    badge: 'Viral Social Rewards',
    title: 'Få 25% Rabat på Alt',
    desc: 'Del med dit netværk på Instagram Story eller TikTok, og lås øjeblikkeligt op for 25% rabat på alle abonnementer.',
    tab_ig: 'Instagram Story',
    tab_tt: 'TikTok Video',
    ig_step1_title: 'Del en Instagram Story',
    ig_step1_desc: 'Vis et Keep or Toss opslag eller FlipRadar guld-snipe og tag @guudgames.',
    ig_step2_title: 'Indtast dit brugernavn',
    ig_step2_desc: 'Vores Story Webhook bekræfter opslaget og låser rabatten op med det samme.',
    tt_step1_title: 'Læg en TikTok video op',
    tt_step1_desc: 'Vis dine AH flips, guld-profitter eller wipe-reaktioner med @guudgames eller #wowforever i teksten.',
    tt_step2_title: 'Indsæt videoens link',
    tt_step2_desc: 'Vores automatiske TikTok oEmbed scanner bekræfter videoen på under 1 sekund.',
    ig_label: 'Dit Instagram Brugernavn',
    ig_ph: 'dit_instagram_handle',
    tt_label: 'Link til din TikTok Video',
    tt_ph: 'https://www.tiktok.com/@bruger/video/...',
    btn_verify: 'Verificer & Lås 25% Rabat Op',
    btn_verifying: 'Tjekker opslag via API...',
    success_title: 'Opslag Bekræftet! 🎉',
    success_desc: 'Tak fordi du delte! Din personlige 25% rabatkode er nu låst op og aktiv:',
    copied: 'Kopieret!',
    copy: 'Kopier',
    btn_go_pricing: 'Gå til Priser & Brug Rabat',
    footer_api: 'Meta & TikTok API Valideret',
    footer_valid: 'Gyldig i 48 timer',
    err_ig: 'Indtast venligst dit Instagram brugernavn',
    err_tt: 'Indtast venligst linket til din TikTok video',
  },
};

export default function InstagramDiscountModal({ isOpen, onClose, onApplyDiscount }: Props) {
  const [platform, setPlatform] = useState<'instagram' | 'tiktok'>('instagram');
  const [handle, setHandle] = useState('');
  const [tiktokUrl, setTiktokUrl] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verifiedData, setVerifiedData] = useState<{ code: string; percent: number; platform: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { lang } = useLanguage();
  const s = MODAL_STRINGS[lang] || MODAL_STRINGS.en;

  useEffect(() => {
    const savedCode = localStorage.getItem('wow_ig_discount_code');
    if (savedCode) {
      setVerifiedData({ code: savedCode, percent: 25, platform: 'social' });
    }
  }, []);

  if (!isOpen) return null;

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (platform === 'instagram' && !handle.trim()) {
      setError(s.err_ig);
      return;
    }
    if (platform === 'tiktok' && !tiktokUrl.trim()) {
      setError(s.err_tt);
      return;
    }

    setVerifying(true);

    try {
      const res = await fetch('/api/social-discount/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          handle,
          tiktokUrl,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Kunne ikke verificere opslaget');
      }

      setTimeout(() => {
        setVerifying(false);
        setVerifiedData({ code: data.discountCode, percent: data.discountPercent, platform });
        localStorage.setItem('wow_ig_discount_code', data.discountCode);
        if (onApplyDiscount) {
          onApplyDiscount(data.discountCode);
        }
      }, 1000);
    } catch (err: any) {
      setVerifying(false);
      setError(err.message);
    }
  };

  const copyToClipboard = () => {
    if (verifiedData?.code) {
      navigator.clipboard.writeText(verifiedData.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-neutral-100 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center shadow-lg shadow-rose-500/20 text-white">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-400">
              <Flame className="w-3.5 h-3.5" />
              <span>{s.badge}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">{s.title}</h2>
          </div>
        </div>

        <p className="text-sm text-neutral-400 mb-6 leading-relaxed">
          {s.desc}
        </p>

        {!verifiedData ? (
          <div>
            {/* Platform Selector Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-neutral-950 border border-neutral-800 mb-6">
              <button
                type="button"
                onClick={() => {
                  setPlatform('instagram');
                  setError(null);
                }}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  platform === 'instagram'
                    ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{s.tab_ig}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlatform('tiktok');
                  setError(null);
                }}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  platform === 'tiktok'
                    ? 'bg-white text-black shadow-md'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <TikTokIcon className="w-4 h-4" />
                <span>{s.tab_tt}</span>
              </button>
            </div>

            {/* Platform specific instructions */}
            <div className="space-y-3 mb-6 text-xs">
              {platform === 'instagram' ? (
                <>
                  <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-2xl p-3.5">
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-200">{s.ig_step1_title}</p>
                      <p className="text-neutral-400 mt-0.5">{s.ig_step1_desc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-2xl p-3.5">
                    <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-200">{s.ig_step2_title}</p>
                      <p className="text-neutral-400 mt-0.5">{s.ig_step2_desc}</p>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-2xl p-3.5">
                    <span className="w-6 h-6 rounded-full bg-white/20 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-200">{s.tt_step1_title}</p>
                      <p className="text-neutral-400 mt-0.5">{s.tt_step1_desc}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-2xl p-3.5">
                    <span className="w-6 h-6 rounded-full bg-white/20 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-200">{s.tt_step2_title}</p>
                      <p className="text-neutral-400 mt-0.5">{s.tt_step2_desc}</p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Input form */}
            <form onSubmit={handleVerify} className="space-y-4">
              {platform === 'instagram' ? (
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                    {s.ig_label}
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 font-bold">
                      @
                    </span>
                    <input
                      type="text"
                      value={handle.replace(/^@/, '')}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder={s.ig_ph}
                      disabled={verifying}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-xl pl-9 pr-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all text-sm font-medium"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 mb-1.5">
                    {s.tt_label}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={tiktokUrl}
                      onChange={(e) => setTiktokUrl(e.target.value)}
                      placeholder={s.tt_ph}
                      disabled={verifying}
                      className="w-full bg-neutral-950 border border-neutral-700/80 rounded-xl px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm font-medium font-mono"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg p-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={verifying}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer ${
                  platform === 'instagram'
                    ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 hover:from-rose-400 hover:to-purple-500 text-white shadow-rose-500/25'
                    : 'bg-white hover:bg-neutral-200 text-neutral-950 shadow-white/20'
                }`}
              >
                {verifying ? (
                  <>
                    <span className="w-4 h-4 border-2 border-neutral-400 border-t-white rounded-full animate-spin" />
                    <span>{s.btn_verifying}</span>
                  </>
                ) : (
                  <>
                    <span>{s.btn_verify}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-2xl p-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-white mb-1">{s.success_title}</h3>
            <p className="text-xs text-neutral-300 mb-5">
              {s.success_desc}
            </p>

            <div className="flex items-center justify-between gap-3 bg-neutral-950 border border-emerald-500/40 rounded-xl p-3 mb-4">
              <span className="font-mono text-xl font-black text-amber-400 tracking-wider">
                {verifiedData.code}
              </span>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">{s.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{s.copy}</span>
                  </>
                )}
              </button>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-bold text-sm transition-all cursor-pointer"
            >
              {s.btn_go_pricing}
            </button>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{s.footer_api}</span>
          </span>
          <span>{s.footer_valid}</span>
        </div>
      </div>
    </div>
  );
}
