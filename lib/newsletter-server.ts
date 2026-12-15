/**
 * Server side of the "Stay in the loop" sign-up.
 *
 * Every sign-up is saved in Lead Scout (Salter Socials' system), so nobody is
 * lost while the GHL workflow is being built, and is also sent to the GHL
 * webhook once one is set. Server to server only: no address or secret ever
 * reaches the browser.
 *
 * Settings (Vercel env vars, none in code):
 * - BOT_LOG_URL + BOT_LOG_SECRET: already set for the bot tracker. The Lead
 *   Scout address is worked out from BOT_LOG_URL and the same secret is sent
 *   as x-site-secret. LEAD_SCOUT_SIGNUP_URL overrides the address.
 * - GHL_NEWSLETTER_WEBHOOK_URL: the GHL inbound webhook, when ready.
 */

export interface Signup {
  email: string
  phone: string
  smsConsent: boolean
}

const SOURCE = 'greentrackcc.com footer'

function leadScoutUrl(): string | null {
  if (process.env.LEAD_SCOUT_SIGNUP_URL) return process.env.LEAD_SCOUT_SIGNUP_URL
  try {
    return new URL('/api/newsletter/signup', process.env.BOT_LOG_URL).toString()
  } catch {
    return null
  }
}

const ghlUrl = () => process.env.GHL_NEWSLETTER_WEBHOOK_URL || process.env.NEXT_PUBLIC_GHL_NEWSLETTER_WEBHOOK || null

/** True when at least one place can take a sign-up, so the form is worth showing. */
export function newsletterReady(): boolean {
  return Boolean((leadScoutUrl() && process.env.BOT_LOG_SECRET) || ghlUrl())
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error(`[newsletter] ${new URL(url).hostname} answered ${res.status}`)
    return res.ok
  } catch (err) {
    console.error('[newsletter] request failed:', err instanceof Error ? err.message : err)
    return false
  }
}

/** Sends the sign-up on. True when Lead Scout or GHL took it. */
export async function storeSignup({ email, phone, smsConsent }: Signup): Promise<boolean> {
  const lsUrl = leadScoutUrl()
  const secret = process.env.BOT_LOG_SECRET
  const ghl = ghlUrl()

  const [saved, sent] = await Promise.all([
    lsUrl && secret
      ? post(lsUrl, { site: 'greentrackcc.com', email, phone: phone || undefined, smsConsent, source: SOURCE }, { 'x-site-secret': secret })
      : Promise.resolve(false),
    ghl
      ? post(ghl, {
          email,
          phone,
          emailConsent: true,
          smsConsent,
          tags: smsConsent ? ['newsletter', 'sms-optin'] : ['newsletter'],
          source: SOURCE,
          consentedAt: new Date().toISOString(),
        })
      : Promise.resolve(false),
  ])
  return saved || sent
}
