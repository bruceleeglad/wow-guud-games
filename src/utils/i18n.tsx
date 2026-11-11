'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'de' | 'fr' | 'es' | 'da';

export interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  currency: string;
}

export const DICTIONARY: Record<Language, Record<string, string>> = {
  en: {
    // Top banner
    banner_live: 'WoW: Forever Is Live!',
    banner_desc: 'Keep or Toss™ updated with all 1,000+ new Classic+ recipes and items.',
    banner_social: 'Share on IG/TikTok & Save 25%',
    
    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Pricing',
    nav_try_free: 'Try Free',
    nav_social_btn: 'Get 25% Off',
    
    // Hero
    hero_badge: 'The Next-Gen WoW Toolkit in One Place',
    hero_title_1: 'Make More Gold.',
    hero_title_2: 'Stop Stupid Wipes.',
    hero_desc: 'Next-gen intelligence built specifically for WoW: Forever (Classic+) and The War Within. Scan your bags with Keep or Toss, snipe across realms with FlipRadar, and get AI-powered wipe debriefs in 15 seconds.',
    hero_bullet_tos: '100% Blizzard ToS Compliant',
    hero_bullet_lag: '0% Game Lag (Cloud Powered)',
    hero_bullet_ai: 'DeepSeek & Claude AI Powered',

    // Tabs
    tab_1: '1. Keep or Toss™ Scanner',
    tab_2: '2. FlipRadar™ Arbitrage',
    tab_3: '3. RaidBrain AI™ Debrief',

    // Keep or Toss
    kt_subtitle: 'WoW: Forever & Classic Item Database',
    kt_title: 'Keep or Toss™ Scanner',
    kt_desc: 'Never vendor valuable quest or crafting items for 20 copper again. Type an item for instant intelligence.',
    kt_search_ph: 'Search e.g. "Larval Acid", "Felcloth", "Boar Tusk", "Staff of Jordan"...',
    cat_all: 'All',
    cat_crafting: 'Crafting',
    cat_quest: 'Quest Item',
    cat_consumable: 'Consumable',
    cat_gear: 'Gear',

    // FlipRadar
    fr_subtitle: 'Warband Cross-Realm Scanner',
    fr_title: 'FlipRadar™ Live Arbitrage',
    fr_desc: 'Real-time scans of Blizzard connected auction houses. Buy low on one realm, sell high via your Warband Bank.',
    fr_feed_active: 'EU Live Feed Active',
    fr_buy_on: 'Buy on',
    fr_sell_on: 'Sell on',
    fr_est_profit: 'Est. Profit',
    fr_mins_ago: 'mins ago',
    fr_volume: 'Volume',

    // RaidBrain
    rb_subtitle: 'AI Post-Wipe Assistant & Discord Bot',
    rb_title: 'RaidBrain AI™ Combat Debrief',
    rb_desc: 'No more awkward silence or toxic blame after a 4% wipe. Get an objective 3-point AI debrief in Discord.',
    rb_add_discord: 'Add to Discord Server',
    rb_log_ph: 'Paste Warcraft Logs URL (e.g. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Analyze Combat Log',
    rb_btn_analyzing: 'Analyzing Log with AI...',

    // Features
    feat_1_title: 'Zero Addon Bloat',
    feat_1_desc: 'Unlike TradeSkillMaster (TSM) which eats 500 MB of RAM and doubles loading screens, our web app runs blisteringly fast in any browser tab.',
    feat_2_title: 'Warband Cross-Realm Gold',
    feat_2_desc: 'Legally transfer items and gold between servers via Blizzards Warband Bank. Capitalize on massive price spreads between realms.',
    feat_3_title: 'Less Drama, More Kills',
    feat_3_desc: 'RaidBrain explains what went wrong objectively and diplomatically, so your roster can adjust tactics without voice chat arguments.',

    // Pricing
    pricing_badge: 'Fair & Transparent Pricing',
    pricing_title: 'Earn Your Monthly Cost Back in a Single Night',
    pricing_desc: 'A single successful snipe or one avoided repair-bill wipe covers your cost immediately. Cancel anytime in one click.',
    pricing_cta_bundle: 'Get Champion Access Now',
    pricing_cta_pro: 'Start 7-Day Free Trial',
    pricing_cta_guild: 'Add to Discord Server',

    // Social Modal
    modal_badge: 'Viral Social Rewards',
    modal_title: 'Get 25% Off Everything',
    modal_desc: 'Share with your network on Instagram Story or TikTok, and instantly unlock 25% off all plans.',
    modal_tab_ig: 'Instagram Story',
    modal_tab_tt: 'TikTok Video',
    modal_btn_verify: 'Verify & Unlock 25% Discount',
  },

  de: {
    // Top banner
    banner_live: 'WoW: Forever Ist Live!',
    banner_desc: 'Keep or Toss™ aktualisiert mit allen 1.000+ neuen Classic+ Rezepten und Items.',
    banner_social: 'Auf IG/TikTok teilen & 25% sparen',

    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Preise',
    nav_try_free: 'Kostenlos testen',
    nav_social_btn: '25% Rabatt sichern',

    // Hero
    hero_badge: 'Das Next-Gen WoW Toolkit an einem Ort',
    hero_title_1: 'Mehr Gold Verdienen.',
    hero_title_2: 'Dumme Wipes Vermeiden.',
    hero_desc: 'Intelligente Tools, speziell entwickelt für WoW: Forever (Classic+) und The War Within. Scanne deine Taschen mit Keep or Toss, snip realmübergreifend mit FlipRadar und erhalte 15-Sekunden KI-Wipe-Analysen.',
    hero_bullet_tos: '100% Blizzard ToS Konform',
    hero_bullet_lag: '0% Spiel-Lag (Cloud-betrieben)',
    hero_bullet_ai: 'KI-gestützt (DeepSeek & Claude)',

    // Tabs
    tab_1: '1. Keep or Toss™ Scanner',
    tab_2: '2. FlipRadar™ Arbitrage',
    tab_3: '3. RaidBrain AI™ Debrief',

    // Keep or Toss
    kt_subtitle: 'WoW: Forever & Classic Gegenstands-Datenbank',
    kt_title: 'Keep or Toss™ Scanner',
    kt_desc: 'Verkaufe nie wieder wertvolle Quest- oder Berufs-Items für 20 Kupfer an den Händler. Tippe ein Item für sofortige Antwort.',
    kt_search_ph: 'Suche z.B. "Larvensäure", "Teufelsstoff", "Eberstoßzahn", "Stab von Jordan"...',
    cat_all: 'Alle',
    cat_crafting: 'Handwerk',
    cat_quest: 'Quest-Gegenstand',
    cat_consumable: 'Verbrauchbar',
    cat_gear: 'Ausrüstung',

    // FlipRadar
    fr_subtitle: 'Kriegsmeuten Realm-Scanner',
    fr_title: 'FlipRadar™ Live Arbitrage',
    fr_desc: 'Echtzeit-Scanning verknüpfter Auktionshäuser. Günstig auf einem Realm kaufen, teuer über die Kriegsmeuten-Bank verkaufen.',
    fr_feed_active: 'EU Live Feed Aktiv',
    fr_buy_on: 'Kaufen auf',
    fr_sell_on: 'Verkaufen auf',
    fr_est_profit: 'Geschätzter Gewinn',
    fr_mins_ago: 'Min. her',
    fr_volume: 'Umsatz',

    // RaidBrain
    rb_subtitle: 'KI Post-Wipe Assistent & Discord Bot',
    rb_title: 'RaidBrain AI™ Kampf-Analyse',
    rb_desc: 'Schluss mit peinlichem Schweigen oder Streit nach einem 4%-Wipe. Erhalte ein objektives 3-Punkte KI-Resümee direkt in Discord.',
    rb_add_discord: 'Zu Discord Server hinzufügen',
    rb_log_ph: 'Warcraft Logs URL einfügen (z.B. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Kampf-Log analysieren',
    rb_btn_analyzing: 'Analysiere Log mit KI...',

    // Features
    feat_1_title: 'Kein Addon-Bloat',
    feat_1_desc: 'Anders als TradeSkillMaster (TSM), das 500 MB RAM frisst und Ladebildschirme verlängert, läuft unser Web-Tool blitzschnell im Browser.',
    feat_2_title: 'Kriegsmeuten Realm-Gold',
    feat_2_desc: 'Verschiebe Gold und Items legal zwischen Servern via Blizzards Kriegsmeuten-Bank. Nutze gigantische Preisunterschiede.',
    feat_3_title: 'Weniger Drama, Mehr Kills',
    feat_3_desc: 'RaidBrain erklärt sachlich und diplomatisch, woran es lag, sodass der Raid Taktiken ohne Streit anpassen kann.',

    // Pricing
    pricing_badge: 'Faire & Transparente Preise',
    pricing_title: 'Hole die Monatsgebühr an einem einzigen Abend wieder rein',
    pricing_desc: 'Ein einzelner gelungener AH-Snipe oder ein ersparter Reppkosten-Wipe deckt die Kosten sofort ab. Jederzeit kündbar.',
    pricing_cta_bundle: 'Champion Zugang Sichern',
    pricing_cta_pro: '7 Tage Kostenlos Testen',
    pricing_cta_guild: 'Zu Discord Hinzufügen',

    // Social Modal
    modal_badge: 'Virale Social Belohnung',
    modal_title: '25% Rabatt auf Alles Sichern',
    modal_desc: 'Teile eine Story auf Instagram oder ein TikTok-Video und schalte sofort 25% Rabatt auf alle Abos frei.',
    modal_tab_ig: 'Instagram Story',
    modal_tab_tt: 'TikTok Video',
    modal_btn_verify: 'Verifizieren & 25% Rabatt Holen',
  },

  fr: {
    // Top banner
    banner_live: 'WoW: Forever Est En Ligne !',
    banner_desc: 'Keep or Toss™ mis à jour avec les 1 000+ nouvelles recettes Classic+.',
    banner_social: 'Partagez sur IG/TikTok & Économisez 25%',

    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Tarifs',
    nav_try_free: 'Essai Gratuit',
    nav_social_btn: 'Obtenir -25%',

    // Hero
    hero_badge: 'La boîte à outils WoW nouvelle génération',
    hero_title_1: 'Gagnez Plus de Po.',
    hero_title_2: 'Évitez les Wipes Inutiles.',
    hero_desc: 'Outils nouvelle génération conçus pour WoW: Forever (Classic+) et The War Within. Scannez vos sacs avec Keep or Toss, flippez entre royaumes avec FlipRadar et analysez vos wipes en 15 secondes avec l\'IA.',
    hero_bullet_tos: '100% Conforme aux CGU Blizzard',
    hero_bullet_lag: '0% Lag en jeu (Cloud)',
    hero_bullet_ai: 'Propulsé par DeepSeek & Claude',

    // Tabs
    tab_1: '1. Scanner Keep or Toss™',
    tab_2: '2. Arbitrage FlipRadar™',
    tab_3: '3. Débrief RaidBrain AI™',

    // Keep or Toss
    kt_subtitle: 'Base de Données d\'Objets WoW: Forever & Classic',
    kt_title: 'Scanner Keep or Toss™',
    kt_desc: 'Ne vendez plus jamais d\'objets précieux à un PNJ pour 20 pièces de cuivre. Tapez un objet pour une réponse instantanée.',
    kt_search_ph: 'Rechercher ex. "Acide larvaire", "Étoffes gangrenées", "Bâton de Jordan"...',
    cat_all: 'Tous',
    cat_crafting: 'Artisanat',
    cat_quest: 'Objet de Quête',
    cat_consumable: 'Consommable',
    cat_gear: 'Équipement',

    // FlipRadar
    fr_subtitle: 'Scanner Inter-Royaumes Bataillon',
    fr_title: 'FlipRadar™ Arbitrage en Direct',
    fr_desc: 'Scans en temps réel des hôtels des ventes connectés. Achetez bas sur un royaume, revendez cher via la banque de bataillon.',
    fr_feed_active: 'Flux Live UE Actif',
    fr_buy_on: 'Acheter sur',
    fr_sell_on: 'Vendre sur',
    fr_est_profit: 'Bénéfice estimé',
    fr_mins_ago: 'min',
    fr_volume: 'Volume',

    // RaidBrain
    rb_subtitle: 'Assistant Post-Wipe IA & Bot Discord',
    rb_title: 'RaidBrain AI™ Débrief de Combat',
    rb_desc: 'Fini les silences gênants ou les engueulades après un wipe à 4%. Obtenez un résumé objectif en 3 points directement sur Discord.',
    rb_add_discord: 'Ajouter au serveur Discord',
    rb_log_ph: 'Coller l\'URL Warcraft Logs (ex. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Analyser le Journal de Combat',
    rb_btn_analyzing: 'Analyse IA en cours...',

    // Features
    feat_1_title: 'Zéro Surcharge Addon',
    feat_1_desc: 'Contrairement à TSM qui consomme 500 Mo de RAM et rallonge les temps de chargement, notre outil s\'exécute instantanément sur le Web.',
    feat_2_title: 'Or Inter-Royaumes Bataillon',
    feat_2_desc: 'Transférez légalement or et objets entre serveurs grâce à la Banque de Bataillon. Exploitez les écarts de prix massifs.',
    feat_3_title: 'Moins de Drama, Plus de Kills',
    feat_3_desc: 'RaidBrain explique objectivement la cause des wipes pour ajuster la tactique sans disputes vocales.',

    // Pricing
    pricing_badge: 'Tarification Juste et Transparente',
    pricing_title: 'Rentabilisé en Une Seule Soirée',
    pricing_desc: 'Un seul bon snipe à l\'HV ou une facture de réparation évitée couvre immédiatement l\'abonnement. Sans engagement.',
    pricing_cta_bundle: 'Obtenir l\'Accès Champion',
    pricing_cta_pro: 'Essai Gratuit de 7 Jours',
    pricing_cta_guild: 'Ajouter à Discord',

    // Social Modal
    modal_badge: 'Récompense Sociale Virale',
    modal_title: 'Obtenez -25% sur Tout',
    modal_desc: 'Partagez une Story Instagram ou une vidéo TikTok et débloquez instantanément 25% de réduction.',
    modal_tab_ig: 'Story Instagram',
    modal_tab_tt: 'Vidéo TikTok',
    modal_btn_verify: 'Vérifier & Débloquer 25%',
  },

  es: {
    // Top banner
    banner_live: '¡WoW: Forever Ya Está Disponible!',
    banner_desc: 'Keep or Toss™ actualizado con más de 1.000 nuevas recetas e ítems de Classic+.',
    banner_social: 'Comparte en IG/TikTok y Ahorra 25%',

    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Precios',
    nav_try_free: 'Prueba Gratis',
    nav_social_btn: '25% Descuento',

    // Hero
    hero_badge: 'El kit de herramientas de WoW de nueva generación',
    hero_title_1: 'Gana Más Oro.',
    hero_title_2: 'Evita Wipes Inútiles.',
    hero_desc: 'Herramientas de vanguardia diseñadas específicamente para WoW: Forever (Classic+) y The War Within. Escanea tus bolsas, encuentra arbitrajes entre reinos y analiza wipes con IA en 15 segundos.',
    hero_bullet_tos: '100% Conforme a ToS de Blizzard',
    hero_bullet_lag: '0% Lag en el Juego (En la Nube)',
    hero_bullet_ai: 'Impulsado por DeepSeek & Claude',

    // Tabs
    tab_1: '1. Escáner Keep or Toss™',
    tab_2: '2. Arbitraje FlipRadar™',
    tab_3: '3. Débrief RaidBrain AI™',

    // Keep or Toss
    kt_subtitle: 'Base de Datos de Ítems de WoW: Forever & Classic',
    kt_title: 'Escáner Keep or Toss™',
    kt_desc: 'Nunca vuelvas a vender objetos valiosos al vendedor por 20 cobres. Escribe un ítem para obtener respuesta inmediata.',
    kt_search_ph: 'Buscar ej. "Ácido larvario", "Paño vil", "Colmillo de jabalí", "Bastón de Jordan"...',
    cat_all: 'Todos',
    cat_crafting: 'Profesión',
    cat_quest: 'Misión',
    cat_consumable: 'Consumible',
    cat_gear: 'Equipo',

    // FlipRadar
    fr_subtitle: 'Escáner Entre Reinos de Banda Guerrera',
    fr_title: 'FlipRadar™ Arbitraje en Vivo',
    fr_desc: 'Escaneos en tiempo real de casas de subastas conectadas. Compra barato en un reino y vende caro mediante la banca de banda guerrera.',
    fr_feed_active: 'Feed UE Activo',
    fr_buy_on: 'Comprar en',
    fr_sell_on: 'Vender en',
    fr_est_profit: 'Beneficio est.',
    fr_mins_ago: 'minutos',
    fr_volume: 'Volumen',

    // RaidBrain
    rb_subtitle: 'Asistente IA Post-Wipe & Bot de Discord',
    rb_title: 'RaidBrain AI™ Análisis de Combate',
    rb_desc: 'Se acabaron los silencios incómodos y las quejas tras un wipe al 4%. Recibe un análisis objetivo en 3 puntos directamente en Discord.',
    rb_add_discord: 'Añadir al Servidor de Discord',
    rb_log_ph: 'Pegar URL de Warcraft Logs (ej. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Analizar Registro de Combate',
    rb_btn_analyzing: 'Analizando Log con IA...',

    // Features
    feat_1_title: 'Cero Sobrecarga de Addons',
    feat_1_desc: 'A diferencia de TSM, que consume 500 MB de RAM y alarga las pantallas de carga, nuestra herramienta web funciona a máxima velocidad.',
    feat_2_title: 'Oro Entre Reinos con Banda Guerrera',
    feat_2_desc: 'Transfiere oro y objetos legalmente entre reinos mediante el Banco de Banda Guerrera. Aprovecha diferencias enormes de precios.',
    feat_3_title: 'Menos Drama, Más Kills',
    feat_3_desc: 'RaidBrain explica las causas del wipe con diplomacia para ajustar tácticas sin discusiones de voz.',

    // Pricing
    pricing_badge: 'Precios Justos y Transparentes',
    pricing_title: 'Recupera el Coste en una Sola Noche',
    pricing_desc: 'Un solo snipe exitoso o un wipe evitado cubre la suscripción de inmediato. Cancela cuando quieras.',
    pricing_cta_bundle: 'Obtener Acceso Champion',
    pricing_cta_pro: 'Prueba Gratis de 7 Días',
    pricing_cta_guild: 'Añadir a Discord',

    // Social Modal
    modal_badge: 'Recompensa Social Viral',
    modal_title: 'Consigue 25% de Descuento en Todo',
    modal_desc: 'Comparte una Historia de Instagram o un vídeo en TikTok y desbloquea un 25% de descuento al instante.',
    modal_tab_ig: 'Historia de Instagram',
    modal_tab_tt: 'Vídeo de TikTok',
    modal_btn_verify: 'Verificar y Desbloquear 25%',
  },

  da: {
    // Top banner
    banner_live: 'WoW: Forever Er Live!',
    banner_desc: 'Keep or Toss™ opdateret med samtlige nye Classic+ opskrifter og items.',
    banner_social: 'Del på IG/TikTok & Spar 25%',

    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Priser',
    nav_try_free: 'Prøv Gratis',
    nav_social_btn: 'Få 25% Rabat',

    // Hero
    hero_badge: 'Fremtidens WoW værktøjer samlet ét sted',
    hero_title_1: 'Tjen mere guld.',
    hero_title_2: 'Undgå dumme wipes.',
    hero_desc: 'Avancerede værktøjer bygget specifikt til WoW: Forever (Classic+) og The War Within. Scan taskerne med Keep or Toss, snip på tværs af realms med FlipRadar, og få AI-forklaring på dine wipes.',
    hero_bullet_tos: '100% Blizzard ToS Sikker',
    hero_bullet_lag: '0% Spil-lag (Kører i skyen)',
    hero_bullet_ai: 'Claude & DeepSeek AI-drevet',

    // Tabs
    tab_1: '1. Keep or Toss™ Scanner',
    tab_2: '2. FlipRadar™ Arbitrage',
    tab_3: '3. RaidBrain AI™ Debrief',

    // Keep or Toss
    kt_subtitle: 'WoW: Forever & Classic Item Database',
    kt_title: 'Keep or Toss™ Scanner',
    kt_desc: 'Undgå at sælge værdifulde quest- og crafting-items til 20 kobber. Tast et item for øjeblikkeligt svar.',
    kt_search_ph: 'Søg f.eks. "Larval Acid", "Felcloth", "Boar Tusk", "Jordan"...',
    cat_all: 'Alle',
    cat_crafting: 'Crafting',
    cat_quest: 'Quest Item',
    cat_consumable: 'Consumable',
    cat_gear: 'Gear',

    // FlipRadar
    fr_subtitle: 'Warband Cross-Realm Scanner',
    fr_title: 'FlipRadar™ Live Arbitrage',
    fr_desc: 'Realtids-scanning af Blizzards forbundne auktionshuse. Køb billigt på en realm, sælg dyrt via Warband-banken.',
    fr_feed_active: 'EU Live Feed Aktiv',
    fr_buy_on: 'Køb på',
    fr_sell_on: 'Sælg på',
    fr_est_profit: 'Estimeret Profit',
    fr_mins_ago: 'min siden',
    fr_volume: 'Omsætning',

    // RaidBrain
    rb_subtitle: 'AI Post-Wipe Assistant & Discord Bot',
    rb_title: 'RaidBrain AI™ Combat Debrief',
    rb_desc: 'Slut med tavshed og brok efter et wipe på 4%. Få et præcist 3-punkts AI resumé direkte i Discord.',
    rb_add_discord: 'Tilføj til Discord Server',
    rb_log_ph: 'Indsæt Warcraft Logs URL (f.eks. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Analyser Combat Log',
    rb_btn_analyzing: 'Analyserer med AI...',

    // Features
    feat_1_title: 'Ingen Addon Bloat',
    feat_1_desc: 'Modsat TradeSkillMaster (TSM) der sluger 500 MB RAM og gør loading-skærme uendelige, kører vores analyse i en lynhurtig browser-fane.',
    feat_2_title: 'Warband Cross-Realm Guld',
    feat_2_desc: 'Flyt guld og varer mellem servere lovligt via Blizzards nye Warband Bank. Find store prisforskelle mellem servere.',
    feat_3_title: 'Mindre Drama, Flere Kills',
    feat_3_desc: 'RaidBrain forklarer objektivt og diplomatisk hvad der gik galt, så guilden kan justere taktikken uden skænderier i voice-chatten.',

    // Pricing
    pricing_badge: 'Fair & Gennemsigtig Prissætning',
    pricing_title: 'Tjen din månedspris hjem på én enkelt aften',
    pricing_desc: 'Et enkelt vellykket snipe eller et sparet repair-bill wipe dækker omkostningen med det samme. Ingen binding.',
    pricing_cta_bundle: 'Få Champion Adgang Nu',
    pricing_cta_pro: 'Start 7 dages prøveperiode',
    pricing_cta_guild: 'Tilføj til Discord Server',

    // Social Modal
    modal_badge: 'Viral Social Rewards',
    modal_title: 'Få 25% Rabat på Alt',
    modal_desc: 'Del med dit netværk på Instagram Story eller TikTok, og lås øjeblikkeligt op for 25% rabat på alle abonnementer.',
    modal_tab_ig: 'Instagram Story',
    modal_tab_tt: 'TikTok Video',
    modal_btn_verify: 'Verificer & Lås 25% Rabat Op',
  },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (k: string) => k,
  currency: '€',
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    // 1. Tjek gemt præference
    const saved = localStorage.getItem('wow_lang') as Language;
    if (saved && ['en', 'de', 'fr', 'es', 'da'].includes(saved)) {
      setLangState(saved);
      return;
    }

    // 2. Auto-detect browser-sprog
    const browserLang = (navigator.language || '').toLowerCase();
    if (browserLang.startsWith('de')) setLangState('de');
    else if (browserLang.startsWith('fr')) setLangState('fr');
    else if (browserLang.startsWith('es')) setLangState('es');
    else if (browserLang.startsWith('da')) setLangState('da');
    else setLangState('en');
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('wow_lang', newLang);
  };

  const t = (key: string): string => {
    return DICTIONARY[lang]?.[key] || DICTIONARY['en']?.[key] || key;
  };

  const currency = lang === 'da' ? 'kr' : lang === 'en' ? '€' : '€';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, currency }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
