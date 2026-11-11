import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const clientId = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;

  const host = req.headers.get('host') || 'wow.guud.games';
  const protocol = host.includes('localhost') ? 'http' : 'https';
  const redirectUri = `${protocol}://${host}/api/auth/discord/callback`;

  if (!code || !clientId || !clientSecret) {
    return NextResponse.redirect(new URL('/?error=missing_code_or_config', req.url));
  }

  try {
    // 1. Exchange code for access token
    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
      }),
    });

    if (!tokenRes.ok) {
      const err = await tokenRes.text();
      console.error('Discord token exchange failed:', err);
      return NextResponse.redirect(new URL('/?error=discord_token_failed', req.url));
    }

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;

    // 2. Fetch Discord user profile
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(new URL('/?error=discord_profile_failed', req.url));
    }

    const discordUser = await userRes.json();

    const avatarUrl = discordUser.avatar
      ? `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png`
      : 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=128&auto=format&fit=crop&q=80';

    const sessionPayload = {
      id: discordUser.id,
      username: discordUser.global_name || discordUser.username,
      discriminator: discordUser.discriminator !== '0' ? discordUser.discriminator : '',
      avatarUrl,
      email: discordUser.email || '',
      tier: 'pro',
      status: 'trial',
      isTrial: true,
      trialExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours trial
      addonToken: `KOT-PRO-${discordUser.id.slice(-4).toUpperCase()}-LIVE`,
    };

    const encoded = encodeURIComponent(JSON.stringify(sessionPayload));

    // Redirect to home and let client unpack session
    return NextResponse.redirect(new URL(`/?auth_session=${encoded}`, req.url));
  } catch (error) {
    console.error('Discord OAuth error:', error);
    return NextResponse.redirect(new URL('/?error=oauth_exception', req.url));
  }
}
