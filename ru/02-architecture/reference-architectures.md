[Azərbaycanca](../../az/02-architecture/reference-architectures.md) · [English](../../en/02-architecture/reference-architectures.md) · **Русский**

# Эталонные архитектуры

> Готовая основа для пяти типичных продуктов: схема, сервисы, цена и главные риски.

![Путь запроса](../../assets/request-journey.ru.svg)

Цены — оценка по тарифам на 23 декабря 2026. [Пересчитайте](capacity-planning.md) со своими цифрами.

## 1. Маркетплейс или доска объявлений

```mermaid
flowchart LR
  U[Покупатель и продавец] --> CDN[Cloudflare CDN]
  CDN --> W[Next.js]
  W --> DB[(Postgres + RLS)]
  U -->|подписанная ссылка| R2[R2: картинки]
  W --> Q[Очередь]
  Q --> M[Проверка картинок]
  Q --> N[Почта, SMS]
```

| | |
| --- | --- |
| **Набор** | Next.js, Supabase, Cloudflare R2, Resend, 1sms.az, Sightengine, Sentry |
| **Цена** | 0–100 человек: $0. 10 000 в месяц: около $60–110 |
| **Главный риск** | Фальшивые объявления и скрапинг. Лимиты, модерация и кнопка жалобы с первого дня. |
| **При росте** | Сначала индексы и кэш, потом реплика для чтения и лишь затем отдельный поиск |

Уроки: [индексы](../01-system-design/05-databases-and-data/database-indexing.md) · [CDN](../01-system-design/01-traffic-and-scalability/cdn.md) · [rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md)

## 2. ИИ-SaaS: чат с документами

```mermaid
flowchart LR
  U[Пользователь] --> W[Next.js]
  W -->|файл| R2[R2]
  R2 --> J[Фон: прочитать, разбить, эмбеддинг]
  J --> V[(Postgres + pgvector)]
  W -->|вопрос| V
  V -->|5–8 частей| L[LLM]
  L -->|поток + источники| U
  L --> T[Langfuse]
```

| | |
| --- | --- |
| **Набор** | Next.js, Supabase (Postgres + pgvector), R2, Inngest, Claude, Gemini Embedding, Langfuse |
| **Цена** | 10 000 вопросов в месяц: инфраструктура $25–50, модель $5–220 |
| **Главный риск** | Одна компания видит документ другой. Фильтр `tenant_id` должен быть внутри поиска. |
| **При росте** | Кэш промпта, маленькая модель для простых вопросов, лимит на человека |

Уроки: [RAG](../03-ai-systems/rag.md) · [multi-tenancy](multi-tenancy.md) · [evals](../03-ai-systems/evals.md)

## 3. Запись (салон, клиника, ресторан)

```mermaid
sequenceDiagram
  participant A as Клиент А
  participant B as Клиент Б
  participant D as Postgres
  A->>D: Пятница 18:00
  B->>D: Пятница 18:00
  D-->>A: подтверждено
  D-->>B: занято, выберите другое время
```

```sql
-- the database itself makes a double booking impossible
create extension if not exists btree_gist;
alter table bookings add constraint no_overlap
  exclude using gist (staff_id with =, tstzrange(starts_at, ends_at) with &&) where (status <> 'cancelled');
```

| | |
| --- | --- |
| **Набор** | Next.js, Supabase, 1sms.az или WhatsApp, Epoint, Google Calendar API |
| **Цена** | 1 000 SMS-напоминаний в месяц ≈ 50–99 AZN, хостинг $0–25 |
| **Главный риск** | Двойная запись и часовые пояса. Храните UTC, показывайте `Asia/Baku`. |
| **При росте** | Депозит от неявок, лист ожидания, филиалы |

Уроки: [race conditions](../01-system-design/04-concurrency-and-memory/race-conditions.md) · [идемпотентность](../01-system-design/02-reliability-and-resilience/idempotency.md)

## 4. Чат и видеозвонки

```mermaid
flowchart TB
  A[Пользователь А] & B[Пользователь Б] <-->|WebSocket: сообщения| RT[Supabase Realtime]
  RT --> DB[(Postgres)]
  A & B <-->|WebRTC: звук, видео| SFU[LiveKit SFU]
  API[Ваш сервер] -->|короткий токен| A
  SFU --> REC[Запись → R2]
```

| | |
| --- | --- |
| **Набор** | Supabase Realtime, LiveKit или Daily, R2, FCM (push) |
| **Цена** | 60 000 участнико-минут: ≈ $200/мес в Daily |
| **Главный риск** | Слать сообщение только через WebSocket, не записав в базу: при обрыве оно теряется. |
| **При росте** | Свой сервер LiveKit, регионы, архив старых сообщений |

Уроки: [WebSocket](../01-system-design/03-messaging-and-async/websockets.md) · [видеосервисы](../04-services/video-calls-and-streaming.md)

## 5. ИИ-контент-завод

```mermaid
flowchart LR
  T[Таблица тем] --> N[n8n]
  N --> S[Сценарий: LLM]
  S --> V[Голос: ElevenLabs]
  S --> F[Видео: рендер из HTML]
  V --> F
  F --> H{ Проверка человеком }
  H -->|да| P[Postiz → Instagram, TikTok, YouTube]
  H -->|нет| S
```

| | |
| --- | --- |
| **Набор** | n8n, Claude, ElevenLabs, HyperFrames или RAEA или Remotion, Postiz |
| **Цена** | 30 коротких видео в месяц: сервер ~€6, голос $6–22, модель $1–10 |
| **Главный риск** | Публикация непроверенного факта. Не убирайте шаг проверки. |
| **При росте** | Библиотека шаблонов, версии на языках, цикл измерения результата |

Дальше: [Маркетинг и медиа](../10-marketing-media/README.md) · [Автоматизация](../09-automation/README.md)

## Спроектируйте своё с ИИ

```text
Act as a software architect. Product: [one sentence]. Users: [number, peak time]. Budget: [per month].
Must never happen: [double booking, leaked data, ...]. I already know: [languages, services].

1. Ask me up to 5 questions whose answers would change the design. Wait for my answers.
2. Give the simplest design that works: a Mermaid diagram, each service with its free limit and its monthly cost at my numbers.
3. Name the first thing that will break at 10x and what to do then. Do not build it now.
4. List three ways this design could lose data or money and how the design prevents each.
Check prices and limits on official pages and give the links. Reply in Russian.
```

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
