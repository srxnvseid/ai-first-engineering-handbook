[Azərbaycanca](../../az/04-services/README.md) · **English** · [Русский](../../ru/04-services/README.md)

# Services and prices

> Which service to use for what, how much is free, and what it costs per month and per year.

**Prices checked on official pages: 23 December 2026.** Prices change fast. Open the link and check again before you pay.

![Stack by budget](../../assets/stack-by-budget.en.svg)

## Choose by need

| I need | Start with | Page |
| --- | --- | --- |
| To host a site | Cloudflare Pages / Workers | [Hosting](hosting.md) |
| A free address (domain) | `pages.dev`, `is-a.dev` | [Free domains](free-domains.md) |
| Database, login, files | Supabase | [Databases and files](databases-and-storage.md) |
| Email, SMS, WhatsApp | Resend, 1sms.az | [Messaging](email-sms-whatsapp.md) |
| Sign-in and payments | Supabase Auth, Epoint | [Auth and payments](auth-and-payments.md) |
| Errors and analytics | Sentry, PostHog | [Monitoring](monitoring-and-analytics.md) |
| An AI model | Claude, Gemini, OpenRouter | [AI platforms](ai-platforms.md) |
| Web data, a browser | Firecrawl, Browserbase | [Web data](web-data-and-browsers.md) |
| Video calls, streaming, chat | LiveKit, Stream | [Video and chat](video-calls-and-streaming.md) |

## Step-by-step guides

1. [Deploy a site on Cloudflare and connect a domain](deploy-cloudflare.md)
2. [Connect a domain to Vercel, Netlify, GitHub Pages](connect-domain.md)
3. [Store files in Cloudflare R2](cloudflare-r2.md)
4. [Publish a demo on Hugging Face](huggingface-space.md)
5. [Start with OpenRouter](openrouter.md)

## Everything in one table

Last update = date of the latest release of the official JavaScript package (SDK or CLI). Where there is no special yearly price, the year column is 12 months added up.

