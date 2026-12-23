[Azərbaycanca](../../az/09-automation/n8n.md) · [English](../../en/09-automation/n8n.md) · **Русский**

# n8n: установка и 7 рецептов

> Визуальная автоматизация с ИИ, бесплатно на своём сервере.

**Лицензия.** Код n8n доступен по «Sustainable Use License»: для своего бизнеса бесплатно, продавать как услугу нельзя.

## Попробуйте на компьютере

```powershell
npx n8n
```

Откройте `http://localhost:5678`. Внешние сервисы не могут слать webhook на ваш компьютер: для этого нужен сервер.

## Установка на сервере

Хватит маленького VPS (около €6) и домена (`n8n.example.az` → IP сервера).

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

- [ ] Сильный пароль и двухшаговый вход владельца.
- [ ] Ежедневный бэкап тома `n8n`.
- [ ] Раз в месяц обновление: `docker compose pull`, затем `docker compose up -d`.

## Первый поток: 10 минут

1. **Schedule Trigger** → каждый день в 09:00.
2. **HTTP Request** → `GET https://api.open-meteo.com/v1/forecast?latitude=40.4&longitude=49.9&daily=temperature_2m_max&timezone=Asia/Baku&forecast_days=1`
3. **Telegram → Send Message** → `{{$json.daily.temperature_2m_max[0]}}°C`. (Ключ бота выдаёт @BotFather.)
4. **Execute workflow** → проверьте → включите **Active**.

Запись `{{$json.name}}` берёт поле из предыдущего шага. Это главная идея n8n.

## Рецепты

### 1. Сортировка заявок с ИИ

```mermaid
flowchart LR
  W[Webhook: форма] --> L[ИИ: категория, срочность]
  L --> S[Google Sheets]
  L --> I{ срочно? }
  I -->|да| T[Telegram]
```

| Шаг | Настройка |
| --- | --- |
| Webhook | `POST`, Header Auth, вызывает форма сайта |
| Basic LLM Chain + Structured Output Parser | Промпт: «Определи тип: продажа, поддержка, спам. Срочность 1–3. Текст:» `{{$json.body.message}}` |
| Google Sheets → Append row | имя, телефон, категория, срочность, время |
| IF | срочность = 3 |
| Telegram | сообщение в группу продаж |

**Польза:** ответ за минуты, а не часы. **Осторожно:** текст формы недоверенный, не давайте ИИ никаких прав.

### 2. Следить за ценой конкурента

Schedule (ежедневно) → Google Sheets (ссылки) → Loop → HTTP Request (Firecrawl `scrape`) → AI (цена, валюта) → IF (отличается от вчера) → Telegram.
Сообщайте только **об изменении**, иначе через неделю перестанете читать.

### 3. Черновики ответов поддержки

Gmail Trigger → AI (ответ только по документу FAQ) → **Gmail → Create Draft**.
Не отправляет, а создаёт черновик: человек читает и нажимает кнопку. «Нет в документе» получает свою метку.

### 4. Напоминание о записи

Schedule (каждые 15 минут) → Supabase / Postgres → HTTP Request (SMS или WhatsApp) → Postgres (`reminded_at = now()`).

```sql
-- take the rows and mark them in one step, so nobody gets two messages
update bookings set reminded_at = now()
where reminded_at is null and status = 'confirmed'
  and starts_at between now() + interval '23 hours' and now() + interval '24 hours'
returning id, phone, starts_at;
```

### 5. Контент-завод

Google Sheets (тема, статус = «готово») → AI (сценарий) → ElevenLabs (голос) → рендер видео → **Wait** (кнопка одобрения в Telegram) → Postiz (публикация). Подробнее: [Пример кампании](../10-marketing-media/campaign-walkthrough.md)

### 6. Отчёт в понедельник

Schedule (Пн 08:30) → PostHog + база оплат → Code (разница с прошлой неделей) → AI (объяснить в 3 предложениях) → Почта.
Пусть считает **код**, а ИИ только объясняет: модель ошибается в суммах и процентах.

### 7. Сторож ошибок

Новый поток: **Error Trigger** → Telegram: `{{$json.workflow.name}}: {{$json.execution.error.message}}`.
Затем выберите его в **Settings → Error workflow** остальных потоков. Этот поток соберите первым.

## Частые проблемы

| Проблема | Причина и решение |
| --- | --- |
| Webhook работает только в тесте | Адреса Test и Production разные. Включите поток и возьмите Production. |
| Появляется `undefined` | Неверное имя поля. Посмотрите результат прошлого шага. |
| Обрабатывается 1 из 100 строк | Шаг в режиме «Execute once». |
| Сервис отвечает 429 | Добавьте Loop + Wait. → [Rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md) |

Официально: [docs.n8n.io](https://docs.n8n.io) · [шаблоны](https://n8n.io/workflows/)

- ▶ [ПОЛНЫЙ ГАЙД на n8n. ИИ агенты и автоматизации (5+ часовой курс) (Без кода)](https://www.youtube.com/watch?v=tUufFo-JTZQ) — Владимир Карпухин, 5:21:33 (RU)
- ▶ [n8n Tutorial – Zero to Hero Course](https://www.youtube.com/watch?v=UIf-SlmMays) — freeCodeCamp.org, 3:35:08 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
