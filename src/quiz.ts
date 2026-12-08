// SPIN Creative Check: questions and scoring, taken from the Figma flow "Spinly — Creative Check".
// Every text has an English (en) and a Brazilian Portuguese (pt) version.

import type { L, Lang } from './i18n'

export type Pillar = 'S' | 'P' | 'I' | 'N'

export type Option = { label: L; hint?: L; value: string; score?: number }

export type Step =
  | { kind: 'intro' }
  | { kind: 'single'; id: string; eyebrow?: L; pillar?: Pillar; title: L; sub?: L; options: Option[] }
  | { kind: 'multi'; id: string; pillar: Pillar; title: L; sub?: L; options: Option[] }
  | { kind: 'fields'; id: string; eyebrow?: L; title: L; sub?: L; fields: Field[] }
  | { kind: 'result' }

export type Field = { name: string; label: L; placeholder: L; type?: string; required?: boolean }

const t = (en: string, pt: string): L => ({ en, pt })

export const PILLARS: Record<Pillar, { name: L; tip: L }> = {
  S: { name: t('Style', 'Style'), tip: t('Style: one consistent look in every post, so players recognize you at a glance.', 'Style: um visual consistente em todo post, para os jogadores reconhecerem você na hora.') },
  P: { name: t('Presence', 'Presence'), tip: t('Presence: show up on more of the channels where your players already are.', 'Presence: apareça em mais canais onde seus jogadores já estão.') },
  I: { name: t('Inventory', 'Inventory'), tip: t('Inventory: build a library of ready art for every game you promote.', 'Inventory: monte uma biblioteca de artes prontas para cada jogo que você divulga.') },
  N: { name: t('Novelty', 'Novelty'), tip: t('Novelty: fresh art every week, so your feed never looks the same.', 'Novelty: arte nova toda semana, para seu feed nunca parecer igual.') },
}

