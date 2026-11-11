export interface WowItem {
  id: string;
  name: string;
  name_de: string;
  name_fr: string;
  name_es: string;
  name_da: string;
  quality: 'poor' | 'common' | 'uncommon' | 'rare' | 'epic';
  icon: string;
  verdict: 'KEEP' | 'TOSS' | 'AUCTION';
  vendorPrice: string;
  ahMedianPrice: string;
  category: 'Crafting' | 'Quest Item' | 'Consumable' | 'Reputation' | 'Gear';
  reason_en: string;
  reason_de: string;
  reason_fr: string;
  reason_es: string;
  reason_da: string;
  foreverNote_en: string;
  foreverNote_de: string;
  foreverNote_fr: string;
  foreverNote_es: string;
  foreverNote_da: string;
}

export const FOREVER_ITEMS: WowItem[] = [
  {
    id: '1',
    name: 'Larval Acid',
    name_de: 'Larvensäure',
    name_fr: 'Acide larvaire',
    name_es: 'Ácido larvario',
    name_da: 'Larval Acid',
    quality: 'uncommon',
    icon: '🐛',
    verdict: 'KEEP',
    vendorPrice: '2s 50c',
    ahMedianPrice: '12g 50s',
    category: 'Crafting',
    reason_en: 'Critical reagent for Hide of the Wild and Greater Nature Resistance gear.',
    reason_de: 'Kritische Reagenz für Balg der Wildnis und Naturresistenz-Ausrüstung.',
    reason_fr: 'Composant critique pour Peau du fauve et équipement résistance nature.',
    reason_es: 'Reactivo clave para Pellejo de lo Salvaje y equipo de resistencia a la naturaleza.',
    reason_da: 'Kritisk reagens til Hide of the Wild og Nature Resistance gear.',
    foreverNote_en: 'Demand surges in new Forever Level 60 raid progression!',
    foreverNote_de: 'Sehr hohe Nachfrage in der neuen Forever Level 60 Raid-Progression!',
    foreverNote_fr: 'Forte hausse de la demande dans la progression de raid niveau 60 Forever !',
    foreverNote_es: '¡Gran aumento de demanda en la progresión de bandas nivel 60 Forever!',
    foreverNote_da: 'Kæmpe efterspørgsel i den nye Forever Level 60 raid progression!'
  },
  {
    id: '2',
    name: 'Ruined Ogre Chitin',
    name_de: 'Ruiniertes Ogerchitin',
    name_fr: 'Chitine d\'ogre abîmée',
    name_es: 'Quitina de ogro arruinada',
    name_da: 'Ruined Ogre Chitin',
    quality: 'poor',
    icon: '🪨',
    verdict: 'TOSS',
    vendorPrice: '85s 10c',
    ahMedianPrice: '0g',
    category: 'Quest Item',
    reason_en: 'Pure grey vendor junk. Sell directly to vendor for free gold.',
    reason_de: 'Reiner grauer Händlerschrott. Direkt beim Händler für freies Gold verkaufen.',
    reason_fr: 'Camelote grise sans utilité. Vendez-le directement au marchand pour des pièces d\'or.',
    reason_es: 'Basura gris común. Véndelo directamente al comerciante por oro gratis.',
    reason_da: 'Rent gråt junk item. Sælg direkte til vendor for fri guld.',
    foreverNote_en: 'Has no active questline in WoW: Forever.',
    foreverNote_de: 'Hat keine aktive Questreihe in WoW: Forever.',
    foreverNote_fr: 'Aucune suite de quêtes active dans WoW: Forever.',
    foreverNote_es: 'No tiene cadena de misiones activa en WoW: Forever.',
    foreverNote_da: 'Har ingen aktiv questline i WoW: Forever.'
  },
  {
    id: '3',
    name: 'Felcloth',
    name_de: 'Teufelsstoff',
    name_fr: 'Étoffes gangrenées',
    name_es: 'Paño vil',
    name_da: 'Felcloth',
    quality: 'uncommon',
    icon: '🧵',
    verdict: 'AUCTION',
    vendorPrice: '15s 00c',
    ahMedianPrice: '8g 20s',
    category: 'Crafting',
    reason_en: 'Cleansed into Mooncloth by Tailors. Constant high demand.',
    reason_de: 'Wird von Schneidern zu Mondstoff geläutert. Hohe Dauer-Nachfrage.',
    reason_fr: 'Purifié en étoffe lunaire par les tailleurs. Très forte demande continue.',
    reason_es: 'Purificado en tela lunar por sastres. Demanda constante muy alta.',
    reason_da: 'Renses til Mooncloth af Tailors. Konstant høj efterspørgsel.',
    foreverNote_en: 'Required for new Shadow-resist patterns in Hyjal.',
    foreverNote_de: 'Wird für neue Schattenresistenz-Muster in Hyjal benötigt.',
    foreverNote_fr: 'Requis pour les nouveaux patrons de résistance à l\'ombre à Hyjal.',
    foreverNote_es: 'Requerido para nuevos patrones de resistencia a las sombras en Hyjal.',
    foreverNote_da: 'Påkrævet til nye Shadow-resist opskrifter i Hyjal.'
  },
  {
    id: '4',
    name: 'Black Lotus',
    name_de: 'Schwarzer Lotus',
    name_fr: 'Lotus noir',
    name_es: 'Loto negro',
    name_da: 'Black Lotus',
    quality: 'rare',
    icon: '🌸',
    verdict: 'KEEP',
    vendorPrice: '25s 00c',
    ahMedianPrice: '165g 00s',
    category: 'Crafting',
    reason_en: 'Most valuable raid herb for Flask of Supreme Power and Titans.',
    reason_de: 'Wertvollste Alchemie-Pflanze für Fläschchen der Titanen und Oberste Macht.',
    reason_fr: 'Herbe de raid suprême pour les flacons de titans et puissance suprême.',
    reason_es: 'Hierba suprema para los frascos de titanes y poder supremo.',
    reason_da: 'Det mest værdifulde raid-urt til Flask of Supreme Power og Titans.',
    foreverNote_en: 'New dynamic spawns in Forever - store them for AQ & Naxx reset!',
    foreverNote_de: 'Neue dynamische Spawns in Forever - für AQ & Naxx aufbewahren!',
    foreverNote_fr: 'Nouveaux points d\'apparition dynamiques - à stocker pour AQ & Naxx !',
    foreverNote_es: 'Nuevos puntos de aparición dinámicos - ¡guárdalos para AQ y Naxx!',
    foreverNote_da: 'Nye dynamiske spawns i Forever - gem dem til AQ & Naxx resets!'
  },
  {
    id: '5',
    name: 'Staff of Jordan',
    name_de: 'Stab von Jordan',
    name_fr: 'Bâton de Jordan',
    name_es: 'Bastón de Jordan',
    name_da: 'Staff of Jordan',
    quality: 'epic',
    icon: '🪄',
    verdict: 'AUCTION',
    vendorPrice: '3g 80s',
    ahMedianPrice: '280g 00s',
    category: 'Gear',
    reason_en: 'Legendary level 35 caster BoE. Always sell on the auction house to twinks.',
    reason_de: 'Legendärer Level 35 BoE Zauberstab. Immer im Auktionshaus an Twinks verkaufen.',
    reason_fr: 'Bâton BoE légendaire niveau 35. À vendre absolument à l\'hôtel des ventes.',
    reason_es: 'Bastón épico BoE legendario nv 35. Véndelo siempre en subasta a twinks.',
    reason_da: 'Legendarisk level 35 caster BoE. Sælg altid på auktionshuset til twinks.',
    foreverNote_en: 'Extremely lucrative with cross-realm Warband gold transfer!',
    foreverNote_de: 'Extrem lukrativ durch realmübergreifenden Kriegsmeuten-Transfer!',
    foreverNote_fr: 'Extrêmement rentable avec les transferts de bataillon inter-royaumes !',
    foreverNote_es: '¡Extremadamente lucrativo con la transferencia de tropas entre reinos!',
    foreverNote_da: 'Ekstremt lukrativt med cross-realm Warband guldoverførsel!'
  },
  {
    id: '6',
    name: 'Tender Wolf Meat',
    name_de: 'Zartes Wolfsfleisch',
    name_fr: 'Viande de loup tendre',
    name_es: 'Carne tierna de lobo',
    name_da: 'Tender Wolf Meat',
    quality: 'common',
    icon: '🥩',
    verdict: 'KEEP',
    vendorPrice: '1s 20c',
    ahMedianPrice: '3g 40s',
    category: 'Consumable',
    reason_en: 'Used for Level 45+ Cooking leveling (Tender Wolf Steak). High market turnover.',
    reason_de: 'Benötigt zum Kochen Skill 225+ (Zartes Wolfssteak). Hoher Marktdurchsatz.',
    reason_fr: 'Utilisé pour monter Cuisine 225+ (Steak de loup tendre). Forte rotation marchande.',
    reason_es: 'Usado para subir Cocina 225+ (Bistec de lobo tierno). Alta rotación en subasta.',
    reason_da: 'Bruges til Level 45+ Cooking leveling (Tender Wolf Steak). Stor omsætning.',
    foreverNote_en: 'High buyouts from power-levelers reaching level 60.',
    foreverNote_de: 'Hohe Sofortkäufe durch Power-Leveler, die Stufe 60 erreichen.',
    foreverNote_fr: 'Rachat immédiat par les joueurs qui montent rapidement niveau 60.',
    foreverNote_es: 'Compras masivas por jugadores que suben rápido a nivel 60.',
    foreverNote_da: 'Hurtigt salg til power-levelers der rammer level 60.'
  }
];
