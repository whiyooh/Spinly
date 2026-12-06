// Sends a named event to GA4 and Microsoft Clarity when they are loaded.
// Use it on every important click so you can see where people drop off.

type Params = Record<string, string | number | boolean | undefined>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    clarity?: (...args: unknown[]) => void
  }
}

export function track(event: string, params: Params = {}) {
  try {
    window.gtag?.('event', event, params)
    window.clarity?.('event', event)
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined) window.clarity?.('set', k, String(v))
    }
  } catch {
    /* analytics must never break the page */
  }
  if (import.meta.env.DEV) console.info('[track]', event, params)
}
