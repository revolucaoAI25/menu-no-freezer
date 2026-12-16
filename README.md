# Menu no Freezer

Quiz funnel → "plan ready" page → offer → Kiwify checkout → automatic delivery by e-mail.
Next.js 15 + Tailwind, deploys to Vercel. Brand: Nunito and the palette #1F3342 / #008A76 / #B9D9A7 / #F08A3C / #F7E8D3.

## Flow

1. **`/` home**: value, what the person builds, how it works → "Montar meu cardápio".
2. **Quiz (10 questions)**, plus 2 transition screens: the savings estimate and "we've picked N recipes for you".
   Everything is on the same address (`#tela`), with a progress bar and back button.
3. **Analysis** (~5 s) → **plan ready**: the profile, the plan's numbers, the adjustments applied, a Week 1 preview (2 days visible, the rest locked).
4. **Offer** on the same page: price, pain, the 5 deliverables, the 4 bonuses, the savings table, the method, testimonials, the guarantee, a recap, the FAQ, a sticky bar and an exit popup.

The answers stay **only in the browser** (sessionStorage). Nothing is collected or saved on the server.
The answers pick one of the **5 ready-made menus** (`src/lib/quiz.ts`):

| id | Menu |
|---|---|
| `economica` | Família Econômica |
| `corrida` | Família com Rotina Corrida |
| `pratico` | Prático para 1 ou 2 Pessoas |
| `equilibrado` | Alimentação Equilibrada |
| `caseira` | Comida Caseira Tradicional |

The rules are in `perfilDe()`. **Each profile's "Semana 1" appears in the preview: keep it the same as that profile's PDF.**

## Delivery

- The buy button sends the profile in the checkout link: `sck=mnf-<perfil>`, along with the UTMs. Kiwify returns it in the webhook.
- `POST /api/kiwify` (Kiwify webhook, event "Compra aprovada"):
  - **Main product:** sends the e-mail with **that profile's** menu and shopping list, the recipes, the guides and the 4 bonuses.
  - **Order bump:** sends a separate e-mail with the extra material and forwards the sale to Utmify through the API.
- `/acesso?t=…` is the permanent download area. If the order has no profile (e.g. a manual resend), the person confirms their profile on that page.
- `/kit-liberado-7q4x` (hard to guess on purpose, do not link it anywhere) is the page Kiwify sends the buyer to after payment. It shows the downloads straight away; set `OBRIGADO_DOWNLOADS=0` to show only the e-mail notice. It uses the profile from the quiz taken on that device.
- `/admin` (`ADMIN_PASSWORD`): checks the configuration and resends access, choosing the menu.
- **Funnel tracking** (`/admin` → "Funil"): each quiz step, the price and the checkout click are counted per visitor (`/api/eventos`, only the step name and the UTMs, never the answers). It needs `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (the secret key, `sb_secret_…` or the legacy service_role) and `supabase/schema.sql` run once in the SQL Editor. It can share the ID Pet / Casa dos Números project (tables `mnf_*`). Without these variables the site works normally and just doesn't count.

### Files (PDFs)

The PDFs go in `public/m-8f3c1a7e52d94b06/`, using the exact names in `src/config/entrega.ts`. Or host them elsewhere and set `ENTREGA_BASE_URL` (a folder with the same names) or `url` on each file.

- One menu + shopping list per profile: `Cardapio 30 Dias - <Perfil>.pdf`, `Lista de Compras - <Perfil>.pdf`.
- 150 recipes, the Guia de Preparo, the Manual do Congelamento and the 4 bonuses.
- Bumps:
  - Snacks, Sobremesas, Proteicas.
  - Calculadora: this is a link, set in `CALCULADORA_URL` (default: the Artifact at https://claude.ai/artifact/T2c4mgLTczBSHYCSMuJ8gh, built from `materiais/calculadora/calculadora.html`). In the Artifact's Share menu, turn on public access so buyers can open it.

## Kiwify setup

1. **Main product**
   - Product: "Menu no Freezer", R$ 19,90.
   - Thank-you page: `https://SEU-SITE/kit-liberado-7q4x`.
2. **The 4 order bumps** (R$ 9,90 each). Their names must contain the keys from `BUMPS` in `src/config/entrega.ts`: "Snacks e Lanches de Freezer", "Sobremesas Express", "Calculadora Inteligente de Calorias e Macros", "Refeições Proteicas Express".
3. **Webhook** (Apps → Webhooks)
   - URL: `https://SEU-SITE/api/kiwify`.
   - Events: Compra aprovada, Reembolso, Chargeback, all products.
   - Copy the token into `KIWIFY_WEBHOOK_TOKEN`.
4. **Utmify**: Kiwify → Utmify integration, plus `UTMIFY_API_TOKEN` for the bumps. The InitiateCheckout rule can be "clique em link que contém pay.kiwify.com.br" (or the button text "QUERO MEU CARDÁPIO" / "LIBERAR MEU CARDÁPIO").

## Variables

See `.env.example`.

## Editing content

- `src/config/oferta.ts`: price, deliverables, bonuses, testimonials, FAQ, reservation timer.
- `src/lib/quiz.ts`: questions, profiles, Week 1, savings calculation.

**Testimonials:**
- The current ones are examples, with the "Depoimentos ilustrativos" notice switched on.
- Prints go in `depoimentosPrints`. The "Depoimentos ilustrativos" note is off by default (`NEXT_PUBLIC_DEPOIMENTOS_AVISO=1` turns it on).
- `prova` (rating and number of customers) only shows when filled in with real numbers.

## Development

```bash
npm install
npm run dev
```
