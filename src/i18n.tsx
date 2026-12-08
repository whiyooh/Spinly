import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

// Language: Portuguese for visitors in Brazil, English for everyone else.
// Order: ?lang=pt|en in the URL > choice saved from the EN/PT switch > country from /api/geo > browser language.

export type Lang = 'en' | 'pt'
export type L = { en: string; pt: string }

const KEY = 'spinly_lang'

const isLang = (v: unknown): v is Lang => v === 'en' || v === 'pt'

function saved(): Lang | null {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) { try { localStorage.setItem(KEY, fromUrl) } catch { /* private mode */ } return fromUrl }
  try { const v = localStorage.getItem(KEY); return isLang(v) ? v : null } catch { return null }
}

const fromBrowser = (): Lang => (navigator.language.toLowerCase() === 'pt-br' ? 'pt' : 'en')

async function fromCountry(): Promise<Lang> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 1500)
  try {
    const res = await fetch('/api/geo', { signal: ctrl.signal })
    const { country } = (await res.json()) as { country?: string }
    if (!country) return fromBrowser()
    return country === 'BR' ? 'pt' : 'en'
  } catch {
    return fromBrowser() // local dev or slow network
  } finally {
    clearTimeout(timer)
  }
}

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang | null>(saved)

  useEffect(() => {
    if (lang) return
    let live = true
    fromCountry().then((l) => { if (live) setLangState(l) })
    return () => { live = false }
  }, [lang])

  useEffect(() => {
    if (!lang) return
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.title = lang === 'pt' ? 'Spinly — Packs de criativos para iGaming' : 'Spinly — Creative packs for iGaming'
  }, [lang])

  const setLang = (l: Lang) => {
    try { localStorage.setItem(KEY, l) } catch { /* private mode */ }
    setLangState(l)
  }

  // Wait for the language (at most ~1.5s) so the page never flips from English to Portuguese.
  if (!lang) return null
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

export const tr = (text: L, lang: Lang) => text[lang]

export function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label="Language / Idioma">
      {(['en', 'pt'] as Lang[]).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  )
}
