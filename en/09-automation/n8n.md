[Azərbaycanca](../../az/09-automation/n8n.md) · **English** · [Русский](../../ru/09-automation/n8n.md)

# n8n: setup and 7 recipes

> Visual automation with AI that runs free on your own server.

**Licence.** n8n's code is available under the "Sustainable Use License": free for your own business, but you may not sell it to others as a service.

## Try it on your computer

```powershell
npx n8n
```

Open `http://localhost:5678`. Outside services cannot send webhooks to your computer; for that you need a server.

## Install on a server

A small VPS (about €6) and a domain (`n8n.example.az` → the server's IP) are enough.

`docker-compose.yml`

```yaml
services:
  caddy:                       # gets the HTTPS certificate by itself
    image: caddy:2
    restart: unless-stopped
    ports: ["80:80", "443:443"]
    command: caddy reverse-proxy --from n8n.example.az --to n8n:5678
    volumes: ["caddy:/data"]
  n8n:
    image: docker.n8n.io/n8nio/n8n
    restart: unless-stopped
    environment:
      N8N_HOST: n8n.example.az
      N8N_PROTOCOL: https
      WEBHOOK_URL: https://n8n.example.az/
      GENERIC_TIMEZONE: Asia/Baku
      N8N_ENCRYPTION_KEY: ${N8N_ENCRYPTION_KEY}    # keep a copy: without it saved credentials are lost
    volumes: ["n8n:/home/node/.n8n"]
volumes: { caddy: {}, n8n: {} }
```

```bash
echo "N8N_ENCRYPTION_KEY=$(openssl rand -hex 32)" > .env
docker compose up -d
```

- [ ] A strong password and two-step login for the owner.
- [ ] A daily backup of the `n8n` volume.
- [ ] Monthly update: `docker compose pull`, then `docker compose up -d`.

## First flow: 10 minutes

1. **Schedule Trigger** → every day at 09:00.
2. **HTTP Request** → `GET https://api.open-meteo.com/v1/forecast?latitude=40.4&longitude=49.9&daily=temperature_2m_max&timezone=Asia/Baku&forecast_days=1`
3. **Telegram → Send Message** → `{{$json.daily.temperature_2m_max[0]}}°C`. (@BotFather gives you the bot key.)
4. **Execute workflow** → test → switch to **Active**.

`{{$json.name}}` takes a field from the previous step. This is the main idea of n8n.

## Recipes

### 1. Sort new leads with AI

```mermaid
flowchart LR
  W[Webhook: form] --> L[AI: category, urgency]
  L --> S[Google Sheets]
  L --> I{ urgent? }
  I -->|yes| T[Telegram]
```

| Step | Setting |
| --- | --- |
| Webhook | `POST`, Header Auth, called by your site's form |
| Basic LLM Chain + Structured Output Parser | Prompt: "Classify the message: sales, support, spam. Urgency 1–3. Text:" `{{$json.body.message}}` |
| Google Sheets → Append row | name, phone, category, urgency, time |
| IF | urgency = 3 |
| Telegram | message to the sales group |

**Gain:** replies go from hours to minutes. **Careful:** form text is untrusted, give the AI no rights.

### 2. Watch a competitor's price

Schedule (daily) → Google Sheets (links) → Loop → HTTP Request (Firecrawl `scrape`) → AI (price, currency) → IF (differs from yesterday) → Telegram.
Send a message only **on change**, or you will stop reading within a week.

### 3. Draft replies to support email

Gmail Trigger → AI (answer only from the FAQ document) → **Gmail → Create Draft**.
It does not send, it creates a draft: a person reads it and presses one button. "Not in the document" gets its own label.

### 4. Appointment reminder

Schedule (every 15 minutes) → Supabase / Postgres → HTTP Request (SMS or WhatsApp) → Postgres (`reminded_at = now()`).

```sql
-- take the rows and mark them in one step, so nobody gets two messages
update bookings set reminded_at = now()
where reminded_at is null and status = 'confirmed'
  and starts_at between now() + interval '23 hours' and now() + interval '24 hours'
returning id, phone, starts_at;
```

### 5. Content factory

Google Sheets (topic, status = "ready") → AI (script) → ElevenLabs (voice) → video render → **Wait** (approval button in Telegram) → Postiz (publish). Details: [Campaign example](../10-marketing-media/campaign-walkthrough.md)

### 6. Monday report

Schedule (Mon 08:30) → PostHog + payments database → Code (difference from last week) → AI (explain in 3 sentences) → Email.
Let **code** calculate and AI only explain: a model can get sums and percentages wrong.

### 7. Error watcher

New flow: **Error Trigger** → Telegram: `{{$json.workflow.name}}: {{$json.execution.error.message}}`.
Then choose it in **Settings → Error workflow** of your other flows. Build this one first.

## Common problems

| Problem | Cause and fix |
| --- | --- |
| The webhook works in test only | Test and Production addresses differ. Activate the flow and use the Production one. |
| You see `undefined` | Wrong field name. Look at the previous step's output. |
| Only 1 of 100 rows is processed | The step is set to "Execute once". |
| The service returns 429 | Add Loop + Wait. → [Rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md) |

Official: [docs.n8n.io](https://docs.n8n.io) · [templates](https://n8n.io/workflows/)

- ▶ [n8n Tutorial – Zero to Hero Course](https://www.youtube.com/watch?v=UIf-SlmMays) — freeCodeCamp.org, 3:35:08 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
