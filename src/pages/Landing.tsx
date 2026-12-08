import { useState } from 'react'
import { CONFIG, contactHref } from '../config'
import { track } from '../analytics'
import { navigate } from '../App'
import { Img, Logo } from '../components/ui'

// Built from the Figma frame "Spinly — Home" (file Spinly.co, node 3:32).

const tiles = [
  { key: 'golden-reels', label: 'Slot cover', title: 'Golden Reels', img: '/images/home/tile-golden-reels.jpg' },
  { key: 'rocket-x', label: 'Crash', title: 'Rocket X', img: '/images/home/tile-rocket-x.jpg' },
  { key: 'roulette-night', label: 'Live', title: 'Roulette Night', img: '/images/home/tile-roulette-night.jpg' },
]

const categories = ['Slots', 'Live casino', 'Crash games', 'Sportsbook', 'Bonuses & CRM', 'Affiliates']

const packs = [
  { n: '01', title: 'Game Covers', text: 'Lobby thumbnails for slots, live and crash games, matched to your brand.', meta: '1:1 · 3:4 · 16:9 · PNG' },
  { n: '02', title: 'Promo Banners', text: 'Welcome offers, free spins and reloads, ready for site, app and ads.', meta: 'Web · app · display ad sizes' },
  { n: '03', title: 'Social Kits', text: 'Feed posts, stories and reels covers for launches and weekly promos.', meta: '1:1 · 4:5 · 9:16' },
  { n: '04', title: 'CRM & Push', text: 'Email headers, push and in-app visuals for retention campaigns.', meta: 'Email · push · in-app' },
]

const faqs = [
  { q: 'Can you adapt packs to my brand?', a: 'The ready-made pack is not customised. For characters and scenes made for your brand, choose Custom and we will talk.' },
  { q: 'Which markets do you cover?', a: 'We build for international markets and adapt copy and layout per region. [MARKETS]' },
  { q: 'Do I get the source files?', a: 'No. The pack comes as flat image files (PNG / JPG). Layered source files are not included.' },
  { q: 'How do I pay?', a: 'Through our secure checkout. [PAYMENT METHODS]' },
]

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div className="faq-item" key={f.q}>
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => { setOpen(open === i ? -1 : i); track('faq_toggle', { question: f.q }) }}
          >
            {f.q}<span aria-hidden="true">{open === i ? '–' : '+'}</span>
          </button>
          {open === i && <p>{f.a}</p>}
        </div>
      ))}
    </div>
  )
}

export default function Landing() {
  const buy = (where: string) => track('checkout_click', { where })
  // The SPIN Creative Check (/check) is the next screen of the funnel.
  const goCheck = (where: string) => { track('check_start_click', { where }); navigate('/check') }

  return (
    <div className="page home">
      <header className="nav wrap">
        <Logo />
        <nav aria-label="Main">
          <a href="#packs">Packs</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-primary btn-nav" href={CONFIG.checkoutUrl} onClick={() => buy('nav')}>Get a pack</a>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <h1>Creatives that make players spin.</h1>
          <p className="eyebrow">Creative packs for iGaming brands</p>
          <p className="lead">Ready-to-launch game covers, promo banners and social kits for casinos and sportsbooks. Built for international markets, delivered in every size you need.</p>
          <div className="actions">
            <a className="btn btn-primary" href="#packs" onClick={() => track('browse_packs_click', { where: 'hero' })}>Browse packs</a>
            <button type="button" className="btn btn-ghost" onClick={() => goCheck('hero')}>Order custom work</button>
          </div>
          <div className="hero-dragon" aria-hidden="true">
            <Img src="/images/home/dragon.png" alt="" loading="eager" />
          </div>
        </div>
        <div className="tiles">
          {tiles.map((t) => (
            <article className={`game-tile tile-${t.key}`} key={t.key}>
              <Img src={t.img} alt="" />
              <p className="tile-label">{t.label}</p>
              <h3 className="tile-title">{t.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <div className="strip">
        <div className="wrap">{categories.map((c) => <span key={c}>{c}</span>)}</div>
      </div>

      <section className="wrap section" id="packs">
        <h2>Pick your pack</h2>
        <p className="sub">Ready-made image packs, organized by game and category, for lobbies, apps, ads and social.</p>
        <div className="packs">
          {packs.map((p) => (
            <article className="card pack" key={p.n}>
              <span className="pack-n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <small>{p.meta}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="how">
        <h2>How it works</h2>
        <div className="steps">
          <div className="step active"><h3>1. Choose a pack</h3><p>Ready-made packs or a custom brief for your brand and games.</p></div>
          <div className="step"><h3>2. Send your brand</h3><p>Logo, colors, games and markets. We adapt copy and layout per region.</p></div>
          <div className="step"><h3>3. Launch</h3><p>Get your files delivered in [DELIVERY TIME].</p></div>
        </div>
      </section>

      <section className="wrap section" id="pricing">
        <h2>Pricing</h2>
        <div className="plans">
          <div className="card plan plan-featured">
            <h3>The Creative Pack</h3>
            <p className="price">{CONFIG.price}</p>
            <p>{CONFIG.imageCount} curated images of iGaming characters and scenes, organized by game and category.</p>
            <ul>
              <li>Slots, crash and live casino</li>
              <li>Characters, scenes and visual elements</li>
              <li>Image files (PNG / JPG), ready to post</li>
              <li>Flat images, no layered source files</li>
            </ul>
            <a className="btn btn-primary" href={CONFIG.checkoutUrl} onClick={() => buy('pricing')}>Get the pack</a>
          </div>
          <div className="card plan plan-custom">
            <h3>Custom for your brand</h3>
            <p className="price">Let's talk</p>
            <p>Your own characters and scenes, created from scratch around your brand. Built for operators, affiliates and creators who want visuals no one else has.</p>
            <ul>
              <li>Characters wearing your logo, colors and merch</li>
              <li>Scenes for your launches, promos and campaigns</li>
              <li>Formats for social, site, app and ads</li>
              <li>Image files (PNG / JPG), ready to post</li>
            </ul>
            <a className="btn btn-call" href={contactHref('Hi Spinly! I want custom creatives for my brand.')} onClick={() => track('custom_click', { where: 'pricing' })}>Book a call</a>
          </div>
        </div>
      </section>

      <section className="wrap section narrow" id="faq">
        <h2>FAQ</h2>
        <Faq />
      </section>

      <section className="wrap section">
        <div className="cta">
          <div>
            <h2>Ready for your next drop?</h2>
            <p>Tell us your brand, games and markets. We reply within [RESPONSE TIME].</p>
          </div>
          <button type="button" className="btn btn-dark" onClick={() => goCheck('footer_cta')}>Start a project</button>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Spinly · spinly.co</span>
          <span>Creative assets for licensed operators only. 18+. Play responsibly.</span>
        </div>
      </footer>
    </div>
  )
}
