# Spinly — site + SPIN Creative Check

Landing page (`/`) and the SPIN Creative Check quiz (`/check`), built from the Figma files "Spinly.co" and the "Spinly — Creative Check" flow.
Stack: Vite + React + TypeScript. No backend needed.

## Rodar no VS Code

```bash
npm install
cp .env.example .env   # preencha os valores
npm run dev            # abre em http://localhost:5173
```

## Imagens (exportar do Figma "pack")

Coloque os arquivos em `public/images/` com estes nomes. Enquanto faltarem, o espaço some sem quebrar o layout.

| Arquivo | O que exportar | Formato |
|---|---|---|
| `hero-dragon.png` | Dragão de óculos (recorte, fundo transparente) | PNG 2x |
| `hero-zeus.png` | Zeus chibi (recorte) | PNG 2x |
| `hero-bull-plane.png` | Touro no avião (recorte, Crash) | PNG 2x |
| `module-slots.jpg` | Uma cena de slots (ex.: dragão no sofá) | JPG, 1600px de largura |
| `module-crash.jpg` | Uma cena de avião (Crash) | JPG, 1600px |
| `module-live.jpg` | Croupier (Live Casino) | JPG, 1600px |
| `gallery-1.jpg` … `gallery-8.jpg` | 8 cenas variadas, sem logo de cliente | JPG quadrado, 800px |

Evite imagens com logo de cliente (REALS) ou a marca "PG" no boné.

## Variáveis (.env)

- `VITE_CHECKOUT_URL` — link do checkout do Creative Pack. Todos os botões "Get the pack" usam esse link.
- `VITE_WHATSAPP` / `VITE_CONTACT_EMAIL` — destino do "Book a call" e do resultado para Custom.
- `VITE_LEAD_ENDPOINT` — opcional. Recebe as respostas do Check em JSON (webhook do Make/Zapier, Formspree ou Google Apps Script para planilha).
- `VITE_CLARITY_ID` — Microsoft Clarity: mapa de calor e gravação de sessões.
- `VITE_GA_ID` — Google Analytics 4.

## Eventos de clique enviados (GA4 + Clarity)

`checkout_click` (where: nav, hero, pricing, footer_cta, result, result_secondary) · `custom_click` · `check_start_click` · `check_step` (step id) · `check_complete` (total, profile) · `faq_toggle`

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
