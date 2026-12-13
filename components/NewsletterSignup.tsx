'use client'

/**
 * "Stay in the loop" mailing list sign-up, shown at the top of the footer.
 *
 * Sends the sign-up to a GoHighLevel inbound webhook, which should create or
 * update the contact and tag it "newsletter" (and "sms-optin" when the text
 * box is ticked). The webhook address comes from NEXT_PUBLIC_GHL_NEWSLETTER_WEBHOOK.
 * Until that is set, the box does not render at all, so the site never shows
 * a form that goes nowhere.
 *
 * Consent (PECR / UK GDPR):
 * - Email: submitting this form is the consent, because the form exists only
 *   to join the list and says what people get.
 * - Text messages: a separate, unticked box. A phone number on its own is
 *   never treated as consent to text.
 */

import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import Link from 'next/link'

const WEBHOOK = process.env.NEXT_PUBLIC_GHL_NEWSLETTER_WEBHOOK

interface FormData {
  website: string // honeypot
  email: string
  phone?: string
  smsConsent: boolean
}

const input =
  'w-full border border-cream/20 rounded-sm px-4 py-3 text-base text-charcoal bg-white placeholder-charcoal/40 focus:outline-none focus:ring-2 focus:ring-gold/50'

export default function NewsletterSignup() {
  const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle')
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ defaultValues: { smsConsent: false } })
  const phone = useWatch({ control, name: 'phone' })

  if (!WEBHOOK) return null

  const onSubmit = async (data: FormData) => {
    if (data.website) return // bot filled the hidden field
    const textOk = Boolean(data.phone?.trim()) && data.smsConsent
    try {
      const res = await fetch(WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email.trim(),
          phone: data.phone?.trim() || '',
          emailConsent: true,
          smsConsent: textOk,
          tags: textOk ? ['newsletter', 'sms-optin'] : ['newsletter'],
          source: 'greentrackcc.com footer',
          consentedAt: new Date().toISOString(),
        }),
      })
      if (!res.ok) throw new Error(`GHL returned ${res.status}`)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section aria-labelledby="newsletter-heading" className="border-b border-cream/10 pb-12 mb-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div>
          <h2 id="newsletter-heading" className="font-display text-2xl text-cream mb-2">
            Stay in the loop
          </h2>
          <p className="text-cream/70 text-sm leading-relaxed">
            One useful email a month on leadership and coaching. No spam, unsubscribe anytime.
          </p>
        </div>

        {status === 'done' ? (
          <p role="status" aria-live="polite" className="text-cream text-base">
            Thank you, you&rsquo;re on the list. Look out for the next email.
          </p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Join the mailing list">
            {/* Honeypot, hidden from real visitors */}
            <input
              type="text"
              autoComplete="off"
              tabIndex={-1}
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
              {...register('website')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="nl-email" className="block text-xs text-cream/70 mb-1">
                  Email address
                </label>
                <input
                  id="nl-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={input}
                  aria-required="true"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'nl-email-error' : undefined}
                  {...register('email', {
                    required: 'Please enter your email address',
                    pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address' },
                  })}
                />
                {errors.email && (
                  <p id="nl-email-error" role="alert" className="text-gold text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="nl-phone" className="block text-xs text-cream/70 mb-1">
                  Mobile <span className="text-cream/50">(optional)</span>
                </label>
                <input
                  id="nl-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="07700 900000"
                  className={input}
                  {...register('phone')}
                />
              </div>
            </div>

            {/* Separate, unticked consent for texts. Only offered once a number is typed. */}
            {phone?.trim() ? (
              <label className="flex items-start gap-3 mt-3 text-cream/80 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 accent-[#C9A84C]"
                  {...register('smsConsent')}
                />
                <span>Text me occasional updates too. Reply STOP anytime.</span>
              </label>
            ) : null}

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-green text-white text-sm font-medium hover:bg-green/80 disabled:opacity-60 transition-colors duration-200 rounded-sm cursor-pointer"
              >
                {isSubmitting ? 'Signing up…' : 'Sign me up'}
              </button>
              <p className="text-cream/50 text-xs">
                See our{' '}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-cream">
                  privacy policy
                </Link>
                .
              </p>
            </div>

            {status === 'error' && (
              <p role="alert" className="text-gold text-sm mt-3">
                Sorry, that didn&rsquo;t go through. Please try again, or email{' '}
                <a href="mailto:nicola@greentrackcc.com" className="underline">
                  nicola@greentrackcc.com
                </a>
                .
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
