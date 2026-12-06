import { useState } from 'react'
import { CONFIG, contactHref } from '../config'
import { track } from '../analytics'
import { navigate } from '../App'
import { Img, Logo } from '../components/ui'

const modules = [
  { key: 'slots', name: 'Slots', img: '/images/module-slots.jpg', text: 'Tigers, rabbits, dragons, gods and more, in characters and full scenes.' },
  { key: 'crash', name: 'Crash', img: '/images/module-crash.jpg', text: 'Pilots, planes and sky scenes built for crash game promos.' },
  { key: 'live', name: 'Live casino', img: '/images/module-live.jpg', text: 'Croupiers, roulette, dice and cards for live casino content.' },
]

const gallery = Array.from({ length: 8 }, (_, i) => `/images/gallery-${i + 1}.jpg`)

const faqs = [
  { q: 'What exactly do I get?', a: `${CONFIG.imageCount} images of iGaming characters and scenes, organized in folders for Slots, Crash and Live Casino. You download everything right after payment.` },
  { q: 'Do I get the source files?', a: 'No. The pack comes as flat image files (PNG / JPG). Layered source files are not included.' },
  { q: 'Can you adapt the pack to my brand?', a: 'The ready-made pack is not customised. For characters and scenes made for your brand, choose Custom and we will talk.' },
  { q: 'How can I use the images?', a: 'In your own marketing: social media, ads, websites, Telegram channels and streams. You can\'t resell, share or redistribute the files themselves.' },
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
  const goCheck = (where: string) => { track('check_start_click', { where }); navigate('/check') }

  return (
    <div className="page">
      <header className="nav wrap">
        <Logo />
        <nav aria-label="Main">
          <a href="#packs">What's inside</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-primary btn-sm" href={CONFIG.checkoutUrl} onClick={() => buy('nav')}>Get the pack</a>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Creative packs for iGaming brands</p>
          <h1>Creatives that make players spin.</h1>
          <p className="lead">{CONFIG.imageCount} ready-to-post images of characters and scenes for slots, crash and live casino. Built for affiliates, streamers and operators in international markets.</p>
          <div className="actions">
            <a className="btn btn-primary" href={CONFIG.checkoutUrl} onClick={() => buy('hero')}>Get the pack · {CONFIG.price}</a>
            <button type="button" className="btn btn-ghost" onClick={() => goCheck('hero')}>Take the 2-min Creative Check</button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="glow" />
          <Img className="hero-dragon" src="/images/hero-dragon.png" alt="" />
          <Img className="hero-zeus" src="/images/hero-zeus.png" alt="" />
          <Img className="hero-plane" src="/images/hero-bull-plane.png" alt="" />
        </div>
      </section>

      <div className="strip">
        <div className="wrap"><span>Slots</span><span>Crash games</span><span>Live casino</span><span>Characters</span><span>Scenes</span><span>Ready to post</span></div>
      </div>

      <section className="wrap section" id="packs">
        <h2>What's inside the pack</h2>
        <p className="sub">{CONFIG.imageCount} images organized by module and game, so you always find the right art fast.</p>
        <div className="modules">
          {modules.map((m) => (
            <article className="card module" key={m.key}>
              <Img className="module-img" src={m.img} alt={`${m.name} creatives preview`} />
              <h3>{m.name}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
        <div className="gallery" aria-label="Pack preview">
          {gallery.map((src, i) => <Img key={src} src={src} alt={`Pack preview ${i + 1}`} />)}
        </div>
      </section>

      <section className="wrap section" id="how">
        <h2>How it works</h2>
        <div className="steps">
          <div className="step active"><h3>1. Get the pack</h3><p>Pay once through our secure checkout.</p></div>
          <div className="step"><h3>2. Download</h3><p>Your download link arrives right after payment.</p></div>
          <div className="step"><h3>3. Post</h3><p>Pick the art for your game and post. No editing needed.</p></div>
        </div>
      </section>

      <section className="wrap section" id="pricing">
        <h2>Pricing</h2>
        <div className="plans">
          <div className="card plan plan-featured">
            <h3>The Creative Pack <span className="badge">Ready to use</span></h3>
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
          <div className="card plan">
            <h3>Custom for your brand</h3>
            <p className="price">Let's talk</p>
            <p>Your own characters and scenes, made around your brand. For operators, affiliates and creators who want visuals no one else has.</p>
            <ul>
              <li>Characters wearing your logo, colors and merch</li>
              <li>Scenes for your launches, promos and campaigns</li>
              <li>Formats for social, site, app and ads</li>
              <li>Scope, timeline and price agreed per project</li>
            </ul>
            <a className="btn btn-ghost" href={contactHref('Hi Spinly! I want custom creatives for my brand.')} onClick={() => track('custom_click', { where: 'pricing' })}>Book a call</a>
          </div>
        </div>
      </section>

      <section className="wrap section check-promo">
        <div className="card">
          <p className="eyebrow">SPIN Creative Check</p>
          <h2>Do your creatives stop the scroll?</h2>
          <p className="sub">Answer a few quick questions and see where your creatives stand on Style, Presence, Inventory and Novelty. About 2 minutes. Free.</p>
          <button type="button" className="btn btn-primary" onClick={() => goCheck('promo')}>Start the check</button>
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
            <p>Grab the pack today, or tell us about your brand for custom work.</p>
          </div>
          <a className="btn btn-dark" href={CONFIG.checkoutUrl} onClick={() => buy('footer_cta')}>Get the pack</a>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Spinly · spinly.co</span>
          <span>Creative assets for licensed operators and their partners only. 18+. Play responsibly.</span>
        </div>
      </footer>
    </div>
  )
}