| Service | For | Free | Month | Year | Last update |
| --- | --- | --- | --- | --- | --- |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/) | hosting, API | 100,000 requests/day | $5 | $60 | 2026-12-22 |
| [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) | files | 10 GB, free egress | $0.015/GB ¹ | – | 2026-12-22 |
| [Vercel](https://vercel.com/pricing) | hosting | Hobby, personal use | $20 | $240 | 2026-12-22 |
| [Netlify](https://www.netlify.com/pricing/) | hosting | 300 credits | $9 / $20 | $108 / $240 | 2026-12-21 |
| [Railway](https://railway.com/pricing) | servers, databases | $5 credit for 30 days | $5 / $20 | $60 / $240 | 2026-12-19 |
| [Render](https://render.com/pricing) | servers, databases | 512 MB server (sleeps) | $7+ | $84+ | – |
| [Supabase](https://supabase.com/pricing) | database, login, files | 500 MB database, 50,000 users | $25 | $300 | 2026-12-21 |
| [Neon](https://neon.com/pricing) | Postgres | 100 projects, 1 GB | by usage | – | 2026-11-27 |
| [Firebase](https://firebase.google.com/pricing) | database, push | 50,000 reads/day | by usage | – | 2026-12-14 |
| [Convex](https://www.convex.dev/pricing) | live database | 1M calls, 0.5 GB | $25/person | $300 | 2026-12-17 |
| [InsForge](https://insforge.dev) ² | backend | closing | – | – | 2026-07-31 |
| [Upstash Redis](https://upstash.com/pricing/redis) | cache, limits | 500,000 commands/mo | $0.20/100K | – | 2026-11-24 |
| [Resend](https://resend.com/pricing) | email | 3,000/mo, 100/day | $20 (50K) | $240 | 2026-12-23 |
| [Brevo](https://www.brevo.com/pricing/) | email marketing | 300/day | $9 | $97 | 2026-12-21 |
| [Postmark](https://postmarkapp.com/pricing) | email | 100/mo | $15 (10K) | $180 | 2026-11-10 |
| [Amazon SES](https://aws.amazon.com/ses/pricing/) | bulk email | – | $0.10–0.16/1K | – | 2026-12-22 |
| [1sms.az](https://1sms.az) | SMS in Azerbaijan | – | 100 SMS 9.90 AZN | – | – |
| [Twilio](https://www.twilio.com/en-us/sms/pricing/az) | global SMS | trial | $0.411/SMS to Azerbaijan | – | 2026-12-16 |
| [WhatsApp API](https://developers.facebook.com/docs/whatsapp/pricing) | business messages | 1,000 service messages/mo | per message | – | – |
| [Sentry](https://sentry.io/pricing/) | errors | 5,000 errors/mo | $29 | $348 | 2026-12-21 |
| [PostHog](https://posthog.com/pricing) | analytics | 1M events, 5,000 recordings | by usage | – | 2026-12-23 |
| [Axiom](https://axiom.co/pricing) | logs | 500 GB/mo | $25 | $300 | 2026-08-04 |
| [Langfuse](https://langfuse.com/pricing) | AI tracing | 50,000 units/mo | $29 | $348 | 2026-09-15 |
| [Sightengine](https://sightengine.com/pricing) | image moderation | 2,000/mo | $29 (10K) | $348 | 2018-05-28 ³ |
| [Browserbase](https://www.browserbase.com/pricing) | cloud browser | 3 sessions at once | $20 / $99 | $240 / $1,188 | 2026-12-11 |
| [Firecrawl](https://www.firecrawl.dev/pricing) | site → Markdown | 1,000 credits/mo | $16 ⁴ | $190 | 2026-12-17 |
| [Maxun](https://www.maxun.dev) | no-code robots | on your server | $19 | $228 | 2026-12-13 |
| [Apify](https://apify.com/pricing) | ready scrapers | $5/mo | $19 | $228 | 2026-12-03 |
| [Stream Chat](https://getstream.io/chat/pricing/) | chat | 1,000 MAU | $499 | $4,788 | 2026-12-22 |
| [Stream Video](https://getstream.io/video/pricing/) | video calls | $100 credit a month | by usage | – | 2026-12-18 |
| [LiveKit](https://livekit.com/pricing) | video, voice agents | Build plan | $50 / $500 | $600 / $6,000 | 2026-12-08 |
| [Daily](https://www.daily.co/pricing/) | video calls | 10,000 minutes | $0.004/min | – | 2026-12-16 |
| [Agora](https://www.agora.io/en/pricing/) | calls, live | 10,000 minutes | from $0.59/1,000 min | – | 2026-11-16 |
| [Mux](https://www.mux.com/pricing) | video hosting | 100,000 minutes watched | $20 | $240 | 2026-12-07 |
| [Clerk](https://clerk.com/pricing) | login | 50,000 users | $25 | $240 | 2026-12-18 |
| [Stripe](https://stripe.com/pricing) ⁵ | payments | – | 2.9% + 30¢ | – | 2026-12-17 |
| [Polar](https://polar.sh) | selling software | – | 5% + 50¢ | – | 2026-12-18 |
| [Paddle](https://www.paddle.com/pricing) | selling software | – | 5% + 50¢ | – | 2026-12-01 |
| [Inngest](https://www.inngest.com/pricing) | background jobs | 50,000 runs | $99 | $1,188 | 2026-12-18 |
| [Trigger.dev](https://trigger.dev/pricing) | background jobs | $5/mo | $10 / $50 | $120 / $600 | 2026-12-18 |
| [Pinecone](https://www.pinecone.io/pricing/) | vector database | Starter | $20 / $50+ | $240 / $600+ | 2026-12-18 |
| [Qdrant](https://qdrant.tech/pricing/) | vector database | 1 GB RAM | by size | – | 2026-12-21 |
| [n8n](https://n8n.io/pricing/) | automation | on your server | €20 ⁴ | €240 | 2026-12-23 |
| [Zapier](https://zapier.com/pricing) | automation | 100 tasks/mo | $19.99 ⁴ | $240 | 2026-12-10 |
| [ElevenLabs](https://elevenlabs.io/pricing) | voice | 10,000 credits/mo | $6 / $22 | $72 / $264 | 2026-12-22 |

**Notes.** ¹ R2 storage becomes $0.0185/GB on 1 January 2027 for new customers and 15 March 2027 for existing ones. ² InsForge's hosted service **closes on 31 March 2027**; you can keep running the open source code yourself. Do not choose it for a new project. ³ Sightengine's JavaScript package has not been updated since 2018; call the REST API directly. ⁴ This is the monthly price with yearly billing; monthly billing costs more. ⁵ Stripe is not open to companies registered in Azerbaijan; see [local options](auth-and-payments.md).

## Ready stacks by budget

| Stage | Stack | Month | Year |
| --- | --- | --- | --- |
| Idea, first 100 users | Cloudflare Pages + Supabase Free + Resend Free + Sentry Free + PostHog Free | $0 | $0 + domain |
| First customers | + Cloudflare Workers $5 + Supabase Pro $25 | $30 | $360 |
| Growing product | + Vercel Pro $20 + Resend $20 + Sentry $29 | $99 | $1,188 |
| With an AI feature | + model cost: 10,000 questions a month ≈ $5–220 + Langfuse Free | $105–320 | $1,260–3,840 |

The AI row depends on the model: with 3,000 input and 500 output tokens per question a small model costs about $5, a middle one $110 and a strong one $220. The method is in the [Capacity planning](../02-architecture/capacity-planning.md) lesson.

## 5 rules to avoid losing money

1. Set a spending limit and an alert as soon as you open an account.
2. Add a card only when you need to.
3. Free plans can stop: a Supabase Free project is paused after 1 week without use.
4. Check in advance that you can export your data.
5. Read the invoice once a month and switch off what you do not use.

---

[Home](../../README.en.md)
