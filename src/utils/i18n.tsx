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

    // Feature Pillars (with aliases)
    feat_1_title: 'Zero Addon Bloat',
    feat_1_desc: 'Unlike TradeSkillMaster (TSM) which eats 500 MB of RAM and doubles loading screens, our web app runs blisteringly fast in any browser tab.',
    pillar_1_title: 'Zero Addon Bloat',
    pillar_1_desc: 'Unlike TradeSkillMaster (TSM) which eats 500 MB of RAM and doubles loading screens, our web app runs blisteringly fast in any browser tab.',

    feat_2_title: 'Warband Cross-Realm Gold',
    feat_2_desc: 'Legally transfer items and gold between servers via Blizzards Warband Bank. Capitalize on massive price spreads between realms.',
    pillar_2_title: 'Warband Cross-Realm Gold',
    pillar_2_desc: 'Legally transfer items and gold between servers via Blizzards Warband Bank. Capitalize on massive price spreads between realms.',

    feat_3_title: 'Less Drama, More Kills',
    feat_3_desc: 'RaidBrain explains what went wrong objectively and diplomatically, so your roster can adjust tactics without voice chat arguments.',
    pillar_3_title: 'Less Drama, More Kills',
    pillar_3_desc: 'RaidBrain explains what went wrong objectively and diplomatically, so your roster can adjust tactics without voice chat arguments.',

    // Pricing
    pricing_badge: 'Fair & Transparent Pricing',
    pricing_title: 'Earn Your Monthly Cost Back in a Single Night',
    pricing_desc: 'A single successful snipe or one avoided repair-bill wipe covers your cost immediately. Cancel anytime in one click.',
    pricing_viral_badge: 'VIRAL DISCOUNT CAMPAIGN',
    pricing_viral_desc: 'Share on Instagram Story or TikTok – Get 25% off instantly!',
    pricing_viral_btn: 'UNLOCK 25% OFF',
    pricing_active_coupon: '25% Social discount active',
    pricing_security: 'Secure payment via Stripe • VAT included',
    pricing_cta_bundle: 'Get Champion All-Access',
    pricing_cta_pro: 'Start 24-Hour Free Trial',
    pricing_cta_guild: 'Add to Discord Server',

    // FAQ
    faq_title: 'Frequently Asked Questions',
    faq_q1: 'Is it 100% compliant with Blizzard ToS?',
    faq_a1: 'Yes, 100%. We only consume Blizzard\'s official Battle.net Game Data API and public Warcraft Logs endpoints. No memory scanning or game client files are modified.',
    faq_q2: 'Does it work on both WoW: Forever and Retail?',
    faq_a2: 'Yes! Keep or Toss includes specific Classic+ database tables (level 60 cap, new recipes and ingredients), while FlipRadar and RaidBrain work across Classic+, Classic Era, and The War Within.',
    faq_q3: 'How does the Discord Bot work?',
    faq_a3: 'Simply invite the RaidBrain bot to your Discord server and paste your Warcraft Logs guild link. When a log is uploaded during your raid, the bot posts an objective 3-point debrief in under 15 seconds.',

    // Footer
    footer_brand: 'Part of Guud Games & Bruce Ventures',
    footer_support: 'Support & Inquiries (info@guud.games)',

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

    // Feature Pillars (with aliases)
    feat_1_title: 'Kein Addon-Bloat',
    feat_1_desc: 'Anders als TradeSkillMaster (TSM), das 500 MB RAM frisst und Ladebildschirme verlängert, läuft unser Web-Tool blitzschnell im Browser.',
    pillar_1_title: 'Kein Addon-Bloat',
    pillar_1_desc: 'Anders als TradeSkillMaster (TSM), das 500 MB RAM frisst und Ladebildschirme verlängert, läuft unser Web-Tool blitzschnell im Browser.',

    feat_2_title: 'Kriegsmeuten Realm-Gold',
    feat_2_desc: 'Verschiebe Gold und Items völlig legal zwischen Realms dank Blizzards Kriegsmeuten-Bank. Nutze gigantische Preisunterschiede.',
    pillar_2_title: 'Kriegsmeuten Realm-Gold',
    pillar_2_desc: 'Verschiebe Gold und Items völlig legal zwischen Realms dank Blizzards Kriegsmeuten-Bank. Nutze gigantische Preisunterschiede.',

    feat_3_title: 'Weniger Drama, Mehr Kills',
    feat_3_desc: 'RaidBrain analysiert Wipes sachlich und diplomatisch, damit der Raid ohne Streit im Voice-Chat Anpassungen vornehmen kann.',
    pillar_3_title: 'Weniger Drama, Mehr Kills',
    pillar_3_desc: 'RaidBrain analysiert Wipes sachlich und diplomatisch, damit der Raid ohne Streit im Voice-Chat Anpassungen vornehmen kann.',

    // Pricing
    pricing_badge: 'Faire & Transparente Preise',
    pricing_title: 'Hole deine Monatskosten in einer einzigen Nacht wieder rein',
    pricing_desc: 'Ein einziger erfolgreicher Snipe oder ein vermiedener Repair-Wipe deckt die Kosten sofort. Jederzeit mit einem Klick kündbar.',
    pricing_viral_badge: 'VIRALE RABATT-AKTION',
    pricing_viral_desc: 'Auf Instagram Story oder TikTok teilen – Sofort 25% Rabatt sichern!',
    pricing_viral_btn: '25% RABATT FREISCHALTEN',
    pricing_active_coupon: '25% Social-Rabatt ist aktiv',
    pricing_security: 'Sichere Zahlung über Stripe • Inkl. MwSt.',
    pricing_cta_bundle: 'Champion-Zugang sichern',
    pricing_cta_pro: '24 Stunden kostenlos testen',
    pricing_cta_guild: 'Zu Discord hinzufügen',

    // FAQ
    faq_title: 'Häufig gestellte Fragen (FAQ)',
    faq_q1: 'Ist es zu 100% konform mit den Blizzard ToS?',
    faq_a1: 'Ja, zu 100%. Wir nutzen ausschließlich Blizzards offizielle Battle.net Game Data API und öffentliche Warcraft Logs Endpunkte. Keine Modifikation von Spieldateien oder Arbeitsspeicher.',
    faq_q2: 'Funktioniert es sowohl auf WoW: Forever als auch auf Retail?',
    faq_a2: 'Ja! Keep or Toss enthält spezifische Classic+ Datenbanktabellen (Level 60 Cap, neue Rezepte und Zutaten), während FlipRadar und RaidBrain auf Classic+, Classic Era und The War Within laufen.',
    faq_q3: 'Wie funktioniert der Discord Bot?',
    faq_a3: 'Lade einfach den RaidBrain Bot auf deinen Discord-Server ein und hinterlege deine Warcraft Logs Gilden-URL. Sobald ein Log hochgeladen wird, postet der Bot in unter 15 Sekunden ein 3-Punkte-Debrief.',

    // Footer
    footer_brand: 'Ein Teil von Guud Games & Bruce Ventures',
    footer_support: 'Support & Kontakt (info@guud.games)',

    // Social Modal
    modal_badge: 'Virale Social Rewards',
    modal_title: '25% Rabatt auf alles erhalten',
    modal_desc: 'Teile mit deinem Netzwerk auf Instagram Story oder TikTok und schalte sofort 25% Rabatt auf alle Abonnements frei.',
    modal_tab_ig: 'Instagram Story',
    modal_tab_tt: 'TikTok Video',
    modal_btn_verify: 'Verifizieren & 25% Rabatt freischalten',
  },

  fr: {
    // Top banner
    banner_live: 'WoW: Forever Est En Ligne !',
    banner_desc: 'Keep or Toss™ mis à jour avec plus de 1 000 nouvelles recettes et objets Classic+.',
    banner_social: 'Partagez sur IG/TikTok & Économisez 25%',

    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Tarifs',
    nav_try_free: 'Essai Gratuit',
    nav_social_btn: 'Obtenir -25%',

    // Hero
    hero_badge: 'La boîte à outils WoW nouvelle génération réunie',
    hero_title_1: 'Gagnez Plus De Pièces D\'Or.',
    hero_title_2: 'Évitez Les Wipes Inutiles.',
    hero_desc: 'Outils conçus spécifiquement pour WoW: Forever (Classic+) et The War Within. Scannez vos sacs avec Keep or Toss, profitez de l\'arbitrage inter-royaumes avec FlipRadar et obtenez des débriefings IA en 15 secondes.',
    hero_bullet_tos: '100% Conforme aux CGU Blizzard',
    hero_bullet_lag: '0% Latence en Jeu (Exécuté dans le Cloud)',
    hero_bullet_ai: 'Propulsé par Claude & DeepSeek AI',

    // Tabs
    tab_1: '1. Scanner Keep or Toss™',
    tab_2: '2. Arbitrage FlipRadar™',
    tab_3: '3. Débriefing RaidBrain AI™',

    // Keep or Toss
    kt_subtitle: 'Base de données d\'objets WoW: Forever & Classic',
    kt_title: 'Scanner Keep or Toss™',
    kt_desc: 'Ne vendez plus jamais d\'objets de quête ou d\'artisanat précieux pour 20 pièces de cuivre. Tapez un objet pour une réponse instantanée.',
    kt_search_ph: 'Rechercher ex. "Acide larvaire", "Étoffe de tisse-sort", "Bâton de Jordan"...',
    cat_all: 'Tous',
    cat_crafting: 'Artisanat',
    cat_quest: 'Objet de Quête',
    cat_consumable: 'Consommable',
    cat_gear: 'Équipement',

    // FlipRadar
    fr_subtitle: 'Scanner Inter-Royaumes Bataillon',
    fr_title: 'Arbitrage Live FlipRadar™',
    fr_desc: 'Analyse en direct des hôtels des ventes connectés de Blizzard. Achetez à bas prix sur un royaume, revendez cher via la banque de bataillon.',
    fr_feed_active: 'Flux Live EU Actif',
    fr_buy_on: 'Acheter sur',
    fr_sell_on: 'Vendre sur',
    fr_est_profit: 'Profit Estimé',
    fr_mins_ago: 'min',
    fr_volume: 'Volume',

    // RaidBrain
    rb_subtitle: 'Assistant Post-Wipe IA & Bot Discord',
    rb_title: 'Débriefing de Combat RaidBrain AI™',
    rb_desc: 'Fini les silences gênants et les reproches après un wipe à 4%. Obtenez une synthèse IA objective en 3 points directement sur Discord.',
    rb_add_discord: 'Ajouter au Serveur Discord',
    rb_log_ph: 'Coller l\'URL Warcraft Logs (ex. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Analyser le Journal de Combat',
    rb_btn_analyzing: 'Analyse IA en cours...',

    // Feature Pillars (with aliases)
    feat_1_title: 'Zéro Surcharge Addon',
    feat_1_desc: 'Contrairement à TradeSkillMaster (TSM) qui consomme 500 Mo de RAM et double les temps de chargement, notre application web fonctionne instantanément dans votre navigateur.',
    pillar_1_title: 'Zéro Surcharge Addon',
    pillar_1_desc: 'Contrairement à TradeSkillMaster (TSM) qui consomme 500 Mo de RAM et double les temps de chargement, notre application web fonctionne instantanément dans votre navigateur.',

    feat_2_title: 'Or Inter-Royaumes Bataillon',
    feat_2_desc: 'Transférez légalement vos objets et pièces d\'or entre royaumes grâce à la Banque de Bataillon Blizzard. Profitez des écarts de prix.',
    pillar_2_title: 'Or Inter-Royaumes Bataillon',
    pillar_2_desc: 'Transférez légalement vos objets et pièces d\'or entre royaumes grâce à la Banque de Bataillon Blizzard. Profitez des écarts de prix.',

    feat_3_title: 'Moins de Drame, Plus de Victoires',
    feat_3_desc: 'RaidBrain explique diplomatiquement et objectivement les causes des wipes, permettant à votre guilde d\'ajuster ses tactiques sans disputes en vocal.',
    pillar_3_title: 'Moins de Drame, Plus de Victoires',
    pillar_3_desc: 'RaidBrain explique diplomatiquement et objectivement les causes des wipes, permettant à votre guilde d\'ajuster ses tactiques sans disputes en vocal.',

    // Pricing
    pricing_badge: 'Tarification Claire & Transparente',
    pricing_title: 'Rentabilisez votre abonnement en une seule soirée',
    pricing_desc: 'Un seul snipe réussi ou un seul wipe évité rembourse immédiatement le coût. Résiliation en 1 clic à tout moment.',
    pricing_viral_badge: 'CAMPAGNE DE RÉDUCTION VIRALE',
    pricing_viral_desc: 'Partagez sur Instagram Story ou TikTok – Obtenez 25% de réduction immédiate !',
    pricing_viral_btn: 'DÉBLOQUER 25% DE RÉDUCTION',
    pricing_active_coupon: '25% Réduction réseaux sociaux active',
    pricing_security: 'Paiement sécurisé via Stripe • TVA incluse',
    pricing_cta_bundle: 'Obtenir l\'Accès Champion',
    pricing_cta_pro: 'Essai Gratuit de 24 Heures',
    pricing_cta_guild: 'Ajouter à Discord',

    // FAQ
    faq_title: 'Foire Aux Questions',
    faq_q1: 'Est-ce 100% conforme aux conditions d\'utilisation de Blizzard ?',
    faq_a1: 'Oui, à 100%. Nous utilisons uniquement l\'API officielle Battle.net de Blizzard et les endpoints publics de Warcraft Logs. Aucune modification de la mémoire ou des fichiers du jeu.',
    faq_q2: 'Est-ce compatible avec WoW: Forever et Retail ?',
    faq_a2: 'Oui ! Keep or Toss inclut des tables de données spécifiques à Classic+ (niveau 60, nouvelles recettes), tandis que FlipRadar et RaidBrain fonctionnent sur Classic+, Classic Era et The War Within.',
    faq_q3: 'Comment fonctionne le bot Discord ?',
    faq_a3: 'Invitez simplement le bot RaidBrain sur votre serveur Discord et renseignez l\'URL Warcraft Logs de votre guilde. Quand un log est envoyé, le bot publie un débriefing en 3 points en moins de 15 secondes.',

    // Footer
    footer_brand: 'Une division de Guud Games & Bruce Ventures',
    footer_support: 'Support & Contact (info@guud.games)',

    // Social Modal
    modal_badge: 'Récompenses Virales',
    modal_title: 'Obtenez 25% de Réduction sur Tout',
    modal_desc: 'Partagez avec votre réseau sur Instagram Story ou TikTok et débloquez instantanément 25% de remise sur tous les forfaits.',
    modal_tab_ig: 'Instagram Story',
    modal_tab_tt: 'Vidéo TikTok',
    modal_btn_verify: 'Vérifier & Débloquer 25% de Réduction',
  },

  es: {
    // Top banner
    banner_live: '¡WoW: Forever Ya Está Disponible!',
    banner_desc: 'Keep or Toss™ actualizado con más de 1.000 nuevas recetas y objetos Classic+.',
    banner_social: 'Comparte en IG/TikTok y Ahorra 25%',

    // Nav
    nav_keeptoss: 'Keep or Toss™',
    nav_flipradar: 'FlipRadar™',
    nav_raidbrain: 'RaidBrain AI™',
    nav_pricing: 'Precios',
    nav_try_free: 'Probar Gratis',
    nav_social_btn: '25% Descuento',

    // Hero
    hero_badge: 'Las herramientas de WoW de próxima generación en un solo lugar',
    hero_title_1: 'Gana Más Oro.',
    hero_title_2: 'Evita Wipes Innecesarios.',
    hero_desc: 'Herramientas inteligentes diseñadas específicamente para WoW: Forever (Classic+) y The War Within. Escanea tus bolsas con Keep or Toss, haz arbitraje entre reinos con FlipRadar y obtén análisis de wipes por IA en 15 segundos.',
    hero_bullet_tos: '100% Conforme a los Términos de Blizzard',
    hero_bullet_lag: '0% Retardo en Juego (Ejecutado en la nube)',
    hero_bullet_ai: 'Impulsado por DeepSeek y Claude AI',

    // Tabs
    tab_1: '1. Escáner Keep or Toss™',
    tab_2: '2. Arbitraje FlipRadar™',
    tab_3: '3. Análisis RaidBrain AI™',

    // Keep or Toss
    kt_subtitle: 'Base de datos de objetos WoW: Forever y Classic',
    kt_title: 'Escáner Keep or Toss™',
    kt_desc: 'Nunca vuelvas a vender objetos valiosos de profesión o misión por 20 cobres. Escribe un objeto para una respuesta instantánea.',
    kt_search_ph: 'Buscar ej. "Ácido larvario", "Paño vil", "Colmillo de jabalí", "Bastón de Jordán"...',
    cat_all: 'Todos',
    cat_crafting: 'Profesión',
    cat_quest: 'Objeto de Misión',
    cat_consumable: 'Consumible',
    cat_gear: 'Equipo',

    // FlipRadar
    fr_subtitle: 'Escáner Inter-Reinos de Tropa',
    fr_title: 'Arbitraje en Vivo FlipRadar™',
    fr_desc: 'Escaneo en tiempo real de las casas de subastas conectadas de Blizzard. Compra barato en un reino y vende caro mediante la Banca de Tropa.',
    fr_feed_active: 'Feed Live EU Activo',
    fr_buy_on: 'Comprar en',
    fr_sell_on: 'Vender en',
    fr_est_profit: 'Beneficio Estimado',
    fr_mins_ago: 'min',
    fr_volume: 'Volumen',

    // RaidBrain
    rb_subtitle: 'Asistente IA Post-Wipe y Bot de Discord',
    rb_title: 'Análisis de Combate RaidBrain AI™',
    rb_desc: 'Se acabó el silencio incómodo o las discusiones tras un wipe al 4%. Obtén un informe objetivo de 3 puntos en Discord en 15 segundos.',
    rb_add_discord: 'Añadir a Servidor de Discord',
    rb_log_ph: 'Pegar enlace de Warcraft Logs (ej. https://warcraftlogs.com/reports/...)',
    rb_btn_analyze: 'Analizar Registro de Combate',
    rb_btn_analyzing: 'Analizando con IA...',

    // Feature Pillars (with aliases)
    feat_1_title: 'Cero Sobrecarga de Addons',
    feat_1_desc: 'A diferencia de TradeSkillMaster (TSM) que consume 500 MB de RAM y alarga las pantallas de carga, nuestra web funciona rapidísimo en tu navegador.',
    pillar_1_title: 'Cero Sobrecarga de Addons',
    pillar_1_desc: 'A diferencia de TradeSkillMaster (TSM) que consume 500 MB de RAM y alarga las pantallas de carga, nuestra web funciona rapidísimo en tu navegador.',

    feat_2_title: 'Oro Inter-Reinos con Banca de Tropa',
    feat_2_desc: 'Transfiere oro y objetos legalmente entre servidores gracias a la Banca de Tropa de Blizzard. Aprovecha diferencias de precio masivas.',
    pillar_2_title: 'Oro Inter-Reinos con Banca de Tropa',
    pillar_2_desc: 'Transfiere oro y objetos legalmente entre servidores gracias a la Banca de Tropa de Blizzard. Aprovecha diferencias de precio masivas.',

    feat_3_title: 'Menos Discusiones, Más Kills',
    feat_3_desc: 'RaidBrain explica objetiva y diplomáticamente qué falló en el combate, para que la hermandad ajuste tácticas sin peleas en el chat de voz.',
    pillar_3_title: 'Menos Discusiones, Más Kills',
    pillar_3_desc: 'RaidBrain explica objetiva y diplomáticamente qué falló en el combate, para que la hermandad ajuste tácticas sin peleas en el chat de voz.',

    // Pricing
    pricing_badge: 'Precios Justos y Transparentes',
    pricing_title: 'Recupera tu cuota mensual en una sola noche',
    pricing_desc: 'Un solo snipe exitoso o un wipe evitado cubre el coste de inmediato. Cancela en cualquier momento con un solo clic.',
    pricing_viral_badge: 'CAMPAÑA DE DESCUENTO VIRAL',
    pricing_viral_desc: '¡Comparte en Instagram Story o TikTok y obtén 25% de descuento al instante!',
    pricing_viral_btn: 'DESBLOQUEAR 25% DE DESCUENTO',
    pricing_active_coupon: '25% Descuento social activo',
    pricing_security: 'Pago seguro vía Stripe • IVA incluido',
    pricing_cta_bundle: 'Obtener Acceso Champion',
    pricing_cta_pro: 'Prueba Gratis de 24 Horas',
    pricing_cta_guild: 'Añadir a Servidor de Discord',

    // FAQ
    faq_title: 'Preguntas Frecuentes',
    faq_q1: '¿Es 100% legal según los términos de Blizzard?',
    faq_a1: 'Sí, al 100%. Solo utilizamos la API oficial Battle.net de Blizzard y los endpoints públicos de Warcraft Logs. No modificamos memoria ni archivos del juego.',
    faq_q2: '¿Funciona tanto en WoW: Forever como en Retail?',
    faq_a2: '¡Sí! Keep or Toss incluye bases de datos específicas de Classic+ (límite nivel 60, nuevas recetas), mientras que FlipRadar y RaidBrain funcionan en Classic+, Classic Era y The War Within.',
    faq_q3: '¿Cómo funciona el bot de Discord?',
    faq_a3: 'Simplemente invita al bot RaidBrain a tu servidor de Discord y pega el enlace de Warcraft Logs de tu hermandad. Cuando se suba el registro, el bot publicará un resumen en 3 puntos en menos de 15 segundos.',

    // Footer
    footer_brand: 'Parte de Guud Games y Bruce Ventures',
    footer_support: 'Soporte y Contacto (info@guud.games)',

    // Social Modal
    modal_badge: 'Recompensas Sociales Virales',
    modal_title: 'Obtén un 25% de Descuento en Todo',
    modal_desc: 'Comparte con tu comunidad en Instagram Story o TikTok y desbloquea al instante un 25% de descuento en todos los planes.',
    modal_tab_ig: 'Instagram Story',
    modal_tab_tt: 'Vídeo de TikTok',
    modal_btn_verify: 'Verificar y Desbloquear 25% Descuento',
  },

  da: {
    // Top banner
    banner_live: 'WoW: Forever Er Live!',
    banner_desc: 'Keep or Toss™ opdateret med samtlige 1.000+ nye Classic+ opskrifter og råvarer.',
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
    hero_title_1: 'Tjen Mere Guld.',
    hero_title_2: 'Undgå Dumme Wipes.',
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

    // Feature Pillars (with aliases)
    feat_1_title: 'Ingen Addon Bloat',
    feat_1_desc: 'Modsat TradeSkillMaster (TSM) der sluger 500 MB RAM og gør loading-skærme uendelige, kører vores analyse i en lynhurtig browser-fane.',
    pillar_1_title: 'Ingen Addon Bloat',
    pillar_1_desc: 'Modsat TradeSkillMaster (TSM) der sluger 500 MB RAM og gør loading-skærme uendelige, kører vores analyse i en lynhurtig browser-fane.',

    feat_2_title: 'Warband Cross-Realm Guld',
    feat_2_desc: 'Flyt guld og varer mellem servere lovligt via Blizzards nye Warband Bank. Find store prisforskelle mellem servere.',
    pillar_2_title: 'Warband Cross-Realm Guld',
    pillar_2_desc: 'Flyt guld og varer mellem servere lovligt via Blizzards nye Warband Bank. Find store prisforskelle mellem servere.',

    feat_3_title: 'Mindre Drama, Flere Kills',
    feat_3_desc: 'RaidBrain forklarer objektivt og diplomatisk hvad der gik galt, så guilden kan justere taktikken uden skænderier i voice-chatten.',
    pillar_3_title: 'Mindre Drama, Flere Kills',
    pillar_3_desc: 'RaidBrain forklarer objektivt og diplomatisk hvad der gik galt, så guilden kan justere taktikken uden skænderier i voice-chatten.',

    // Pricing
    pricing_badge: 'Fair & Gennemsigtig Prissætning',
    pricing_title: 'Tjen din månedspris hjem på én enkelt aften',
    pricing_desc: 'Et enkelt vellykket snipe eller et sparet repair-bill wipe dækker omkostningen med det samme. Ingen binding.',
    pricing_viral_badge: 'VIRAL RABAT KAMPAGNE',
    pricing_viral_desc: 'Del på Instagram Story eller TikTok – Få 25% rabat med det samme!',
    pricing_viral_btn: 'LÅS 25% RABAT OP',
    pricing_active_coupon: '25% Social rabat er aktiv',
    pricing_security: 'Sikker betaling via Stripe • Dansk moms inkluderet',
    pricing_cta_bundle: 'Få Champion Adgang Nu',
    pricing_cta_pro: 'Start 24 timers prøveperiode',
    pricing_cta_guild: 'Tilføj til Discord Server',

    // FAQ
    faq_title: 'Ofte Stillede Spørgsmål',
    faq_q1: 'Er det lovligt ifølge Blizzard ToS?',
    faq_a1: 'Ja, 100%. Vi anvender kun Blizzards officielle Battle.net Game Data API og Warcraft Logs offentlige endpoints. Der foretages ingen modifikation af WoW-klientens hukommelse eller filer.',
    faq_q2: 'Fungerer det både på WoW: Forever og Retail?',
    faq_a2: 'Ja! Keep or Toss indeholder specifikke Forever / Classic+ tabeller (level 60 cap, nye zones og opskrifter), mens FlipRadar og RaidBrain fungerer på tværs af både Forever, Classic og The War Within.',
    faq_q3: 'Hvordan virker Discord botten?',
    faq_a3: 'Du inviterer blot RaidBrain botten til jeres Discord server og indtaster jeres Warcraft Logs guild-URL. Når loggen uploades under raidet, poster botten automatisk et lynhurtigt 3-punkts debrief.',

    // Footer
    footer_brand: 'En del af Guud Games & Bruce Ventures',
    footer_support: 'Support & Kontakt (info@guud.games)',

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

  const currency = lang === 'da' ? 'kr' : '€';

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, currency }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
