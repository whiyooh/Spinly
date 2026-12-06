import { useState, type ImgHTMLAttributes } from 'react'

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2.5" />
      <path d="M14 3v22M3 14h22M6.2 6.2l15.6 15.6M21.8 6.2L6.2 21.8" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  )
}

export function Logo({ href = '/' }: { href?: string }) {
  return (
    <a className="logo" href={href} aria-label="Spinly home">
      <span className="logo-mark"><LogoMark /></span>
      spinly
    </a>
  )
}

// Image that hides itself if the file is missing, so the layout never shows a broken icon.
// Export the files listed in README.md into /public/images.
export function Img(props: ImgHTMLAttributes<HTMLImageElement>) {
  const [ok, setOk] = useState(true)
  if (!ok) return <div className={`img-missing ${props.className ?? ''}`} aria-hidden="true" />
  return <img loading="lazy" {...props} onError={() => setOk(false)} />
}
