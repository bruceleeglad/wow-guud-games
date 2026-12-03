import { ArbitrageDeal } from '@/data/arbitrage';

interface BlizzardToken {
  accessToken: string;
  expiresAt: number;
}

interface RealmTarget {
  id: number;
  name: string;
  region: 'EU' | 'US';
}

// Curated high-liquidity & price-spread connected realms (Retail EU & US)
const REALMS: RealmTarget[] = [
  // EU
  { id: 3391, name: 'Silvermoon (EU)', region: 'EU' },
  { id: 1084, name: 'Tarren Mill (EU)', region: 'EU' },
  { id: 1403, name: 'Draenor (EU)', region: 'EU' },
  { id: 1305, name: 'Kazzak (EU)', region: 'EU' },
  { id: 1329, name: 'Ravencrest (EU)', region: 'EU' },
  { id: 3702, name: 'Argent Dawn (EU)', region: 'EU' },
  // US
  { id: 3676, name: 'Area 52 (US)', region: 'US' },
  { id: 60, name: 'Stormrage (US)', region: 'US' },
  { id: 57, name: 'Illidan (US)', region: 'US' },
  { id: 11, name: 'Tichondrius (US)', region: 'US' },
  { id: 76, name: 'Sargeras (US)', region: 'US' },
  { id: 3675, name: 'Moon Guard (US)', region: 'US' },
];

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 min cache

let tokenCache: BlizzardToken | null = null;
let dealsCache: { deals: ArbitrageDeal[]; updatedAt: string; expiresAt: number } | null = null;
const itemMetaCache = new Map<number, { name: string; quality: ArbitrageDeal['itemQuality']; category: ArbitrageDeal['category']; icon: string }>();

export function isBlizzardConfigured(): boolean {
  return Boolean(process.env.BLIZZARD_CLIENT_ID && process.env.BLIZZARD_CLIENT_SECRET);
}

async function getAccessToken(): Promise<string> {
  if (tokenCache && Date.now() < tokenCache.expiresAt - 60_000) {
    return tokenCache.accessToken;
  }

  const clientId = process.env.BLIZZARD_CLIENT_ID!;
  const clientSecret = process.env.BLIZZARD_CLIENT_SECRET!;
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const res = await fetch('https://oauth.battle.net/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Battle.net OAuth failed (${res.status})`);
  }

  const data = await res.json();
  tokenCache = {
    accessToken: data.access_token,
    expiresAt: Date.now() + (data.expires_in || 3600) * 1000,
  };
  return tokenCache.accessToken;
}

async function fetchRealmAuctions(realm: RealmTarget, token: string) {
  const reg = realm.region.toLowerCase();
  const url = `https://${reg}.api.blizzard.com/data/wow/connected-realm/${realm.id}/auctions?namespace=dynamic-${reg}&locale=en_US`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });

  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data.auctions) ? data.auctions : [];
}

function mapCategory(itemClassId?: number): { category: ArbitrageDeal['category']; icon: string } {
  switch (itemClassId) {
    case 2:
    case 4:
      return { category: 'gear', icon: '⚔️' };
    case 9:
      return { category: 'recipes', icon: '📜' };
    case 15:
      return { category: 'mounts', icon: '🐉' };
    case 17:
      return { category: 'pets', icon: '🐾' };
    default:
      return { category: 'mats', icon: '📦' };
  }
}

function mapQuality(type?: string): ArbitrageDeal['itemQuality'] {
  switch (type?.toUpperCase()) {
    case 'EPIC':
      return 'epic';
    case 'RARE':
      return 'rare';
    case 'UNCOMMON':
      return 'uncommon';
    default:
      return 'common';
  }
}

