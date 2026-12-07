import { useEffect, useMemo, useRef, useState } from 'react'
import { CONFIG, contactHref } from '../config'
import { track } from '../analytics'
import { navigate } from '../App'
import { Logo } from '../components/ui'
import { PILLARS, STEPS, scores, status, wantsCustom, type Answers, type Pillar, type Step } from '../quiz'

const LETTERS = 'ABCDEFGH'

function fill(text: string, a: Answers) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(a[k] || (k === 'name' ? 'there' : 'your brand')))
}

function Progress({ index }: { index: number }) {
  const pct = Math.round((index / (STEPS.length - 1)) * 100)
  return (
    <div className="progress" aria-label={`Progress ${pct}%`}>
      <span>Cold</span>
      <div className="track"><div className="bar" style={{ width: `${pct}%` }} /></div>
      <span>Hot</span>
    </div>
  )
}

export default function Check() {
  const [i, setI] = useState(0)
  const [a, setA] = useState<Answers>({})
  const step = STEPS[i]
  const sent = useRef(false)

  const next = () => {
    track('check_step', { step: 'id' in step ? step.id : step.kind, index: i })
    setI((n) => Math.min(n + 1, STEPS.length - 1))
    window.scrollTo(0, 0)
  }
  const back = () => (i === 0 ? navigate('/') : setI(i - 1))

  // Keyboard shortcuts like the prototype: A, B, C… to pick, Enter to continue
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (step.kind === 'single') {
        const k = LETTERS.indexOf(e.key.toUpperCase())
        if (k >= 0 && k < step.options.length) { setA((p) => ({ ...p, [step.id]: step.options[k].value })); next() }
      }
      if (step.kind === 'multi') {
        const k = LETTERS.indexOf(e.key.toUpperCase())
        if (k >= 0 && k < step.options.length) toggle(step.id, step.options[k].value)
      }
      if (e.key === 'Enter' && (step.kind === 'intro' || step.kind === 'multi')) next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const toggle = (id: string, v: string) =>
    setA((p) => {
      const cur = Array.isArray(p[id]) ? (p[id] as string[]) : []
      return { ...p, [id]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] }
    })

  // Send the lead once, when the result screen opens
  useEffect(() => {
    if (step.kind !== 'result' || sent.current) return
    sent.current = true
    const s = scores(a)
    const payload = { ...a, scores: s, total: Math.round((s.S + s.P + s.I + s.N) / 4), source: 'spin_check', at: new Date().toISOString() }
    track('check_complete', { total: payload.total, profile: String(a.profile) })
    if (CONFIG.leadEndpoint) {
      const labels: Record<string, string> = {
        profile: 'Profile',
        name: 'Name',
        brand: 'Brand',
        handle: 'Social handle',
        market: 'Market',
        time: 'Time live',
        style: 'Style',
        presence: 'Presence channels',
        inventory: 'Inventory',
        novelty: 'Novelty',
        games: 'Main games',
        budget: 'Monthly creative budget',
        priority: 'Priority',
        phone: 'WhatsApp or Telegram',
        email: 'Email',
      }
      const answerLines = Object.entries(a).map(([key, value]) =>
        `${labels[key] || key}: ${Array.isArray(value) ? value.join(', ') : value}`
      )
      const scoreLines = [
        `Style: ${s.S}/100`,
        `Presence: ${s.P}/100`,
        `Inventory: ${s.I}/100`,
        `Novelty: ${s.N}/100`,
      ]
      const form = new URLSearchParams({
        _subject: `New SPIN Creative Check — ${String(a.brand || a.name || 'New lead')}`,
        _template: 'table',
        _captcha: 'false',
        name: String(a.name || ''),
        email: String(a.email || ''),
        phone: String(a.phone || ''),
        brand: String(a.brand || ''),
        market: String(a.market || ''),
        handle: String(a.handle || ''),
        total: String(payload.total),
        answers: answerLines.join('\n'),
        scores: scoreLines.join('\n'),
        source: payload.source,
        completed_at: payload.at,
      })
      fetch(CONFIG.leadEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
        body: form,
      }).catch(() => {})
    }
  }, [step.kind, a])

  return (
    <div className="page check">
      <header className="check-head">
        <Logo />
        {step.kind !== 'intro' && step.kind !== 'result' && <Progress index={i} />}
      </header>
      <main className="check-body">
        {step.kind === 'intro' && <Intro onStart={next} />}
        {step.kind === 'single' && (
          <Question step={step} a={a} onBack={back}>
            <div className="options">
              {step.options.map((o, k) => (
                <button
                  type="button"
                  key={o.value}
                  className={`option ${a[step.id] === o.value ? 'selected' : ''}`}
                  onClick={() => { setA({ ...a, [step.id]: o.value }); next() }}
                >
                  <span className="key">{LETTERS[k]}</span>
                  <span><strong>{o.label}</strong>{o.hint && <small>{o.hint}</small>}</span>
                </button>
              ))}
            </div>
            <p className="hint">press {LETTERS.slice(0, step.options.length).split('').join(' ')}</p>
          </Question>
        )}
        {step.kind === 'multi' && (
          <Question step={step} a={a} onBack={back}>
            <div className="options">
              {step.options.map((o, k) => {
                const on = Array.isArray(a[step.id]) && (a[step.id] as string[]).includes(o.value)
                return (
                  <button type="button" key={o.value} aria-pressed={on} className={`option ${on ? 'selected' : ''}`} onClick={() => toggle(step.id, o.value)}>
                    <span className="key">{on ? '✓' : LETTERS[k]}</span>
                    <span><strong>{o.label}</strong></span>
                  </button>
                )
              })}
            </div>
            <button type="button" className="btn btn-primary" onClick={next}>Continue →</button>
          </Question>
        )}
        {step.kind === 'fields' && (
          <Question step={step} a={a} onBack={back}>
            <form className="fields" onSubmit={(e) => { e.preventDefault(); next() }}>
              {step.fields.map((f) => (
                <label key={f.name}>
                  <span>{f.label}</span>
                  <input
                    name={f.name}
                    type={f.type || 'text'}
                    placeholder={f.placeholder}
                    required={f.required}
                    value={String(a[f.name] ?? '')}
                    onChange={(e) => setA({ ...a, [f.name]: e.target.value })}
                  />
                </label>
              ))}
              {step.id === 'contact' && <p className="fine">Spinly only uses your contact to talk about your result. No spam, no surprise calls.</p>}
              <button type="submit" className="btn btn-primary">{step.id === 'contact' ? 'See my result →' : 'Continue →'}</button>
            </form>
          </Question>
        )}
        {step.kind === 'result' && <Result a={a} onRetake={() => { setA({}); sent.current = false; setI(0) }} />}
      </main>
      <footer className="check-foot">Spinly · Creative packs for iGaming · spinly.co</footer>
    </div>
  )
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="intro">
      <p className="eyebrow">SPIN Creative Check</p>
      <h1>Your players scroll fast.<br />Do your creatives stop them?</h1>
      <p className="lead">Answer a few quick questions about how you create and post. At the end you see, right away, which of the 4 SPIN pillars are already hot and which still need work.</p>
      <div className="pillars">
        {(Object.keys(PILLARS) as Pillar[]).map((p) => (
          <div key={p}><span className="tile">{p}</span><small>{PILLARS[p].name}</small></div>
        ))}
      </div>
      <button type="button" className="btn btn-primary" onClick={onStart}>Start the check →</button>
      <p className="fine">About 2 minutes · Instant result · Free</p>
    </section>
  )
}

