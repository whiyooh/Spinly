import { useEffect, useMemo, useRef, useState } from 'react'
import { CONFIG, contactHref } from '../config'
import { track } from '../analytics'
import { navigate } from '../App'
import { Logo } from '../components/ui'
import { LangSwitch, useLang, type Lang } from '../i18n'
import { PILLARS, STEPS, answerText, scores, status, wantsCustom, type Answers, type Pillar, type Step } from '../quiz'

const LETTERS = 'ABCDEFGH'

const UI = {
  en: {
    there: 'there', yourBrand: 'your brand', progress: 'Progress', cold: 'Cold', warming: 'Warming up', hot: 'Hot',
    press: 'press', continue: 'Continue →', seeResult: 'See my result →', back: '← Back',
    privacy: 'Spinly only uses your contact to talk about your result. No spam, no surprise calls.',
    footer: 'Spinly · Creative packs for iGaming · spinly.co',
    introTitle1: 'Your players scroll fast.', introTitle2: 'Do your creatives stop them?',
    introLead: 'Answer a few quick questions about how you create and post. At the end you see, right away, which of the 4 SPIN pillars are already hot and which still need work.',
    start: 'Start the check →', introFine: 'About 2 minutes · Instant result · Free',
    yourCheck: (n: string) => `Your check, ${n}`,
    headline: (n: number) => `Your creatives are ${n}% of the way to stopping the scroll.`,
    hotCount: (n: number) => `${n} of 4 pillars already hot.`,
    pillarsTitle: 'Your 4 SPIN pillars', whereStart: 'Where to start',
    customText: "It's your lowest pillar. For a brand like yours, characters and scenes made just for you will move it fastest. Let's talk about a custom set.",
    customMsg: (n: number, brand: string) => `Hi, I'd like to talk about a custom project for ${brand}. I took the SPIN Check and scored ${n}/100.`,
    talkCustom: 'Talk about custom work', orPack: 'Or get the Creative Pack',
    packText: (count: string) => `It's your lowest pillar. The Creative Pack adds ${count} ready images of slot, crash and live casino characters and scenes, so you always have something new to post.`,
    getPack: 'Get the Creative Pack', retake: 'Retake the check',
  },
  pt: {
    there: 'você', yourBrand: 'sua marca', progress: 'Progresso', cold: 'Frio', warming: 'Esquentando', hot: 'Quente',
    press: 'aperte', continue: 'Continuar →', seeResult: 'Ver meu resultado →', back: '← Voltar',
    privacy: 'A Spinly só usa seu contato para falar sobre o seu resultado. Sem spam, sem ligações surpresa.',
    footer: 'Spinly · Packs de criativos para iGaming · spinly.co',
    introTitle1: 'Seus jogadores rolam o feed rápido.', introTitle2: 'Seus criativos fazem eles pararem?',
    introLead: 'Responda algumas perguntas rápidas sobre como você cria e posta. No final, você vê na hora quais dos 4 pilares SPIN já estão quentes e quais ainda precisam de atenção.',
    start: 'Começar o check →', introFine: 'Cerca de 2 minutos · Resultado na hora · Grátis',
    yourCheck: (n: string) => `Seu check, ${n}`,
    headline: (n: number) => `Seus criativos estão ${n}% do caminho para parar o scroll.`,
    hotCount: (n: number) => `${n} de 4 pilares já estão quentes.`,
    pillarsTitle: 'Seus 4 pilares SPIN', whereStart: 'Por onde começar',
    customText: 'É o seu pilar mais fraco. Para uma marca como a sua, personagens e cenas feitos só para você são o jeito mais rápido de melhorar. Vamos conversar sobre um projeto personalizado.',
    customMsg: (n: number, brand: string) => `Olá, gostaria de conversar sobre um projeto personalizado para ${brand}. Fiz o SPIN Check e tirei ${n}/100.`,
    talkCustom: 'Falar sobre projeto personalizado', orPack: 'Ou garanta o Creative Pack',
    packText: (count: string) => `É o seu pilar mais fraco. O Creative Pack traz ${count} imagens prontas de personagens e cenas de slots, crash e cassino ao vivo, para você sempre ter algo novo para postar.`,
    getPack: 'Garantir o Creative Pack', retake: 'Refazer o check',
  },
}

function fill(text: string, a: Answers, lang: Lang) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(a[k] || (k === 'name' ? UI[lang].there : UI[lang].yourBrand)))
}

function Progress({ index }: { index: number }) {
  const { lang } = useLang()
  const ui = UI[lang]
  const pct = Math.round((index / (STEPS.length - 1)) * 100)
  return (
    <div className="progress" aria-label={`${ui.progress} ${pct}%`}>
      <span>{ui.cold}</span>
      <div className="track"><div className="bar" style={{ width: `${pct}%` }} /></div>
      <span>{ui.hot}</span>
    </div>
  )
}

