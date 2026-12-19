import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import SiteShell from '@/components/SiteShell';
import AnalyticsTracker from '@/components/AnalyticsTracker';

export const metadata: Metadata = {
  title: 'WoW Guud Games | FlipRadar™ & Keep or Toss™ – WoW Gold Tools',
  description:
    'Live Cross-Realm Auction House Arbitrage, Keep or Toss™ Item Scanner Addon, and RaidBrain AI for World of Warcraft (Retail & Classic+).',
  keywords: [
    'WoW Forever',
    'WoW Classic+',
    'FlipRadar',
    'RaidBrain',
    'World of Warcraft gold sniping',
    'Keep or Toss WoW',
    'WoW cross realm arbitrage',
    'Warcraft Logs AI bot',
  ],
  metadataBase: new URL('https://wow.guud.games'),
  alternates: {
    canonical: 'https://wow.guud.games/',
  },
  openGraph: {
    title: 'WoW Guud Games | FlipRadar™ & Keep or Toss™',
    description: 'Make more gold and avoid wipes in World of Warcraft: The War Within & Classic+.',
    url: 'https://wow.guud.games',
    siteName: 'WoW Guud Games',
    locale: 'en_US',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://wow.guud.games/#website',
      url: 'https://wow.guud.games',
      name: 'WoW Guud Games',
      description: 'Live Cross-Realm Arbitrage and AI Tools for World of Warcraft',
      publisher: {
        '@type': 'Organization',
        name: 'Guud Games',
        url: 'https://guud.games',
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: 'FlipRadar™',
      applicationCategory: 'GameApplication',
      operatingSystem: 'Web, Windows, macOS',
      url: 'https://wow.guud.games/flipradar',
      offers: {
        '@type': 'Offer',
        price: '5.00',
        priceCurrency: 'USD',
        priceValidUntil: '2027-12-31',
      },
      description: 'Real-time cross-realm auction house arbitrage scanner for World of Warcraft.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Keep or Toss™',
      applicationCategory: 'GameApplication',
      operatingSystem: 'World of Warcraft 12.1.x / 11.0.x / 1.15.x',
      url: 'https://wow.guud.games/keep-or-toss',
      softwareVersion: '1.0.4',
      description: 'Universal in-game item scanner addon covering 100,000 WoW items in under 25 KB RAM.',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-neutral-950 text-neutral-100 min-h-screen flex flex-col antialiased selection:bg-amber-500 selection:text-black overflow-x-hidden w-full max-w-full">
        <AnalyticsTracker />
        <SiteShell>{children}</SiteShell>
        <Script
          src="https://stats.guud.pro/script.js"
          data-website-id="2b04e4d8-0b18-407c-8aad-fb73d5e70092"
          strategy="afterInteractive"
        />
        <Script
          src="https://tee-pusher.shop/klara-livechat.js"
          data-project="flipradar"
          data-title="Klara WoW Pro"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
