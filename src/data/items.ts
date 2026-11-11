export interface WowItem {
  id: string;
  name: string;
  name_de?: string;
  name_fr?: string;
  name_es?: string;
  quality: 'poor' | 'common' | 'uncommon' | 'rare' | 'epic';
  icon: string;
  verdict: 'KEEP' | 'TOSS' | 'AUCTION';
  vendorPrice: string;
  ahMedianPrice: string;
  category: 'Crafting' | 'Quest Item' | 'Consumable' | 'Reputation' | 'Gear';
  reason: string;
  reason_de?: string;
  reason_fr?: string;
  reason_es?: string;
  foreverNote?: string;
}

export const FOREVER_ITEMS: WowItem[] = [
  {
    id: '1',
    name: 'Larval Acid',
    name_de: 'Larvensäure',
    name_fr: 'Acide larvaire',
    name_es: 'Ácido larvario',
    quality: 'uncommon',
    icon: '🐛',
    verdict: 'KEEP',
    vendorPrice: '2s 50c',
    ahMedianPrice: '12g 50s',
    category: 'Crafting',
    reason: 'Kritisk reagens til Hide of the Wild og Nature Resistance gear.',
    reason_de: 'Kritische Reagenz für Balg der Wildnis und Naturresistenz-Ausrüstung.',
    reason_fr: 'Composant critique pour Peau du fauve et équipement résistance nature.',
    reason_es: 'Reactivo clave para Pellejo de lo Salvaje y equipo de resistencia a la naturaleza.',
    foreverNote: 'Demand surges in new Forever Level 60 raid progression!'
  },
  {
    id: '2',
    name: 'Ruined Ogre Chitin',
    name_de: 'Ruiniertes Ogerchitin',
    name_fr: 'Chitine d\'ogre abîmée',
    name_es: 'Quitina de ogro arruinada',
    quality: 'poor',
    icon: '🪨',
    verdict: 'TOSS',
    vendorPrice: '85s 10c',
    ahMedianPrice: '0g',
    category: 'Quest Item',
    reason: 'Rent gråt junk item. Sælg direkte til vendor for fri guld.',
    reason_de: 'Reiner grauer Müll-Gegenstand. Direkt beim Händler für Gold verkaufen.',
    reason_fr: 'Objet gris sans valeur. Vendez-le directement au marchand pour de l\'or.',
    reason_es: 'Objeto gris de basura. Véndelo directamente al vendedor por oro fácil.',
    foreverNote: 'Has no active questline in WoW: Forever.'
  },
  {
    id: '3',
    name: 'Felcloth',
    name_de: 'Teufelsstoff',
    name_fr: 'Étoffes gangrenées',
    name_es: 'Paño vil',
    quality: 'uncommon',
    icon: '🧵',
    verdict: 'AUCTION',
    vendorPrice: '15s 00c',
    ahMedianPrice: '8g 20s',
    category: 'Crafting',
    reason: 'Renses til Mooncloth af Tailors. Konstant høj efterspørgsel.',
    reason_de: 'Wird von Schneidern zu Mondstoff geläutert. Hohe Dauer-Nachfrage.',
    reason_fr: 'Purifié en étoffe lunaire par les tailleurs. Très forte demande continue.',
    reason_es: 'Purificado en tela lunar por sastres. Demanda constante muy alta.',
    foreverNote: 'Required for new Shadow-resist patterns in Hyjal.'
  },
  {
    id: '4',
    name: 'Black Lotus',
    name_de: 'Schwarzer Lotus',
    name_fr: 'Lotus noir',
    name_es: 'Loto negro',
    quality: 'rare',
    icon: '🌸',
    verdict: 'KEEP',
    vendorPrice: '25s 00c',
    ahMedianPrice: '165g 00s',
    category: 'Crafting',
    reason: 'Det mest værdifulde flus-materiale til Flask of Supreme Power og Titans.',
    reason_de: 'Wertvollste Alchemie-Pflanze für Fläschchen der Titanen und Oberste Macht.',
    reason_fr: 'Herbe la plus précieuse pour les flacons de titans et puissance suprême.',
    reason_es: 'Hierba más valiosa para los frascos de titanes y poder supremo.',
    foreverNote: 'New dynamic spawns in Forever - store them for AQ & Naxx reset!'
  },
  {
    id: '5',
    name: 'Staff of Jordan',
    name_de: 'Stab von Jordan',
    name_fr: 'Bâton de Jordan',
    name_es: 'Bastón de Jordan',
    quality: 'epic',
    icon: '🪄',
    verdict: 'AUCTION',
    vendorPrice: '3g 80s',
    ahMedianPrice: '280g 00s',
    category: 'Gear',
    reason: 'Legendarisk level 35 caster BoE. Sælg altid på auktionshuset til twinks.',
    reason_de: 'Legendärer Level 35 BoE Zauberstab. Immer im Auktionshaus an Twinks verkaufen.',
    reason_fr: 'Bâton BoE légendaire niveau 35. À vendre absolument à l\'hôtel des ventes.',
    reason_es: 'Bastón épico BoE legendario nv 35. Véndelo siempre en subasta a twinks.',
    foreverNote: 'Extremely lucrative with cross-realm Warband gold transfer!'
  },
  {
    id: '6',
    name: 'Tender Wolf Meat',
    name_de: 'Zartes Wolfsfleisch',
    name_fr: 'Viande de loup tendre',
    name_es: 'Carne tierna de lobo',
    quality: 'common',
    icon: '🥩',
    verdict: 'KEEP',
    vendorPrice: '1s 20c',
    ahMedianPrice: '3g 40s',
    category: 'Consumable',
    reason: 'Bruges til Level 45+ Cooking leveling (Tender Wolf Steak). Stor omsætning.',
    reason_de: 'Benötigt zum Kochen Skill 225+ (Zartes Wolfssteak). Hoher Durchsatz.',
    reason_fr: 'Utilisé pour monter Cuisine 225+ (Steak de loup tendre). Très recherché.',
    reason_es: 'Usado para subir Cocina 225+ (Bistec de lobo tierno). Alta rotación.',
    foreverNote: 'High buyouts from power-levelers reaching level 60.'
  }
];
