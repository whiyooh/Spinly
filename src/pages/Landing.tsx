import { useState } from 'react'
import { CONFIG } from '../config'
import { track } from '../analytics'
import { navigate } from '../App'
import { Img, Logo } from '../components/ui'
import { LangSwitch, useLang } from '../i18n'

// Built from the Figma frame "Spinly — Home" (file Spinly.co, node 3:32).
// All texts in English (en) and Brazilian Portuguese (pt).

const tileImages = {
  'golden-reels': '/images/home/tile-golden-reels.jpg',
  'rocket-x': '/images/home/tile-rocket-x.jpg',
  'roulette-night': '/images/home/tile-roulette-night.jpg',
}

const COPY = {
  en: {
    nav: ['Packs', 'How it works', 'Pricing', 'FAQ'],
    navCta: 'Get a pack',
    h1: 'Creatives that make players spin.',
    eyebrow: 'Creative packs for iGaming brands',
    lead: 'Ready-to-launch game covers, promo banners and social kits for casinos and sportsbooks. Built for international markets, delivered in every size you need.',
    browse: 'Browse packs',
    custom: 'Order custom work',
    tiles: { 'golden-reels': ['Slot cover', 'Golden Reels'], 'rocket-x': ['Crash', 'Rocket X'], 'roulette-night': ['Live', 'Roulette Night'] },
    categories: ['Slots', 'Live casino', 'Crash games', 'Sportsbook', 'Bonuses & CRM', 'Affiliates'],
    packsTitle: 'Pick your pack',
    packsSub: 'Ready-made image packs, organized by game and category, for lobbies, apps, ads and social.',
    packs: [
      { title: 'Game Covers', text: 'Lobby thumbnails for slots, live and crash games, matched to your brand.', meta: '1:1 · 3:4 · 16:9 · PNG' },
      { title: 'Promo Banners', text: 'Welcome offers, free spins and reloads, ready for site, app and ads.', meta: 'Web · app · display ad sizes' },
      { title: 'Social Kits', text: 'Feed posts, stories and reels covers for launches and weekly promos.', meta: '1:1 · 4:5 · 9:16' },
      { title: 'CRM & Push', text: 'Email headers, push and in-app visuals for retention campaigns.', meta: 'Email · push · in-app' },
    ],
    howTitle: 'How it works',
    steps: [
      ['1. Choose a pack', 'Ready-made packs or a custom brief for your brand and games.'],
      ['2. Send your brand', 'Logo, colors, games and markets. We adapt copy and layout per region.'],
      ['3. Launch', 'Get your files delivered in [DELIVERY TIME].'],
    ],
    pricingTitle: 'Pricing',
    packPlan: 'The Creative Pack',
    packDesc: `${CONFIG.imageCount} curated images of iGaming characters and scenes, organized by game and category.`,
    packItems: ['Slots, crash and live casino', 'Characters, scenes and visual elements', 'Image files (PNG / JPG), ready to post', 'Flat images, no layered source files'],
    packCta: 'Get the pack',
    customPlan: 'Custom for your brand',
    customPrice: "Let's talk",
    customDesc: 'Your own characters and scenes, created from scratch around your brand. Built for operators, affiliates and creators who want visuals no one else has.',
    customItems: ['Characters wearing your logo, colors and merch', 'Scenes for your launches, promos and campaigns', 'Formats for social, site, app and ads', 'Image files (PNG / JPG), ready to post'],
    customCta: 'Book a call',
    faqs: [
      { q: 'Can you adapt packs to my brand?', a: 'The ready-made pack is not customised. For characters and scenes made for your brand, choose Custom and we will talk.' },
      { q: 'Which markets do you cover?', a: 'We build for international markets and adapt copy and layout per region. [MARKETS]' },
      { q: 'Do I get the source files?', a: 'No. The pack comes as flat image files (PNG / JPG). Layered source files are not included.' },
      { q: 'How do I pay?', a: 'Through our secure checkout. [PAYMENT METHODS]' },
    ],
    ctaTitle: 'Ready for your next drop?',
    ctaText: 'Tell us your brand, games and markets. We reply within [RESPONSE TIME].',
    ctaBtn: 'Start a project',
    legal: 'Creative assets for licensed operators only. 18+. Play responsibly.',
  },
  pt: {
    nav: ['Packs', 'Como funciona', 'Preços', 'FAQ'],
    navCta: 'Quero um pack',
    h1: 'Criativos que fazem o jogador girar.',
    eyebrow: 'Packs de criativos para marcas de iGaming',
    lead: 'Capas de jogos, banners de promoção e kits para redes sociais, prontos para cassinos e casas de apostas. Feitos para mercados internacionais, entregues em todos os tamanhos que você precisa.',
    browse: 'Ver os packs',
    custom: 'Pedir projeto personalizado',
    tiles: { 'golden-reels': ['Capa de slot', 'Golden Reels'], 'rocket-x': ['Crash', 'Rocket X'], 'roulette-night': ['Ao vivo', 'Roulette Night'] },
    categories: ['Slots', 'Cassino ao vivo', 'Crash games', 'Apostas esportivas', 'Bônus & CRM', 'Afiliados'],
    packsTitle: 'Escolha seu pack',
    packsSub: 'Packs de imagens prontos, organizados por jogo e categoria, para lobbies, apps, anúncios e redes sociais.',
    packs: [
      { title: 'Capas de jogos', text: 'Thumbnails de lobby para slots, cassino ao vivo e crash, combinando com a sua marca.', meta: '1:1 · 3:4 · 16:9 · PNG' },
      { title: 'Banners de promoção', text: 'Bônus de boas-vindas, giros grátis e recargas, prontos para site, app e anúncios.', meta: 'Web · app · tamanhos de anúncio' },
      { title: 'Kits para redes', text: 'Posts de feed, stories e capas de reels para lançamentos e promoções da semana.', meta: '1:1 · 4:5 · 9:16' },
      { title: 'CRM & Push', text: 'Cabeçalhos de email, push e visuais in-app para campanhas de retenção.', meta: 'Email · push · in-app' },
    ],
    howTitle: 'Como funciona',
    steps: [
      ['1. Escolha um pack', 'Packs prontos ou um briefing personalizado para a sua marca e seus jogos.'],
      ['2. Mande sua marca', 'Logo, cores, jogos e mercados. Adaptamos texto e layout para cada região.'],
      ['3. Lance', 'Receba seus arquivos em [DELIVERY TIME].'],
    ],
    pricingTitle: 'Preços',
    packPlan: 'The Creative Pack',
    packDesc: `${CONFIG.imageCount} imagens selecionadas de personagens e cenas de iGaming, organizadas por jogo e categoria.`,
    packItems: ['Slots, crash e cassino ao vivo', 'Personagens, cenas e elementos visuais', 'Arquivos de imagem (PNG / JPG), prontos para postar', 'Imagens finais, sem arquivos editáveis em camadas'],
    packCta: 'Quero o pack',
    customPlan: 'Personalizado para sua marca',
    customPrice: 'Vamos conversar',
    customDesc: 'Seus próprios personagens e cenas, criados do zero em torno da sua marca. Para operadores, afiliados e criadores que querem visuais que ninguém mais tem.',
    customItems: ['Personagens com seu logo, cores e produtos', 'Cenas para seus lançamentos, promoções e campanhas', 'Formatos para redes sociais, site, app e anúncios', 'Arquivos de imagem (PNG / JPG), prontos para postar'],
    customCta: 'Agendar uma conversa',
    faqs: [
      { q: 'Vocês adaptam os packs para a minha marca?', a: 'O pack pronto não é personalizado. Para personagens e cenas feitos para a sua marca, escolha o Personalizado e a gente conversa.' },
      { q: 'Quais mercados vocês atendem?', a: 'Criamos para mercados internacionais e adaptamos texto e layout para cada região. [MARKETS]' },
      { q: 'Recebo os arquivos editáveis?', a: 'Não. O pack vem com imagens finais (PNG / JPG). Arquivos editáveis em camadas não estão incluídos.' },
      { q: 'Como faço o pagamento?', a: 'Pelo nosso checkout seguro. [PAYMENT METHODS]' },
    ],
    ctaTitle: 'Pronto para o próximo lançamento?',
    ctaText: 'Conte sobre sua marca, seus jogos e mercados. Respondemos em até [RESPONSE TIME].',
    ctaBtn: 'Começar um projeto',
    legal: 'Criativos apenas para operadores licenciados. 18+. Jogue com responsabilidade.',
  },
}

