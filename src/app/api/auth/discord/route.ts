import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const clientId = process.env.DISCORD_CLIENT_ID;
  
  // Base origin detection
  const host = req.headers.get('host') || 'wow.guud.games';
  const protocol = host.includes('localhost') ? 'http' : 'https';
  const redirectUri = `${protocol}://${host}/api/auth/discord/callback`;

  if (!clientId) {
    // If not configured yet, redirect back with notice
    return NextResponse.redirect(new URL('/?error=discord_not_configured', req.url));
  }

  const discordAuthUrl = new URL('https://discord.com/api/oauth2/authorize');
  discordAuthUrl.searchParams.set('client_id', clientId);
  discordAuthUrl.searchParams.set('redirect_uri', redirectUri);
  discordAuthUrl.searchParams.set('response_type', 'code');
  discordAuthUrl.searchParams.set('scope', 'identify email');
  discordAuthUrl.searchParams.set('prompt', 'consent');

  return NextResponse.redirect(discordAuthUrl.toString());
}
