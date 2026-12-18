/**
 * Server side of the contact form. Sends the enquiry to Nicola's GHL inbound
 * webhook from our own server, so the webhook address never reaches the
 * browser and every enquiry has passed the checks in app/api/contact.
 *
 * Settings (Vercel env var):
 * - GHL_CONTACT_WEBHOOK_URL: the GHL inbound webhook for the enquiry workflow.
 *   Until it is set, the address the form used before is used, so enquiries
 *   keep arriving. That old address was public in the page code, so the safe
 *   end state is a fresh webhook in GHL, put only in this env var.
 *
 * The field names (firstName, email, phone, subject, message) are the ones
 * the GHL workflow already maps; lastName and name are new.
 */

import { CONTACT_SUBJECTS } from '@/lib/contact-subjects'

// The address the form posted to from the browser before 18 Dec 2026.
const PREVIOUS_WEBHOOK =
  'https://services.leadconnectorhq.com/hooks/boSlI2IAx383qv6awG2E/webhook-trigger/8405d3a6-b211-44e6-b0af-b6e9d652611b'

export interface Enquiry {
  name: string
  email: string
  phone: string
  subject: (typeof CONTACT_SUBJECTS)[number]
  message: string
}

/** Splits "Jane Mary Smith" into first "Jane" and last "Mary Smith". */
export function splitName(name: string): { firstName: string; lastName: string } {
  const parts = name.trim().split(/\s+/)
  return { firstName: parts[0] ?? '', lastName: parts.slice(1).join(' ') }
}

/** True when GHL accepted the enquiry. */
export async function sendEnquiry(enquiry: Enquiry): Promise<boolean> {
  const url = process.env.GHL_CONTACT_WEBHOOK_URL || PREVIOUS_WEBHOOK
  const { firstName, lastName } = splitName(enquiry.name)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName,
        lastName,
        name: enquiry.name,
        email: enquiry.email,
        phone: enquiry.phone,
        subject: enquiry.subject,
        message: enquiry.message,
        source: 'greentrackcc.com contact form',
      }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) console.error(`[contact] GHL answered ${res.status}`)
    return res.ok
  } catch (err) {
    console.error('[contact] request failed:', err instanceof Error ? err.message : err)
    return false
  }
}
