export interface DungeonFarm {
  id: string;
  name: string;
  flavor: 'retail' | 'classic';
  tier: 'S' | 'A' | 'B';
  avgRunMinutes: number;
  estGoldPerHour: string;
  notableDrops: {
    name: string;
    action: 'KEEP' | 'FLIP' | 'VENDOR';
    reason: string;
  }[];
  tip: string;
}

export const DUNGEON_FARMS: DungeonFarm[] = [
  {
    id: 'zul-farrak',
    name: "Zul'Farrak",
    flavor: 'classic',
    tier: 'S',
    avgRunMinutes: 12,
    estGoldPerHour: '45–75g/h',
    notableDrops: [
      { name: 'Mageweave Cloth', action: 'FLIP', reason: 'Stack in 20s for steady AH demand' },
      { name: 'Troll BoE Greens/Blues', action: 'FLIP', reason: 'Check mog/twink pricing before vendoring' },
      { name: 'Junk Weapons & Armor', action: 'VENDOR', reason: 'Safe raw gold with Auto-Vendor' },
    ],
    tip: 'Pull graveyard trolls cleanly in packs; prioritize cloth and rare BoE weapons.',
  },
  {
    id: 'maraudon',
    name: 'Maraudon (Princess)',
    flavor: 'classic',
    tier: 'S',
    avgRunMinutes: 10,
    estGoldPerHour: '55–90g/h',
    notableDrops: [
      { name: 'Ghost Mushroom / Blindweed', action: 'KEEP', reason: 'Top alchemy mats — spikes before raid night' },
      { name: 'Solid Stone & Mithril', action: 'FLIP', reason: 'Strong engineering/crafting margins' },
      { name: 'Boss Blues', action: 'VENDOR', reason: 'Reliable raw vendor payout every reset' },
    ],
    tip: 'Reset cap is 5/hr — combine with herbalism/mining nodes along the route.',
  },
  {
    id: 'stratholme-live',
    name: 'Stratholme (Live Side)',
    flavor: 'classic',
    tier: 'A',
    avgRunMinutes: 25,
    estGoldPerHour: '60–110g/h',
    notableDrops: [
      { name: 'Righteous Orb', action: 'FLIP', reason: 'High-ticket Crusader enchant material' },
      { name: 'Runecloth', action: 'KEEP', reason: 'Bulk rep turn-ins & tailoring flips' },
      { name: 'Rare BoE Patterns', action: 'FLIP', reason: 'List cross-realm/long duration on AH' },
    ],
    tip: 'Best done in a fast 2–3 player split or tank-led farm; orbs drive the spike.',
  },
  {
    id: 'retail-legacy-boe',
    name: 'Dragonflight / TWW Legacy Mog Runs',
    flavor: 'retail',
    tier: 'A',
    avgRunMinutes: 14,
    estGoldPerHour: '18,000–45,000g/h',
    notableDrops: [
      { name: 'Rare Transmog BoE Epics', action: 'FLIP', reason: 'Compare EU/US spreads on FlipRadar & move via Warband Bank' },
      { name: 'Battle Pets & Recipes', action: 'FLIP', reason: 'Zero transfer fee across realms' },
      { name: 'Old Soulbound Gear', action: 'VENDOR', reason: 'Fast raw gold floor per lockout' },
    ],
    tip: 'Never vendor a unique-appearance BoE without checking FlipRadar cross-realm spreads.',
  },
];
