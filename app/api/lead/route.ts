import { NextResponse } from 'next/server'
import { getCloudflareContext } from '@opennextjs/cloudflare'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let body: { email?: string; source?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const email = (body.email ?? '').trim().toLowerCase()
  const source = (body.source ?? 'unknown').slice(0, 120)

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 })
  }

  const lead = { email, source, ts: new Date().toISOString() }

  try {
    const { env, ctx } = await getCloudflareContext({ async: true })

    // Durable store: every lead lands in the bound private R2 bucket under leads/.
    await env.NEXT_INC_CACHE_R2_BUCKET?.put(
      `leads/${lead.ts.slice(0, 10)}/${lead.ts.replace(/[:.]/g, '')}-${crypto.randomUUID()}.json`,
      JSON.stringify(lead),
      { httpMetadata: { contentType: 'application/json' } }
    )

    // Optional provider forward: set LEAD_WEBHOOK_URL on the Worker to pipe leads
    // into Mailchimp/Kit/Zapier etc. Runs in the background — never blocks signup.
    const webhook = (env as Record<string, unknown>).LEAD_WEBHOOK_URL as string | undefined
    if (webhook) {
      ctx.waitUntil(
        fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(lead),
        }).then(
          (r) => {
            if (!r.ok) console.error(`[lead] webhook responded ${r.status}`)
          },
          (e) => console.error('[lead] webhook failed', e)
        )
      )
    }
  } catch {
    console.log(`[lead] ${email} via ${source}`)
  }

  return NextResponse.json({ ok: true })
}
