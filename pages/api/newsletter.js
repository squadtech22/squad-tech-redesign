import { Resend } from 'resend'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { newsletterWelcomeEmail, newsletterSignupNotification } from '../../server/templates/newsletterEmail.js'
import { NEWSLETTER_CONSENT_TEXT, LINKEDIN_NEWSLETTER_URL } from '../../src/data/newsletter.js'

// Newsletter sign-ups (email + explicit consent) for future email marketing.
//
// Each subscriber is added as a Resend contact, which is durable storage you
// can send Broadcasts to from the Resend dashboard. Set
// RESEND_NEWSLETTER_SEGMENT_ID to also add them to a specific segment.
// A local JSON log is kept as a backup in development.

// Created only when a key is configured (the Resend constructor throws without one)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
const SEGMENT_ID = process.env.RESEND_NEWSLETTER_SEGMENT_ID
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TEAM_EMAIL = 'squadtech2022@gmail.com'
const FROM_EMAIL = 'Squad Tech Solution <noreply@squadtechsol.com>'
const SITE_URL = 'https://squadtechsol.com'

// On Vercel, only /tmp is writable (and it is not permanent), so Resend is the
// source of truth there. Locally this file is a handy backup.
const LOG_PATH = process.env.VERCEL
  ? '/tmp/newsletter-subscribers.json'
  : join(process.cwd(), 'data', 'newsletter-subscribers.json')

function saveLocal(record) {
  try {
    mkdirSync(dirname(LOG_PATH), { recursive: true })
    const list = existsSync(LOG_PATH) ? JSON.parse(readFileSync(LOG_PATH, 'utf8')) : []
    if (!list.some((r) => r.email === record.email)) {
      list.unshift(record)
      writeFileSync(LOG_PATH, JSON.stringify(list, null, 2))
    }
  } catch {
    // non-fatal
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { email: rawEmail, consent, source, website } = req.body || {}

  // Honeypot: real visitors never fill this hidden field
  if (website) return res.status(200).json({ success: true })

  const email = String(rawEmail || '').trim().toLowerCase().slice(0, 254)
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }
  if (consent !== true) {
    return res.status(400).json({ error: 'Please tick the box to agree to receive our emails.' })
  }

  const timestamp = new Date().toISOString()
  const page = String(source || 'unknown').slice(0, 200)
  let storedIn = 'local log only (RESEND_API_KEY not set)'

  try {
    if (resend) {
      const { error } = await resend.contacts.create({
        email,
        unsubscribed: false,
        ...(SEGMENT_ID ? { segments: [{ id: SEGMENT_ID }] } : {}),
      })
      // An existing contact is fine: they're already subscribed
      if (error && !/already exists/i.test(error.message || '')) {
        console.error('Newsletter contact error:', error)
        return res.status(500).json({ error: 'Could not subscribe right now. Please try again.' })
      }
      storedIn = SEGMENT_ID ? `Resend contacts (segment ${SEGMENT_ID})` : 'Resend contacts'
    }

    saveLocal({ email, consent: true, consentText: NEWSLETTER_CONSENT_TEXT, source: page, timestamp })

    if (resend) {
      // Welcome email and team notification are best-effort
      await Promise.allSettled([
        resend.emails.send({
          from: FROM_EMAIL,
          to: [email],
          subject: "You're subscribed to Squad Tech notes",
          html: newsletterWelcomeEmail({ linkedinUrl: LINKEDIN_NEWSLETTER_URL, siteUrl: SITE_URL }),
        }),
        resend.emails.send({
          from: FROM_EMAIL,
          to: [TEAM_EMAIL],
          subject: `New newsletter subscriber: ${email}`,
          html: newsletterSignupNotification({ email, source: page, consentText: NEWSLETTER_CONSENT_TEXT, timestamp, storedIn }),
        }),
      ])
    }

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('Newsletter signup error:', err)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}
