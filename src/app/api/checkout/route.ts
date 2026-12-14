import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { planId = 'flipradar', discountCode } = body;

    const PLANS: Record<string, { name: string; priceDkk: number; desc: string }> = {
      flipradar: {
        name: 'FlipRadar Pro (WoW: Forever & Retail)',
        priceDkk: 39,
        desc: 'Real-time Cross-Realm AH Arbitrage, Warband Snipe Alerts & Keep or Toss™ Pro.',
      },
      bundle: {
        name: 'Champion All-Access Bundle',
        priceDkk: 69,
        desc: 'Komplet pakke: Både FlipRadar Pro og RaidBrain Guild Discord AI bot.',
      },
      raidbrain: {
        name: 'RaidBrain Guild (AI Combat Debrief Bot)',
        priceDkk: 55,
        desc: 'AI Discord bot med automatisk Warcraft Logs analyse og combat debrief efter wipes.',
      },
    };

    const targetPlan = PLANS[planId] || PLANS['bundle'];
    const isDiscounted =
      discountCode &&
      ['IGSTORY25', 'TIKTOK25', 'SOCIAL25'].includes(String(discountCode).toUpperCase());

    const finalPriceDkk = isDiscounted
      ? Math.round(targetPlan.priceDkk * 0.75)
      : targetPlan.priceDkk;

    const orderId = `WOW-${planId.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;

    const host = req.headers.get('host') || 'wow.guud.games';
    const protocol = host.includes('localhost') ? 'http' : 'https';
    const baseUrl = `${protocol}://${host}`;

    const planDisplayName = `${targetPlan.name}${isDiscounted ? ' (-25% Social Rabat)' : ''}`;

    // 1. Forsøg direkte native Stripe Checkout hvis valid live/test key er sat
    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (stripeKey && stripeKey.startsWith('sk_') && !stripeKey.includes('[SENSITIVE]')) {
      try {
        const stripe = new Stripe(stripeKey, { apiVersion: '2023-10-16' as any });
        const session = await stripe.checkout.sessions.create({
          line_items: [
            {
              price_data: {
                currency: 'dkk',
                product_data: {
                  name: planDisplayName,
                  description: targetPlan.desc,
                },
                unit_amount: Math.round(finalPriceDkk * 100),
                recurring: { interval: 'month' },
              },
              quantity: 1,
            },
          ],
          mode: 'subscription',
          success_url: `${baseUrl}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${baseUrl}/pricing`,
          client_reference_id: orderId,
          metadata: {
            orderId,
            planId,
            discountCode: isDiscounted ? String(discountCode) : '',
            service: 'wow.guud.games',
          },
          branding_settings: {
            display_name: 'WoW: Guud Games',
          },
        });

        if (session.url) {
          return NextResponse.json({ url: session.url });
        }
      } catch (nativeErr) {
        console.warn('Native Stripe forsøg fejlede, falder tilbage på produktions-gateway:', nativeErr);
      }
    }

    // 2. Fallback til produktions-gatewayen med præcist specificeret produkt og uden tøjstørrelser
    const gatewayRes = await fetch('https://tee-pusher.shop/api/stripe-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId,
        source: 'wow',
        displayName: 'WoW: Guud Games',
        customerName: 'WoW Guud Games Abonnent',
        email: 'abonnent@wow.guud.games',
        orderDescription: `WoW Guud Games - ${planDisplayName}`,
        items: [
          {
            id: planId,
            productName: planDisplayName,
            description: targetPlan.desc,
            price: finalPriceDkk,
            qty: 1,
          },
        ],
        successUrl: `${baseUrl}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${baseUrl}/pricing`,
      }),
    });

    const data = await gatewayRes.json();
    if (!gatewayRes.ok || !data.url) {
      throw new Error(data.error || 'Kunne ikke oprette Stripe session via gateway');
    }

    return NextResponse.json({ url: data.url });
  } catch (err: any) {
    console.error('Stripe checkout error:', err);
    return NextResponse.json(
      { error: err.message || 'Kunne ikke oprette Stripe session' },
      { status: 500 }
    );
  }
}
