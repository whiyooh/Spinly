// SPIN Creative Check: questions and scoring, taken from the Figma flow "Spinly — Creative Check".

export type Pillar = 'S' | 'P' | 'I' | 'N'

export type Option = { label: string; hint?: string; value: string; score?: number }

export type Step =
  | { kind: 'intro' }
  | { kind: 'single'; id: string; eyebrow?: string; pillar?: Pillar; title: string; sub?: string; options: Option[] }
  | { kind: 'multi'; id: string; pillar: Pillar; title: string; sub?: string; options: Option[] }
  | { kind: 'fields'; id: string; eyebrow?: string; title: string; sub?: string; fields: Field[] }
  | { kind: 'result' }

export type Field = { name: string; label: string; placeholder: string; type?: string; required?: boolean }

export const PILLARS: Record<Pillar, { name: string; tip: string }> = {
  S: { name: 'Style', tip: 'Style: one consistent look in every post, so players recognize you at a glance.' },
  P: { name: 'Presence', tip: 'Presence: show up on more of the channels where your players already are.' },
  I: { name: 'Inventory', tip: 'Inventory: build a library of ready art for every game you promote.' },
  N: { name: 'Novelty', tip: 'Novelty: fresh art every week, so your feed never looks the same.' },
}

export const STEPS: Step[] = [
  { kind: 'intro' },
  {
    kind: 'single', id: 'profile', eyebrow: 'To start', title: 'What best describes you?',
    options: [
      { label: 'Affiliate', value: 'affiliate' },
      { label: 'Streamer / influencer', value: 'streamer' },
      { label: 'Casino operator', value: 'casino_operator' },
      { label: 'Sportsbook operator', value: 'sportsbook_operator' },
      { label: 'Agency / media buyer', value: 'agency' },
      { label: 'Telegram community admin', value: 'telegram_admin' },
      { label: 'Tipster', value: 'tipster' },
      { label: 'Something else', value: 'other' },
    ],
  },
  { kind: 'fields', id: 'name', eyebrow: 'Nice to meet you', title: 'What should we call you?', sub: 'Your first name is fine.', fields: [{ name: 'name', label: 'Your name', placeholder: 'E.g. Alex', required: true }] },
  {
    kind: 'fields', id: 'brand', eyebrow: 'Nice to meet you, {name}', title: 'Now, your brand.', sub: 'This is how players find you out there.',
    fields: [
      { name: 'brand', label: 'Brand or project name', placeholder: 'E.g. LuckyStream', required: true },
      { name: 'handle', label: 'Main social handle', placeholder: 'E.g. @luckystream' },
      { name: 'market', label: 'Main market', placeholder: 'E.g. Brazil' },
    ],
  },
  {
    kind: 'single', id: 'time', eyebrow: 'Getting to know you', title: 'How long has {brand} been live?',
    options: [
      { label: 'Less than 1 year', value: '<1y' },
      { label: '1 to 3 years', value: '1-3y' },
      { label: '3 to 5 years', value: '3-5y' },
      { label: 'More than 5 years', value: '5y+' },
    ],
  },
  {
    kind: 'single', id: 'style', pillar: 'S', title: 'Do your creatives have a consistent look?', sub: 'Logo, colors and type working together in every post.',
    options: [
      { label: "I don't have a logo yet", value: 'no_logo', score: 15 },
      { label: 'I have a logo, but every post looks different', value: 'logo_only', score: 45 },
      { label: 'Logo and colors, but no brand guide', value: 'no_guide', score: 70 },
      { label: 'Full brand kit with guidelines', value: 'brand_kit', score: 95 },
    ],
  },
  {
    kind: 'multi', id: 'presence', pillar: 'P', title: 'Where do players see you?', sub: 'Select every channel where you post today.',
    options: [
      { label: 'Instagram', value: 'instagram' },
      { label: 'TikTok', value: 'tiktok' },
      { label: 'Telegram', value: 'telegram' },
      { label: 'Kick, Twitch or YouTube', value: 'streaming' },
      { label: 'X (Twitter)', value: 'x' },
    ],
  },
  {
    kind: 'single', id: 'inventory', pillar: 'I', title: 'How many ready-to-post creatives do you have?', sub: 'Covers, banners, characters and scenes all count.',
    options: [
      { label: 'Almost none, I make them as I go', value: 'none', score: 15 },
      { label: 'A few, reused over and over', value: 'few', score: 40 },
      { label: 'A folder for each game I promote', value: 'folders', score: 70 },
      { label: 'An organized library by game and format', value: 'library', score: 95 },
    ],
  },
  {
    kind: 'single', id: 'novelty', pillar: 'N', title: 'How often do you refresh your creatives?',
    options: [
      { label: 'Same art for months', value: 'months', score: 15 },
      { label: 'Only when results drop', value: 'when_drop', score: 40 },
      { label: 'About once a month', value: 'monthly', score: 70 },
      { label: 'New drops every week', value: 'weekly', score: 95 },
    ],
  },
  {
    kind: 'single', id: 'games', title: 'Which games do you promote the most?', sub: 'Pick the one that brings you the most players.',
    options: [
      { label: 'Slots', value: 'slots' },
      { label: 'Crash games', value: 'crash' },
      { label: 'Live casino', value: 'live' },
      { label: 'A bit of everything', value: 'mix' },
    ],
  },
  {
    kind: 'single', id: 'budget', eyebrow: 'Almost there, {name}', title: 'How much do you spend on creatives per month?', sub: "Helps us point you to the right option. It won't show in your result.",
    options: [
      { label: 'Under US$100', value: '<100' },
      { label: 'US$100 to 500', value: '100-500' },
      { label: 'US$500 to 2,000', value: '500-2000' },
      { label: 'Over US$2,000', value: '2000+' },
      { label: "I'd rather not say", value: 'na' },
    ],
  },
  {
    kind: 'single', id: 'priority', eyebrow: 'Last question about your business', title: 'If we fixed one thing in the next 30 days, what would it be?',
    options: [
      { label: 'Never run out of art', hint: 'Post every day without repeating creatives', value: 'never_run_out' },
      { label: 'Look more premium', hint: 'Stand out from other affiliates in the feed', value: 'premium' },
      { label: 'Get more clicks', hint: 'Creatives that make players stop and tap', value: 'clicks' },
      { label: 'Own characters', hint: 'Visuals only my brand uses', value: 'own_characters' },
    ],
  },
  {
    kind: 'fields', id: 'contact', eyebrow: 'Your check is ready', title: 'Where should we send your result, {name}?', sub: 'Your result shows on the next screen. Spinly sends your next step on WhatsApp or Telegram.',
    fields: [
      { name: 'phone', label: 'WhatsApp or Telegram', placeholder: '+1 555 123 4567', type: 'tel', required: true },
      { name: 'email', label: 'Email (optional)', placeholder: 'you@brand.com', type: 'email' },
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
  if (score >= 65) return { label: 'Hot', tone: 'good' }
  if (score >= 40) return { label: 'Warming up', tone: 'mid' }
  return { label: 'Cold', tone: 'low' }
}

// Who gets pointed to Custom first: operators, agencies, big budgets, or people asking for own characters
export function wantsCustom(a: Answers) {
  return (
    a.priority === 'own_characters' ||
    a.budget === '2000+' ||
    ['casino_operator', 'sportsbook_operator', 'agency'].includes(String(a.profile))
  )
}
