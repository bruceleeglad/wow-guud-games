'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const SESSION_KEY = 'guud_wow_session_v1';
const VISITOR_KEY = 'guud_wow_visitor_v1';
const ENDPOINT = 'https://guud.pro/api/telemetry';

function getOrCreateIds() {
  if (typeof window === 'undefined') {
    return { sessionId: '', visitorId: '' };
  }

  let visitorId = localStorage.getItem(VISITOR_KEY);
  if (!visitorId) {
    visitorId = `v_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    try {
      localStorage.setItem(VISITOR_KEY, visitorId);
    } catch {
      // ignore storage quota errors
    }
  }

  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = `s_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    try {
      sessionStorage.setItem(SESSION_KEY, sessionId);
    } catch {
      // ignore storage quota errors
    }
  }

  return { sessionId, visitorId };
}

function detectClient() {
  if (typeof window === 'undefined') {
    return {
      device: 'Desktop',
      os: 'Windows',
      browser: 'Chrome',
      source: 'Direct / Bookmark',
      lang: 'en'
    };
  }

  const ua = navigator.userAgent || '';
  const isTablet = /ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))/i.test(ua);
  const isMobile = !isTablet && (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua) || window.innerWidth < 768);
  const device = isTablet ? 'Tablet' : isMobile ? 'Mobile' : 'Desktop';

  let os = 'Windows';
  if (/macintosh|mac os x/i.test(ua)) os = 'macOS';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Chrome';
  if (/edg\//i.test(ua)) browser = 'Edge';
  else if (/opr\//i.test(ua)) browser = 'Opera';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = 'Safari';

  const ref = document.referrer ? document.referrer.toLowerCase() : '';
  let source = 'Direct / Bookmark';
  if (ref.includes('google.')) source = 'Google Search';
  else if (ref.includes('bing.')) source = 'Bing Search';
  else if (ref.includes('curseforge.com')) source = 'CurseForge Addon';
  else if (ref.includes('instagram.com') || ref.includes('ig')) source = 'Instagram';
  else if (ref.includes('tiktok.com')) source = 'TikTok';
  else if (ref.includes('youtube.com')) source = 'YouTube';
  else if (ref.includes('reddit.com')) source = 'Reddit';
  else if (ref.includes('discord.')) source = 'Discord';
  else if (ref.includes('chatgpt.com') || ref.includes('openai.com')) source = 'ChatGPT / AI Search';
  else if (ref.includes('claude.ai') || ref.includes('perplexity.ai')) source = 'Perplexity / Claude AI';
  else if (ref && !ref.includes('guud.')) {
    try {
      source = new URL(ref).hostname;
    } catch {
      source = 'Referral';
    }
  }

  const lang = (navigator.language || 'en').toLowerCase().startsWith('da') ? 'da' : 'en';

  return { device, os, browser, source, lang };
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;

    const { sessionId, visitorId } = getOrCreateIds();
    const client = detectClient();
    const eventId = `ev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    const payload = {
      domain: 'wow.guud.games',
      eventId,
      sessionId,
      visitorId,
      event: 'page_view',
      label: document.title || `WoW Guud Games - ${pathname}`,
      path: pathname || '/',
      device: client.device,
      os: client.os,
      browser: client.browser,
      source: client.source,
      lang: client.lang,
      timestamp: new Date().toISOString()
    };

    try {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        mode: 'cors',
        keepalive: true
      }).catch(() => {
        // Silent failover without blocking UI
      });
    } catch {
      // Ignore network errors
    }
  }, [pathname]);

  return null;
}
