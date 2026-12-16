import { NextResponse } from 'next/server'
import { getCloudflareContext } from '@opennextjs/cloudflare'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let body: { email?: unknown; source?: unknown } | null
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const source = typeof body?.source === 'string' ? body.source.slice(0, 120) : 'unknown'

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 })
  }

  const lead = { email, source, ts: new Date().toISOString() }

  try {
    const { env } = await getCloudflareContext({ async: true })
    const bucket = (env as Record<string, unknown>).LEADS_BUCKET as typeof env.NEXT_INC_CACHE_R2_BUCKET
    if (!bucket) throw new Error('Missing subscriber storage')

    // Keep the original signup on retries. Never put an email address in a key or log.
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email))
    const id = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
    await bucket.put(`leads/${id}.json`, JSON.stringify(lead), {
      onlyIf: { etagDoesNotMatch: '*' },
      httpMetadata: { contentType: 'application/json' },
    })
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 })
  }

  return NextResponse.json({ ok: true })
}
