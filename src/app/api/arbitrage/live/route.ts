import { NextRequest, NextResponse } from 'next/server';
import { ARBITRAGE_DEALS, ArbitrageDeal } from '@/data/arbitrage';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const region = searchParams.get('region') || 'all';
  const category = searchParams.get('category') || 'all';
  const minProfit = parseInt(searchParams.get('minProfit') || '0', 10);
  const search = (searchParams.get('search') || '').toLowerCase().trim();

  // Filter deals
  let filtered = ARBITRAGE_DEALS.filter((deal) => {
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

  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    totalFound: filtered.length,
    deals: filtered,
  });
}