export default function Check() {
  const { lang } = useLang()
  const ui = UI[lang]
  const [i, setI] = useState(0)
  const [a, setA] = useState<Answers>({})
  const step = STEPS[i]
  const sent = useRef(false)

  // Direction of the last move, so the next question slides in from the right (forward) or the left (back)
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd')
  const picking = useRef(false)

  const next = () => {
    track('check_step', { step: 'id' in step ? step.id : step.kind, index: i })
    setDir('fwd')
    setI((n) => Math.min(n + 1, STEPS.length - 1))
    window.scrollTo(0, 0)
  }
  const back = () => {
    if (i === 0) return navigate('/')
    setDir('back')
    setI(i - 1)
  }
  // Single choice: show the picked option highlighted for a moment, then move on
  const pick = (id: string, value: string) => {
    if (picking.current) return
    picking.current = true
    setA((p) => ({ ...p, [id]: value }))
    setTimeout(() => { picking.current = false; next() }, 220)
  }

  // Keyboard shortcuts like the prototype: A, B, C… to pick, Enter to continue
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (step.kind === 'single') {
        const k = LETTERS.indexOf(e.key.toUpperCase())
        if (k >= 0 && k < step.options.length) pick(step.id, step.options[k].value)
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
    track('check_complete', { total: payload.total, profile: String(a.profile), lang })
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
    // Answers are written as the text the person chose, in Portuguese (easier to read for the Spinly team).
    const answerLines = Object.entries(a).map(([key, value]) => `${labels[key] || key}: ${answerText(key, value, 'pt')}`)
    const scoreLines = [`Style: ${s.S}/100`, `Presence: ${s.P}/100`, `Inventory: ${s.I}/100`, `Novelty: ${s.N}/100`]
    const subject = `New SPIN Creative Check — ${String(a.brand || a.name || 'New lead')} (${payload.total}/100)`
    const fields: Record<string, string> = {
      name: String(a.name || ''),
      phone: String(a.phone || ''),
      email: String(a.email || ''),
      brand: String(a.brand || ''),
      market: String(a.market || ''),
      handle: String(a.handle || ''),
      language: lang === 'pt' ? 'Português' : 'English',
      total: `${payload.total}/100`,
      scores: scoreLines.join('\n'),
      answers: answerLines.join('\n'),
      completed_at: payload.at,
    }

    // Backup route: FormSubmit, used only if our own email function fails.
    const viaFormSubmit = () => {
      if (!CONFIG.leadEndpoint) return
      fetch(CONFIG.leadEndpoint, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
        body: new URLSearchParams({ _subject: subject, _template: 'table', _captcha: 'false', ...fields }),
      }).catch(() => {})
    }

    // keepalive: the email still goes out if the person leaves right away (e.g. taps WhatsApp or checkout).
    fetch('/api/lead', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, fields }),
    })
      .then((r) => { if (!r.ok) viaFormSubmit() })
      .catch(viaFormSubmit)
  }, [step.kind, a, lang])

  return (
    <div className="page check">
      <header className="check-head">
        <div className="check-top"><Logo /><LangSwitch /></div>
        {step.kind !== 'intro' && step.kind !== 'result' && <Progress index={i} />}
      </header>
      <main className="check-body">
        <div className={`step-anim ${dir}`} key={i}>
        {step.kind === 'intro' && <Intro onStart={next} />}
        {step.kind === 'single' && (
          <Question step={step} a={a} onBack={back}>
            <div className="options">
              {step.options.map((o, k) => (
                <button
                  type="button"
                  key={o.value}
                  className={`option ${a[step.id] === o.value ? 'selected' : ''}`}
                  style={{ '--k': k } as React.CSSProperties}
                  onClick={() => pick(step.id, o.value)}
                >
                  <span className="key">{LETTERS[k]}</span>
                  <span><strong>{o.label[lang]}</strong>{o.hint && <small>{o.hint[lang]}</small>}</span>
                </button>
              ))}
            </div>
            <p className="hint">{ui.press} {LETTERS.slice(0, step.options.length).split('').join(' ')}</p>
          </Question>
        )}
        {step.kind === 'multi' && (
          <Question step={step} a={a} onBack={back}>
            <div className="options">
              {step.options.map((o, k) => {
                const on = Array.isArray(a[step.id]) && (a[step.id] as string[]).includes(o.value)
                return (
                  <button type="button" key={o.value} aria-pressed={on} className={`option ${on ? 'selected' : ''}`} style={{ '--k': k } as React.CSSProperties} onClick={() => toggle(step.id, o.value)}>
                    <span className="key">{on ? '✓' : LETTERS[k]}</span>
                    <span><strong>{o.label[lang]}</strong></span>
                  </button>
                )
              })}
            </div>
            <button type="button" className="btn btn-primary" onClick={next}>{ui.continue}</button>
          </Question>
        )}
        {step.kind === 'fields' && (
          <Question step={step} a={a} onBack={back}>
            <form className="fields" onSubmit={(e) => { e.preventDefault(); next() }}>
              {step.fields.map((f) => (
                <label key={f.name}>
                  <span>{f.label[lang]}</span>
                  <input
                    name={f.name}
                    type={f.type || 'text'}
                    placeholder={f.placeholder[lang]}
                    required={f.required}
                    value={String(a[f.name] ?? '')}
                    onChange={(e) => setA({ ...a, [f.name]: e.target.value })}
                  />
                </label>
              ))}
              {step.id === 'contact' && <p className="fine">{ui.privacy}</p>}
              <button type="submit" className="btn btn-primary">{step.id === 'contact' ? ui.seeResult : ui.continue}</button>
            </form>
          </Question>
        )}
        {step.kind === 'result' && <Result a={a} onRetake={() => { setA({}); sent.current = false; setDir('back'); setI(0) }} />}
        </div>
      </main>
      <footer className="check-foot">{ui.footer}</footer>
    </div>
  )
}