function Question({ step, a, onBack, children }: { step: Step; a: Answers; onBack: () => void; children: React.ReactNode }) {
  if (step.kind === 'intro' || step.kind === 'result') return null
  return (
    <section className="question">
      {'pillar' in step && step.pillar ? (
        <p className="pillar-badge"><span>{step.pillar}</span>{PILLARS[step.pillar].name}</p>
      ) : 'eyebrow' in step && step.eyebrow ? (
        <p className="eyebrow">{fill(step.eyebrow, a)}</p>
      ) : null}
      <h1>{fill(step.title, a)}</h1>
      {step.sub && <p className="lead">{step.sub}</p>}
      {children}
      <button type="button" className="back" onClick={onBack}>← Back</button>
    </section>
  )
}

function Result({ a, onRetake }: { a: Answers; onRetake: () => void }) {
  const s = useMemo(() => scores(a), [a])
  const total = Math.round((s.S + s.P + s.I + s.N) / 4)
  const order = (Object.keys(s) as Pillar[]).sort((x, y) => s[x] - s[y])
  const lowest = order[0]
  const hot = order.filter((p) => s[p] >= 65).length
  const custom = wantsCustom(a)
  const name = String(a.name || 'there')

  return (
    <section className="result">
      <p className="eyebrow">Your check, {name}</p>
      <h1>Your creatives are {total}% of the way to stopping the scroll.</h1>
      <p className="lead">{[a.brand, a.market].filter(Boolean).join(' · ')}{a.brand ? '. ' : ''}{hot} of 4 pillars already hot.</p>

      <div className="card score">
        <div className="big">{total}<small>/100</small></div>
        <div className="scale">
          <div className="track"><div className="bar" style={{ width: `${total}%` }} /></div>
          <div className="labels"><span>Cold</span><span>Warming up</span><span>Hot</span></div>
        </div>
      </div>

      <h2>Your 4 SPIN pillars</h2>
      <div className="card rows">
        {(Object.keys(PILLARS) as Pillar[]).map((p) => {
          const st = status(s[p])
          return (
            <div className="row" key={p}>
              <span className="tile sm">{p}</span>
              <div className="row-name"><strong>{PILLARS[p].name}</strong></div>
              <span className={`chip ${st.tone}`}>{st.label}</span>
              <div className="track sm"><div className={`bar ${st.tone}`} style={{ width: `${s[p]}%` }} /></div>
              <span className="pct">{s[p]}%</span>
            </div>
          )
        })}
      </div>

      <div className="card next">
        <p className="eyebrow">Where to start</p>
        <h2>{PILLARS[lowest].tip}</h2>
        {custom ? (
          <>
            <p>It's your lowest pillar. For a brand like yours, characters and scenes made just for you will move it fastest. Let's talk about a custom set.</p>
            <div className="actions">
              <a className="btn btn-primary" href={contactHref(`Hi Spinly! I just took the SPIN Check (${total}/100). I want custom creatives for ${a.brand || 'my brand'}.`)} onClick={() => track('custom_click', { where: 'result' })}>Talk about custom work</a>
              <a className="btn btn-ghost" href={CONFIG.checkoutUrl} onClick={() => track('checkout_click', { where: 'result_secondary' })}>Or get the Creative Pack</a>
            </div>
          </>
        ) : (
          <>
            <p>It's your lowest pillar. The Creative Pack adds {CONFIG.imageCount} ready images of slot, crash and live casino characters and scenes, so you always have something new to post.</p>
            <div className="actions">
              <a className="btn btn-primary" href={CONFIG.checkoutUrl} onClick={() => track('checkout_click', { where: 'result' })}>Get the Creative Pack · {CONFIG.price}</a>
              <button type="button" className="btn btn-ghost" onClick={onRetake}>Retake the check</button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
