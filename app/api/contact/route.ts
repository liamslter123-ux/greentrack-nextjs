import { sendEnquiry, type Enquiry } from '@/lib/contact-server'
import { CONTACT_SUBJECTS } from '@/lib/contact-subjects'

/**
 * POST /api/contact, the contact page form. Sends the enquiry to GHL from the
 * server (lib/contact-server.ts).
 *
 * Public, so it checks every request itself, the same way /api/newsletter does:
 * - same-site only (Origin or Referer must be greentrackcc.com, a Vercel
 *   preview of this project, or localhost)
 * - small body (8 KB cap)
 * - per visitor rate limit (5 an hour; in memory, so a speed bump per
 *   serverless instance, the origin check and validation are the real gate)
 * - honeypot field "website": filled means a bot, answered with a quiet OK
 * - only name, email, phone, subject and message are read, cleaned and capped
 */

export const runtime = 'nodejs'

const MAX_BYTES = 8192
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$/
const PHONE = /^[+\d][\d\s()-]{5,29}$/

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

function fromOwnSite(request: Request): boolean {
  const source = request.headers.get('origin') ?? request.headers.get('referer')
  if (!source) return false
  try {
    const host = new URL(source).hostname
    return ['greentrackcc.com', 'www.greentrackcc.com', 'localhost'].includes(host) || /^greentrack[a-z0-9-]*\.vercel\.app$/.test(host)
  } catch {
    return false
  }
}

const hits = new Map<string, number[]>()
function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 3600_000)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > 5
}

// Strips control characters; the message keeps its line breaks.
const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max) : ''
const cleanText = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').trim().slice(0, max) : ''

export async function POST(request: Request) {
  if (!fromOwnSite(request)) return json({ ok: false, error: 'Forbidden' }, 403)

  const raw = await request.text()
  if (raw.length > MAX_BYTES) return json({ ok: false, error: 'Message too long' }, 413)

  const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) return json({ ok: false, error: 'Too many messages. Please try again later.' }, 429)

  let body: Record<string, unknown>
  try {
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error()
    body = parsed
  } catch {
    return json({ ok: false, error: 'Invalid request' }, 400)
  }

  // Honeypot: pretend it worked so bots do not adapt.
  if (body.website) return json({ ok: true }, 200)

  const name = clean(body.name, 100)
  if (!name) return json({ ok: false, error: 'Please enter your name' }, 400)
  const email = clean(body.email, 254)
  if (!EMAIL.test(email)) return json({ ok: false, error: 'A valid email is required' }, 400)
  const phoneRaw = clean(body.phone, 30)
  const phone = PHONE.test(phoneRaw) ? phoneRaw : ''
  const subject = CONTACT_SUBJECTS.find(s => s === body.subject)
  if (!subject) return json({ ok: false, error: 'Please select a subject' }, 400)
  const message = cleanText(body.message, 5000)
  if (message.length < 10) return json({ ok: false, error: 'Please write a little more' }, 400)

  const enquiry: Enquiry = { name, email, phone, subject, message }
  const ok = await sendEnquiry(enquiry)
  return ok ? json({ ok: true }, 200) : json({ ok: false, error: 'Could not send right now' }, 502)
}