function Intro({ onStart }: { onStart: () => void }) {
  const { lang } = useLang()
  const ui = UI[lang]
  return (
    <section className="intro">
      <p className="eyebrow">SPIN Creative Check</p>
      <h1>{ui.introTitle1}<br />{ui.introTitle2}</h1>
      <p className="lead">{ui.introLead}</p>
      <div className="pillars">
        {(Object.keys(PILLARS) as Pillar[]).map((p) => (
          <div key={p}><span className="tile">{p}</span><small>{PILLARS[p].name[lang]}</small></div>
        ))}
      </div>
      <button type="button" className="btn btn-primary" onClick={onStart}>{ui.start}</button>
      <p className="fine">{ui.introFine}</p>
    </section>
  )
}

function Question({ step, a, onBack, children }: { step: Step; a: Answers; onBack: () => void; children: React.ReactNode }) {
  const { lang } = useLang()
  if (step.kind === 'intro' || step.kind === 'result') return null
  return (
    <section className="question">
      {'pillar' in step && step.pillar ? (
        <p className="pillar-badge"><span>{step.pillar}</span>{PILLARS[step.pillar].name[lang]}</p>
      ) : 'eyebrow' in step && step.eyebrow ? (
        <p className="eyebrow">{fill(step.eyebrow[lang], a, lang)}</p>
      ) : null}
      <h1>{fill(step.title[lang], a, lang)}</h1>
      {step.sub && <p className="lead">{step.sub[lang]}</p>}
      {children}
      <button type="button" className="back" onClick={onBack}>{UI[lang].back}</button>
    </section>
  )
}

function Result({ a, onRetake }: { a: Answers; onRetake: () => void }) {
  const { lang } = useLang()
  const ui = UI[lang]
  const s = useMemo(() => scores(a), [a])
  const total = Math.round((s.S + s.P + s.I + s.N) / 4)
  const order = (Object.keys(s) as Pillar[]).sort((x, y) => s[x] - s[y])
  const lowest = order[0]
  const hot = order.filter((p) => s[p] >= 65).length
  const custom = wantsCustom(a)
  const name = String(a.name || ui.there)

  return (
    <section className="result">
      <p className="eyebrow">{ui.yourCheck(name)}</p>
      <h1>{ui.headline(total)}</h1>
      <p className="lead">{[a.brand, a.market].filter(Boolean).join(' · ')}{a.brand ? '. ' : ''}{ui.hotCount(hot)}</p>

      <div className="card score">
        <div className="big">{total}<small>/100</small></div>
        <div className="scale">
          <div className="track"><div className="bar" style={{ width: `${total}%` }} /></div>
          <div className="labels"><span>{ui.cold}</span><span>{ui.warming}</span><span>{ui.hot}</span></div>
        </div>
      </div>

      <h2>{ui.pillarsTitle}</h2>
      <div className="card rows">
        {(Object.keys(PILLARS) as Pillar[]).map((p) => {
          const st = status(s[p])
          return (
            <div className="row" key={p}>
              <span className="tile sm">{p}</span>
              <div className="row-name"><strong>{PILLARS[p].name[lang]}</strong></div>
              <span className={`chip ${st.tone}`}>{st.label[lang]}</span>
              <div className="track sm"><div className={`bar ${st.tone}`} style={{ width: `${s[p]}%` }} /></div>
              <span className="pct">{s[p]}%</span>
            </div>
          )
        })}
      </div>

      <div className="card next">
        <p className="eyebrow">{ui.whereStart}</p>
        <h2>{PILLARS[lowest].tip[lang]}</h2>
        {custom ? (
          <>
            <p>{ui.customText}</p>
            <div className="actions">
              <a className="btn btn-primary" href={contactHref(ui.customMsg(total, String(a.brand || (lang === 'pt' ? 'a minha marca' : 'my brand'))))} onClick={() => track('custom_click', { where: 'result' })}>{ui.talkCustom}</a>
              <a className="btn btn-ghost" href={CONFIG.checkoutUrl} onClick={() => track('checkout_click', { where: 'result_secondary' })}>{ui.orPack}</a>
            </div>
          </>
        ) : (
          <>
            <p>{ui.packText(CONFIG.imageCount)}</p>
            <div className="actions">
              <a className="btn btn-primary" href={CONFIG.checkoutUrl} onClick={() => track('checkout_click', { where: 'result' })}>{ui.getPack} · {CONFIG.price}</a>
              <button type="button" className="btn btn-ghost" onClick={onRetake}>{ui.retake}</button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
