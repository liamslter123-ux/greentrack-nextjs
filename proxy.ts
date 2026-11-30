/**
 * Bot tracker (Lead Scout). Next.js 16 calls middleware "proxy".
 *
 * When a request's user agent looks like a bot (Google, ChatGPT, Claude,
 * Perplexity and others), its user agent, path, host, IP and country are
 * reported to Lead Scout, which powers the "AI search" part of the weekly
 * client report. Human visitors are never reported: they only pay for one
 * regex test, so no consent question arises.
 *
 * The report is sent with event.waitUntil after the response, so no page
 * waits on it, and any failure is swallowed. Needs BOT_LOG_URL and
 * BOT_LOG_SECRET on the Vercel project; without them it does nothing.
 * Master copy: lead-scout-app/scripts/seo/bot-tracker-middleware.js
 */
import { NextResponse } from 'next/server'
import type { NextFetchEvent, NextRequest } from 'next/server'

// Broad on purpose: Lead Scout drops false positives, misses are lost.
const BOT_HINT = /bot|crawl|spider|slurp|gpt|claude|anthropic|perplexity|cohere|mistral|meta-external|facebookexternalhit|whatsapp|lighthouse|diffbot|bytespider/i

export function proxy(request: NextRequest, event: NextFetchEvent) {
  const userAgent = request.headers.get('user-agent') || ''
  const url = process.env.BOT_LOG_URL
  const secret = process.env.BOT_LOG_SECRET
  if (!BOT_HINT.test(userAgent) || !url || !secret) return NextResponse.next()

  const ip =
    request.headers.get('x-real-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    null

  event.waitUntil(
    fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-bot-secret': secret },
      body: JSON.stringify({
        userAgent,
        path: request.nextUrl.pathname,
        host: request.headers.get('host') || request.nextUrl.hostname,
        ip,
        country: request.headers.get('x-vercel-ip-country') || null,
      }),
      signal: AbortSignal.timeout(3000),
    }).then(() => undefined, () => undefined),
  )
  return NextResponse.next()
}

export const config = {
  // Pages plus robots.txt, sitemap.xml and llms.txt, which crawlers fetch
  // first. Skips build assets, images and fonts, which say nothing useful.
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|woff2?|ttf|otf|css|js|map)$).*)',
  ],
}
