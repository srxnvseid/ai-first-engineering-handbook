**Azərbaycanca** · [English](../../en/09-automation/n8n.md) · [Русский](../../ru/09-automation/n8n.md)

# n8n: qurulum və 7 resept

> Öz serverinizdə pulsuz işləyən, AI dəstəkli vizual avtomatlaşdırma.

**Lisenziya.** n8n açıq mənbəli kodla gəlir, amma "Sustainable Use License" altındadır: öz biznesiniz üçün istifadə pulsuzdur, onu xidmət kimi başqasına satmaq olmaz.

## Kompüterdə sınayın

```powershell
npx n8n
```

Brauzerdə `http://localhost:5678` açın. Kənar xidmətlər yerli kompüterə webhook göndərə bilmir: bunun üçün server lazımdır.

## Serverdə qurun

Kiçik VPS (€6 civarı) və domen (`n8n.example.az` → serverin IP-si) kifayətdir.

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

- [ ] Sahib hesabı üçün güclü parol və iki addımlı giriş.
- [ ] `n8n` həcminin gündəlik ehtiyat nüsxəsi.
- [ ] Ayda bir yeniləmə: `docker compose pull`, sonra `docker compose up -d`.

## İlk axın: 10 dəqiqə

1. **Schedule Trigger** → hər gün 09:00.
2. **HTTP Request** → `GET https://api.open-meteo.com/v1/forecast?latitude=40.4&longitude=49.9&daily=temperature_2m_max&timezone=Asia/Baku&forecast_days=1`
3. **Telegram → Send Message** → `{{$json.daily.temperature_2m_max[0]}}°C`. (Bot açarını @BotFather verir.)
4. **Execute workflow** → sınayın → **Active** edin.

`{{$json.ad}}` yazılışı əvvəlki addımın nəticəsindən sahə götürür. n8n-in əsas fikri budur.

## Reseptlər

### 1. Yeni müraciəti AI ilə çeşidlə

```mermaid
flowchart LR
  W[Webhook: forma] --> L[AI: kateqoriya, təcililik]
  L --> S[Google Sheets]
  L --> I{ təcili? }
  I -->|hə| T[Telegram]
```

| Addım | Ayar |
| --- | --- |
| Webhook | `POST`, Header Auth, saytınızın formasından çağırılır |
| Basic LLM Chain + Structured Output Parser | Prompt: "Müraciəti təsnif et: satış, dəstək, spam. Təcililik 1–3. Mətn:" `{{$json.body.message}}` |
| Google Sheets → Append row | ad, telefon, kateqoriya, təcililik, vaxt |
| IF | təcililik = 3 |
| Telegram | satış qrupuna mesaj |

**Qazanc:** müraciətə cavab saatlardan dəqiqələrə enir. **Diqqət:** formadakı mətn etibarsızdır, AI-a heç bir icazə verməyin.

### 2. Rəqib qiymətini izlə

Schedule (hər gün) → Google Sheets (linklər) → Loop → HTTP Request (Firecrawl `scrape`) → AI (qiymət, valyuta) → IF (dünənkindən fərqlidir) → Telegram.
Yalnız **dəyişəndə** mesaj göndərin, yoxsa bir həftəyə oxumağı dayandırarsınız.

### 3. Dəstək məktubuna qaralama cavab

Gmail Trigger → AI (cavab yalnız "Tez-tez verilən suallar" sənədindən) → **Gmail → Create Draft**.
Göndərmir, qaralama yaradır: insan oxuyub bir düyməyə basır. "Sənəddə yoxdur" cavabı ayrıca etiket alır.

### 4. Görüş xatırlatması

Schedule (hər 15 dəqiqə) → Supabase / Postgres → HTTP Request (SMS və ya WhatsApp) → Postgres (`reminded_at = now()`).

```sql
-- take the rows and mark them in one step, so nobody gets two messages
update bookings set reminded_at = now()
where reminded_at is null and status = 'confirmed'
  and starts_at between now() + interval '23 hours' and now() + interval '24 hours'
returning id, phone, starts_at;
```

### 5. Kontent zavodu

Google Sheets (mövzu, status = "hazır") → AI (ssenari) → ElevenLabs (səs) → video render → **Wait** (Telegram-da təsdiq düyməsi) → Postiz (yayım). Ətraflı: [Kampaniya nümunəsi](../10-marketing-media/campaign-walkthrough.md)

### 6. Bazar ertəsi hesabatı

Schedule (B.e. 08:30) → PostHog + ödəniş bazası → Code (keçən həftə ilə fərq) → AI (3 cümləlik izah) → E-poçt.
Rəqəmləri **kod** hesablasın, AI yalnız izah etsin: model toplama və faizdə səhv edə bilər.

### 7. Xəta gözətçisi

Yeni axın: **Error Trigger** → Telegram: `{{$json.workflow.name}}: {{$json.execution.error.message}}`.
Sonra digər axınların **Settings → Error workflow** bölməsində onu seçin. İlk qurmalı olduğunuz axın budur.

## Tez-tez olan problemlər

| Problem | Səbəb və həll |
| --- | --- |
| Webhook test edəndə işləyir, sonra yox | Test və Production ünvanları fərqlidir. Axını aktiv edib Production ünvanını götürün. |
| `undefined` çıxır | Sahənin adı səhvdir. Əvvəlki addımın nəticəsinə baxın. |
| 100 sətirdən yalnız 1-i işlənir | Addım "Execute once" rejimindədir. |
| Xidmət 429 qaytarır | Loop + Wait əlavə edin. → [Rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md) |

Rəsmi: [docs.n8n.io](https://docs.n8n.io) · [hazır şablonlar](https://n8n.io/workflows/)

- ▶ [n8n Tutorial – Zero to Hero Course](https://www.youtube.com/watch?v=UIf-SlmMays) — freeCodeCamp.org, 3:35:08 (EN)
- ▶ [ПОЛНЫЙ ГАЙД на n8n. ИИ агенты и автоматизации (5+ часовой курс) (Без кода)](https://www.youtube.com/watch?v=tUufFo-JTZQ) — Владимир Карпухин, 5:21:33 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