export const STEPS: Step[] = [
  { kind: 'intro' },
  {
    kind: 'single', id: 'profile', eyebrow: t('To start', 'Para começar'), title: t('What best describes you?', 'O que melhor descreve você?'),
    options: [
      { label: t('Affiliate', 'Afiliado'), value: 'affiliate' },
      { label: t('Streamer / influencer', 'Streamer / influenciador'), value: 'streamer' },
      { label: t('Casino operator', 'Operador de cassino'), value: 'casino_operator' },
      { label: t('Sportsbook operator', 'Operador de apostas esportivas'), value: 'sportsbook_operator' },
      { label: t('Agency / media buyer', 'Agência / gestor de tráfego'), value: 'agency' },
      { label: t('Telegram community admin', 'Admin de comunidade no Telegram'), value: 'telegram_admin' },
      { label: t('Tipster', 'Tipster'), value: 'tipster' },
      { label: t('Something else', 'Outro'), value: 'other' },
    ],
  },
  {
    kind: 'fields', id: 'name', eyebrow: t('Nice to meet you', 'Prazer em conhecer'), title: t('What should we call you?', 'Como podemos te chamar?'), sub: t('Your first name is fine.', 'Só o primeiro nome já basta.'),
    fields: [{ name: 'name', label: t('Your name', 'Seu nome'), placeholder: t('E.g. Alex', 'Ex.: Ana'), required: true }],
  },
  {
    kind: 'fields', id: 'brand', eyebrow: t('Nice to meet you, {name}', 'Prazer, {name}'), title: t('Now, your brand.', 'Agora, sua marca.'), sub: t('This is how players find you out there.', 'É assim que os jogadores encontram você.'),
    fields: [
      { name: 'brand', label: t('Brand or project name', 'Nome da marca ou projeto'), placeholder: t('E.g. LuckyStream', 'Ex.: LuckyStream'), required: true },
      { name: 'handle', label: t('Main social handle', 'Perfil principal nas redes'), placeholder: t('E.g. @luckystream', 'Ex.: @luckystream') },
      { name: 'market', label: t('Main market', 'Mercado principal'), placeholder: t('E.g. Brazil', 'Ex.: Brasil') },
    ],
  },
  {
    kind: 'single', id: 'time', eyebrow: t('Getting to know you', 'Conhecendo você'), title: t('How long has {brand} been live?', 'Há quanto tempo {brand} está no ar?'),
    options: [
      { label: t('Less than 1 year', 'Menos de 1 ano'), value: '<1y' },
      { label: t('1 to 3 years', '1 a 3 anos'), value: '1-3y' },
      { label: t('3 to 5 years', '3 a 5 anos'), value: '3-5y' },
      { label: t('More than 5 years', 'Mais de 5 anos'), value: '5y+' },
    ],
  },
  {
    kind: 'single', id: 'style', pillar: 'S', title: t('Do your creatives have a consistent look?', 'Seus criativos têm um visual consistente?'), sub: t('Logo, colors and type working together in every post.', 'Logo, cores e fontes funcionando juntos em todo post.'),
    options: [
      { label: t("I don't have a logo yet", 'Ainda não tenho logo'), value: 'no_logo', score: 15 },
      { label: t('I have a logo, but every post looks different', 'Tenho logo, mas cada post sai de um jeito'), value: 'logo_only', score: 45 },
      { label: t('Logo and colors, but no brand guide', 'Logo e cores, mas sem manual de marca'), value: 'no_guide', score: 70 },
      { label: t('Full brand kit with guidelines', 'Kit de marca completo, com manual'), value: 'brand_kit', score: 95 },
    ],
  },
  {
    kind: 'multi', id: 'presence', pillar: 'P', title: t('Where do players see you?', 'Onde os jogadores veem você?'), sub: t('Select every channel where you post today.', 'Marque todos os canais onde você posta hoje.'),
    options: [
      { label: t('Instagram', 'Instagram'), value: 'instagram' },
      { label: t('TikTok', 'TikTok'), value: 'tiktok' },
      { label: t('Telegram', 'Telegram'), value: 'telegram' },
      { label: t('Kick, Twitch or YouTube', 'Kick, Twitch ou YouTube'), value: 'streaming' },
      { label: t('X (Twitter)', 'X (Twitter)'), value: 'x' },
    ],
  },
  {
    kind: 'single', id: 'inventory', pillar: 'I', title: t('How many ready-to-post creatives do you have?', 'Quantos criativos prontos para postar você tem?'), sub: t('Covers, banners, characters and scenes all count.', 'Capas, banners, personagens e cenas, tudo conta.'),
    options: [
      { label: t('Almost none, I make them as I go', 'Quase nenhum, faço na hora'), value: 'none', score: 15 },
      { label: t('A few, reused over and over', 'Alguns, que repito toda hora'), value: 'few', score: 40 },
      { label: t('A folder for each game I promote', 'Uma pasta para cada jogo que divulgo'), value: 'folders', score: 70 },
      { label: t('An organized library by game and format', 'Uma biblioteca organizada por jogo e formato'), value: 'library', score: 95 },
    ],
  },
  {
    kind: 'single', id: 'novelty', pillar: 'N', title: t('How often do you refresh your creatives?', 'Com que frequência você renova seus criativos?'),
    options: [
      { label: t('Same art for months', 'A mesma arte por meses'), value: 'months', score: 15 },
      { label: t('Only when results drop', 'Só quando o resultado cai'), value: 'when_drop', score: 40 },
      { label: t('About once a month', 'Mais ou menos uma vez por mês'), value: 'monthly', score: 70 },
      { label: t('New drops every week', 'Novidade toda semana'), value: 'weekly', score: 95 },
    ],
  },
  {
    kind: 'single', id: 'games', title: t('Which games do you promote the most?', 'Quais jogos você mais divulga?'), sub: t('Pick the one that brings you the most players.', 'Escolha o que mais traz jogadores para você.'),
    options: [
      { label: t('Slots', 'Slots'), value: 'slots' },
      { label: t('Crash games', 'Crash games'), value: 'crash' },
      { label: t('Live casino', 'Cassino ao vivo'), value: 'live' },
      { label: t('A bit of everything', 'Um pouco de tudo'), value: 'mix' },
    ],
  },
  {
    kind: 'single', id: 'budget', eyebrow: t('Almost there, {name}', 'Quase lá, {name}'), title: t('How much do you spend on creatives per month?', 'Quanto você gasta com criativos por mês?'), sub: t("Helps us point you to the right option. It won't show in your result.", 'Ajuda a indicar a melhor opção para você. Não aparece no seu resultado.'),
    options: [
      { label: t('Under US$100', 'Menos de US$100'), value: '<100' },
      { label: t('US$100 to 500', 'US$100 a 500'), value: '100-500' },
      { label: t('US$500 to 2,000', 'US$500 a 2.000'), value: '500-2000' },
      { label: t('Over US$2,000', 'Mais de US$2.000'), value: '2000+' },
      { label: t("I'd rather not say", 'Prefiro não dizer'), value: 'na' },
    ],
  },
  {
    kind: 'single', id: 'priority', eyebrow: t('Last question about your business', 'Última pergunta sobre o seu negócio'), title: t('If we fixed one thing in the next 30 days, what would it be?', 'Se a gente resolvesse uma coisa nos próximos 30 dias, qual seria?'),
    options: [
      { label: t('Never run out of art', 'Nunca ficar sem arte'), hint: t('Post every day without repeating creatives', 'Postar todo dia sem repetir criativos'), value: 'never_run_out' },
      { label: t('Look more premium', 'Parecer mais premium'), hint: t('Stand out from other affiliates in the feed', 'Se destacar dos outros afiliados no feed'), value: 'premium' },
      { label: t('Get more clicks', 'Ter mais cliques'), hint: t('Creatives that make players stop and tap', 'Criativos que fazem o jogador parar e clicar'), value: 'clicks' },
      { label: t('Own characters', 'Personagens próprios'), hint: t('Visuals only my brand uses', 'Visuais que só a minha marca usa'), value: 'own_characters' },
    ],
  },
  {
    kind: 'fields', id: 'contact', eyebrow: t('Your check is ready', 'Seu check está pronto'), title: t('Where should we send your result, {name}?', 'Para onde mandamos seu resultado, {name}?'), sub: t('Your result shows on the next screen. Spinly sends your next step on WhatsApp or Telegram.', 'Seu resultado aparece na próxima tela. A Spinly manda o próximo passo pelo WhatsApp ou Telegram.'),
    fields: [
      { name: 'phone', label: t('WhatsApp or Telegram', 'WhatsApp ou Telegram'), placeholder: t('+1 555 123 4567', '+55 11 91234-5678'), type: 'tel', required: true },
      { name: 'email', label: t('Email (optional)', 'Email (opcional)'), placeholder: t('you@brand.com', 'voce@marca.com'), type: 'email' },
    ],
  },
  { kind: 'result' },
]

