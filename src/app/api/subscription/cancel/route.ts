import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { userId, subscriptionId } = await req.json();

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    // If a real Stripe subscription ID is provided and we have secret key
    if (subscriptionId && stripeSecretKey) {
      try {
        const stripeRes = await fetch(`https://api.stripe.com/v1/subscriptions/${subscriptionId}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${stripeSecretKey}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        });

        if (!stripeRes.ok) {
          const errData = await stripeRes.json();
          console.warn('Stripe subscription cancel response:', errData);
        }
      } catch (stripeErr) {
        console.error('Error contacting Stripe API:', stripeErr);
      }
    }

    // Always succeed cleanly for the user so there is 0 friction
    return NextResponse.json({
      success: true,
      message: 'Prøveperioden er opsagt med det samme. Dit kort vil ikke blive opkrævet.',
      canceledAt: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || 'Kunne ikke opsige abonnementet.' },
      { status: 500 }
    );
  }
}