const NAV_IDS = ['#packs', '#how', '#pricing', '#faq']

function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {faqs.map((f, i) => (
        <div className="faq-item" key={i}>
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
  const { lang } = useLang()
  const c = COPY[lang]
  const buy = (where: string) => track('checkout_click', { where })
  // The SPIN Creative Check (/check) is the next screen of the funnel.
  const goCheck = (where: string) => { track('check_start_click', { where }); navigate('/check') }

  return (
    <div className="page home">
      <header className="nav wrap">
        <Logo />
        <nav aria-label="Main">
          {c.nav.map((label, i) => <a key={NAV_IDS[i]} href={NAV_IDS[i]}>{label}</a>)}
        </nav>
        <div className="nav-end">
          <LangSwitch />
          <a className="btn btn-primary btn-nav" href={CONFIG.checkoutUrl} onClick={() => buy('nav')}>{c.navCta}</a>
        </div>
      </header>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <h1>{c.h1}</h1>
          <p className="eyebrow">{c.eyebrow}</p>
          <p className="lead">{c.lead}</p>
          <div className="actions">
            <a className="btn btn-primary" href="#packs" onClick={() => track('browse_packs_click', { where: 'hero' })}>{c.browse}</a>
            <button type="button" className="btn btn-ghost" onClick={() => goCheck('hero')}>{c.custom}</button>
          </div>
          <div className="hero-dragon" aria-hidden="true">
            <Img src="/images/home/dragon.png" alt="" loading="eager" />
          </div>
        </div>
        <div className="tiles">
          {(Object.keys(tileImages) as (keyof typeof tileImages)[]).map((key) => (
            <article className={`game-tile tile-${key}`} key={key}>
              <Img src={tileImages[key]} alt="" />
              <p className="tile-label">{c.tiles[key][0]}</p>
              <h3 className="tile-title">{c.tiles[key][1]}</h3>
            </article>
          ))}
        </div>
      </section>

      <div className="strip">
        <div className="wrap">{c.categories.map((cat) => <span key={cat}>{cat}</span>)}</div>
      </div>

      <section className="wrap section" id="packs">
        <h2>{c.packsTitle}</h2>
        <p className="sub">{c.packsSub}</p>
        <div className="packs">
          {c.packs.map((p, i) => (
            <article className="card pack" key={i}>
              <span className="pack-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <small>{p.meta}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section" id="how">
        <h2>{c.howTitle}</h2>
        <div className="steps">
          {c.steps.map(([title, text], i) => (
            <div className={`step ${i === 0 ? 'active' : ''}`} key={i}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap section" id="pricing">
        <h2>{c.pricingTitle}</h2>
        <div className="plans">
          <div className="card plan plan-featured">
            <h3>{c.packPlan}</h3>
            <p className="price">{CONFIG.price}</p>
            <p>{c.packDesc}</p>
            <ul>{c.packItems.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="btn btn-primary" href={CONFIG.checkoutUrl} onClick={() => buy('pricing')}>{c.packCta}</a>
          </div>
          <div className="card plan plan-custom">
            <h3>{c.customPlan}</h3>
            <p className="price">{c.customPrice}</p>
            <p>{c.customDesc}</p>
            <ul>{c.customItems.map((item) => <li key={item}>{item}</li>)}</ul>
            <button type="button" className="btn btn-call" onClick={() => { track('custom_click', { where: 'pricing' }); goCheck('pricing_custom') }}>{c.customCta}</button>
          </div>
        </div>
      </section>

      <section className="wrap section narrow" id="faq">
        <h2>FAQ</h2>
        <Faq key={lang} faqs={c.faqs} />
      </section>

      <section className="wrap section">
        <div className="cta">
          <div>
            <h2>{c.ctaTitle}</h2>
            <p>{c.ctaText}</p>
          </div>
          <button type="button" className="btn btn-dark" onClick={() => goCheck('footer_cta')}>{c.ctaBtn}</button>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Spinly · spinly.co</span>
          <span>{c.legal}</span>
        </div>
      </footer>
    </div>
  )
}