async function getItemMeta(itemId: number, region: 'EU' | 'US', token: string) {
  const cached = itemMetaCache.get(itemId);
  if (cached) return cached;

  const reg = region.toLowerCase();
  const res = await fetch(
    `https://${reg}.api.blizzard.com/data/wow/item/${itemId}?namespace=static-${reg}&locale=en_US`,
    { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' }
  );

  if (!res.ok) {
    return { name: `Item #${itemId}`, quality: 'common' as const, category: 'mats' as const, icon: '📦' };
  }

  const data = await res.json();
  const { category, icon } = mapCategory(data.item_class?.id);
  const meta = {
    name: data.name || `Item #${itemId}`,
    quality: mapQuality(data.quality?.type),
    category,
    icon,
  };
  itemMetaCache.set(itemId, meta);
  return meta;
}

export async function getLiveArbitrageDeals(forceRefresh = false): Promise<{
  deals: ArbitrageDeal[];
  updatedAt: string;
}> {
  if (!forceRefresh && dealsCache && Date.now() < dealsCache.expiresAt) {
    return { deals: dealsCache.deals, updatedAt: dealsCache.updatedAt };
  }

  const token = await getAccessToken();

  const realmSnapshots = await Promise.all(
    REALMS.map(async (realm) => ({
      realm,
      auctions: await fetchRealmAuctions(realm, token),
    }))
  );

  const priceMap = new Map<number, Record<'EU' | 'US', Map<string, number>>>();

  for (const { realm, auctions } of realmSnapshots) {
    for (const auc of auctions) {
      const itemId = auc.item?.id;
      const copper = auc.buyout || auc.unit_price;
      if (!itemId || !copper || copper <= 0) continue;

      const gold = Math.round(copper / 10000);
      if (gold < 500) continue;

      let regEntry = priceMap.get(itemId);
      if (!regEntry) {
        regEntry = { EU: new Map(), US: new Map() };
        priceMap.set(itemId, regEntry);
      }

      const realmPrices = regEntry[realm.region];
      const prev = realmPrices.get(realm.name);
      if (prev === undefined || gold < prev) {
        realmPrices.set(realm.name, gold);
      }
    }
  }

  interface RawSpread {
    itemId: number;
    region: 'EU' | 'US';
    sourceRealm: string;
    sourcePriceGold: number;
    targetRealm: string;
    targetPriceGold: number;
    estProfitGold: number;
    roiPercent: number;
  }

  const spreads: RawSpread[] = [];

  for (const [itemId, regions] of priceMap.entries()) {
    for (const region of ['EU', 'US'] as const) {
      const entries = Array.from(regions[region].entries());
      // Require presence on at least 3 realms to filter out single-realm troll listings
      if (entries.length < 3) continue;

      entries.sort((a, b) => a[1] - b[1]);
      const [sourceRealm, sourcePriceGold] = entries[0];
      // Use second-highest realm price as realistic target (avoids 10M gold-cap outliers)
      const [targetRealm, targetPriceGold] = entries[entries.length - 2];

      if (targetPriceGold > 500_000) continue;

      // 5% AH cut
      const netSell = Math.floor(targetPriceGold * 0.95);
      const estProfitGold = netSell - sourcePriceGold;
      const roiPercent = Math.round((estProfitGold / sourcePriceGold) * 100);

      if (estProfitGold >= 2500 && roiPercent >= 25 && roiPercent <= 800) {
        spreads.push({
          itemId,
          region,
          sourceRealm,
          sourcePriceGold,
          targetRealm,
          targetPriceGold,
          estProfitGold,
          roiPercent,
        });
      }
    }
  }

  spreads.sort((a, b) => b.estProfitGold - a.estProfitGold);
  const topSpreads = spreads.slice(0, 25);

  const deals: ArbitrageDeal[] = await Promise.all(
    topSpreads.map(async (s, idx) => {
      const meta = await getItemMeta(s.itemId, s.region, token);
      return {
        id: `live-${s.region.toLowerCase()}-${s.itemId}-${idx}`,
        itemName: meta.name,
        itemQuality: meta.quality,
        icon: meta.icon,
        category: meta.category,
        region: s.region,
        sourceRealm: s.sourceRealm,
        sourcePriceGold: s.sourcePriceGold,
        targetRealm: s.targetRealm,
        targetPriceGold: s.targetPriceGold,
        estProfitGold: s.estProfitGold,
        roiPercent: s.roiPercent,
        volumeScore: s.estProfitGold > 50000 ? 'Lav' : s.estProfitGold > 15000 ? 'Medium' : 'Høj',
        warbandReady: true,
        detectedMinutesAgo: 0,
        tsmString: `i:${s.itemId}`,
      };
    })
  );

  const updatedAt = new Date().toISOString();
  dealsCache = {
    deals,
    updatedAt,
    expiresAt: Date.now() + CACHE_TTL_MS,
  };

  return { deals, updatedAt };
}