export type Answers = Record<string, string | string[]>

export function scores(a: Answers): Record<Pillar, number> {
  const pick = (id: string) => {
    const step = STEPS.find((s) => 'id' in s && s.id === id)
    if (!step || step.kind !== 'single') return 0
    return step.options.find((o) => o.value === a[id])?.score ?? 0
  }
  const channels = Array.isArray(a.presence) ? a.presence.length : 0
  return {
    S: pick('style'),
    P: Math.min(100, channels * 25),
    I: pick('inventory'),
    N: pick('novelty'),
  }
}

export function status(score: number) {
  if (score >= 65) return { label: t('Hot', 'Quente'), tone: 'good' }
  if (score >= 40) return { label: t('Warming up', 'Esquentando'), tone: 'mid' }
  return { label: t('Cold', 'Frio'), tone: 'low' }
}

// The readable text of an answer (e.g. "no_guide" -> "Logo and colors, but no brand guide"), used in the lead email.
export function answerText(id: string, value: string | string[], lang: Lang): string {
  const step = STEPS.find((s) => 'id' in s && s.id === id)
  if (!step || (step.kind !== 'single' && step.kind !== 'multi')) return Array.isArray(value) ? value.join(', ') : value
  const label = (v: string) => step.options.find((o) => o.value === v)?.label[lang] ?? v
  return Array.isArray(value) ? value.map(label).join(', ') : label(value)
}

// Who gets pointed to Custom first: operators, agencies, big budgets, or people asking for own characters
export function wantsCustom(a: Answers) {
  return (
    a.priority === 'own_characters' ||
    a.budget === '2000+' ||
    ['casino_operator', 'sportsbook_operator', 'agency'].includes(String(a.profile))
  )
}
