import { NextRequest, NextResponse } from 'next/server';
import { getLiveArbitrageDeals, isBlizzardConfigured } from '@/lib/blizzard-ah';

export async function GET(req: NextRequest) {
  if (!isBlizzardConfigured()) {
    return NextResponse.json(
      {
        status: 'unconfigured',
        error: 'Blizzard Battle.net API credentials (BLIZZARD_CLIENT_ID / BLIZZARD_CLIENT_SECRET) mangler i miljøvariablerne.',
        updatedAt: new Date().toISOString(),
        totalFound: 0,
        deals: [],
      },
      { status: 503 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const region = searchParams.get('region') || 'all';
    const category = searchParams.get('category') || 'all';
    const minProfit = parseInt(searchParams.get('minProfit') || '0', 10);
    const search = (searchParams.get('search') || '').toLowerCase().trim();
    const forceRefresh = searchParams.get('refresh') === '1';

    const { deals, updatedAt } = await getLiveArbitrageDeals(forceRefresh);

    const filtered = deals.filter((deal) => {
      if (region !== 'all' && deal.region.toLowerCase() !== region.toLowerCase()) {
        return false;
      }
      if (category !== 'all' && deal.category.toLowerCase() !== category.toLowerCase()) {
        return false;
      }
      if (minProfit > 0 && deal.estProfitGold < minProfit) {
        return false;
      }
      if (
        search &&
        !deal.itemName.toLowerCase().includes(search) &&
        !deal.sourceRealm.toLowerCase().includes(search) &&
        !deal.targetRealm.toLowerCase().includes(search)
      ) {
        return false;
      }
      return true;
    });

    return NextResponse.json(
      {
        status: 'live',
        updatedAt,
        totalFound: filtered.length,
        deals: filtered,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=3600',
        },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Ukendt fejl ved hentning af Blizzard AH data';
    return NextResponse.json(
      {
        status: 'error',
        error: message,
        updatedAt: new Date().toISOString(),
        totalFound: 0,
        deals: [],
      },
      { status: 500 }
    );
  }
}
