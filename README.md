# Spinly — site + SPIN Creative Check

Landing page (`/`) and the SPIN Creative Check quiz (`/check`), built from the Figma files "Spinly.co" and the "Spinly — Creative Check" flow.
Stack: Vite + React + TypeScript. No backend needed.

## Rodar no VS Code

```bash
npm install
cp .env.example .env   # preencha os valores
npm run dev            # abre em http://localhost:5173
```

## Home (`/`)

A home segue o frame "Spinly — Home" do Figma (arquivo Spinly.co, node 3:32). As imagens já estão em `public/images/home/` (exportadas do Figma e reduzidas para web): `dragon.png`, `tile-golden-reels.jpg`, `tile-rocket-x.jpg`, `tile-roulette-night.jpg`.

Funil: "Order custom work" (hero) e "Start a project" (faixa final) levam ao SPIN Creative Check (`/check`). "Get a pack" e "Get the pack" vão para o checkout. "Book a call" (plano Custom) também leva ao questionário.

Textos para preencher: `[DELIVERY TIME]`, `[MARKETS]`, `[PAYMENT METHODS]`, `[RESPONSE TIME]` em `src/pages/Landing.tsx`.

## Idioma (português / inglês)

Quem acessa do Brasil vê o site em português; de qualquer outro país, em inglês. O país vem da Vercel (`api/geo.ts`). Ordem de decisão: `?lang=pt` ou `?lang=en` no link > escolha feita no botão EN/PT (fica salva no navegador) > país > idioma do navegador.
Os textos ficam em `src/pages/Landing.tsx` (COPY), `src/pages/Check.tsx` (UI) e `src/quiz.ts` (perguntas).

## Variáveis (.env)

- `VITE_CHECKOUT_URL` — link do checkout do Creative Pack. Todos os botões "Get the pack" usam esse link.
- `VITE_WHATSAPP` / `VITE_CONTACT_EMAIL` — destino do "Book a call" e do resultado para Custom.
- `VITE_LEAD_ENDPOINT` — opcional. Recebe as respostas do Check. Por padrão, usa o email configurado via FormSubmit.
- `VITE_CLARITY_ID` — Microsoft Clarity: mapa de calor e gravação de sessões.
- `VITE_GA_ID` — Google Analytics 4.

## Eventos de clique enviados (GA4 + Clarity)

`checkout_click` (where: nav, pricing, result, result_secondary) · `browse_packs_click` · `custom_click` · `check_start_click` (where: hero, pricing_custom, footer_cta) · `check_step` (step id) · `check_complete` (total, profile) · `faq_toggle`

No GA4, veja em Relatórios > Engajamento > Eventos. No Clarity, filtre gravações por evento.

## Nota do Check

S, I e N: A=15, B=40/45, C=70, D=95. P: 25 pontos por canal (máx. 100). Total = média.
Hot ≥ 65, Warming up ≥ 40, Cold abaixo disso.
Vai para "Custom" primeiro quem é operador/agência, gasta mais de US$2.000/mês ou escolheu "Own characters". Os outros vão para o Creative Pack.
Tudo isso fica em `src/quiz.ts`.

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com: Add New > Project > importe o repositório (detecta Vite sozinho).
3. Em Settings > Environment Variables, adicione as mesmas chaves do `.env`.
4. Deploy. Depois, em Settings > Domains, adicione `spinly.co` e siga as instruções de DNS.

`vercel.json` já faz `/check` funcionar ao abrir direto pelo link.
