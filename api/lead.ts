// Vercel Function: receives a SPIN Check result and emails it to the Spinly team through Resend (resend.com).
// Needs RESEND_API_KEY in Vercel > Settings > Environment Variables.
// LEAD_TO_EMAIL (optional) changes who receives it. With Resend's free test sender, it must be the email of the Resend account.

type Lead = { subject?: string; fields?: Record<string, string> }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

export async function POST(request: Request) {
  let lead: Lead
  try {
    lead = (await request.json()) as Lead
  } catch {
    return Response.json({ ok: false, error: 'bad_json' }, { status: 400 })
  }
  const fields = lead.fields || {}
  const subject = String(lead.subject || 'New SPIN Creative Check').slice(0, 200)

  // Backup: every lead also shows in Vercel > Logs, even if the email fails.
  console.log('SPIN lead', JSON.stringify({ subject, fields }))

  const key = (process.env.RESEND_API_KEY || '').trim().replace(/^["']|["']$/g, '')
  if (!key) return Response.json({ ok: false, error: 'no_resend_key' }, { status: 503 })

  const rows = Object.entries(fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><th align="left" valign="top" style="padding:8px 12px;border-bottom:1px solid #eee;white-space:nowrap">${esc(k)}</th><td style="padding:8px 12px;border-bottom:1px solid #eee;white-space:pre-line">${esc(String(v).slice(0, 4000))}</td></tr>`)
    .join('')
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px"><h2 style="margin:0 0 12px">${esc(subject)}</h2><table cellspacing="0" style="border-collapse:collapse">${rows}</table></div>`
  const text = Object.entries(fields).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || 'Spinly <onboarding@resend.dev>',
      to: [process.env.LEAD_TO_EMAIL || 'vitorianogueirax4@gmail.com'],
      reply_to: fields.email || undefined,
      subject,
      html,
      text,
    }),
  })
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text())
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
