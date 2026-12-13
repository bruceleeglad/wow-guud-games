import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import SiteShell from '@/components/SiteShell';
import AnalyticsTracker from '@/components/AnalyticsTracker';

export const metadata: Metadata = {
  title: 'WoW Guud Games | FlipRadar & RaidBrain AI – WoW: Forever & Retail',
  description:
    'Live Cross-Realm Arbitrage, Keep or Toss™ Item Scanner og AI-drevet Post-Wipe Debrief Discord Bot for World of Warcraft.',
  keywords: [
    'WoW Forever',
    'WoW Classic+',
    'FlipRadar',
    'RaidBrain',
    'World of Warcraft gold sniping',
    'Keep or Toss WoW',
    'Warcraft Logs AI bot',
  ],
  metadataBase: new URL('https://wow.guud.games'),
  alternates: {
    canonical: 'https://wow.guud.games/',
  },
  openGraph: {
    title: 'WoW Guud Games | FlipRadar & RaidBrain AI',
    description: 'Tjen mere guld og undgå dumme wipes i WoW: Forever og The War Within.',
    url: 'https://wow.guud.games',
    siteName: 'WoW Guud Games',
    locale: 'da_DK',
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
      description: 'Live Cross-Realm Arbitrage og AI Værktøjer til World of Warcraft',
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
        price: '39.00',
        priceCurrency: 'DKK',
        priceValidUntil: '2027-12-31',
      },
      description: 'Real-time cross-realm auction house arbitrage scanner for World of Warcraft.',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Keep or Toss™',
      applicationCategory: 'GameApplication',
      operatingSystem: 'World of Warcraft 11.0.x / 1.15.x',
      url: 'https://wow.guud.games/keep-or-toss',
      softwareVersion: '1.0.3',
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
    <html lang="da" className="dark scroll-smooth">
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
