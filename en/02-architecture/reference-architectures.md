[Azərbaycanca](../../az/02-architecture/reference-architectures.md) · **English** · [Русский](../../ru/02-architecture/reference-architectures.md)

# Reference architectures

> A ready start for five typical products: diagram, services, cost and main risks.

![The path of a request](../../assets/request-journey.en.svg)

Costs are estimates from prices on 23 December 2026. [Recalculate](capacity-planning.md) with your own numbers.

## 1. Marketplace or classifieds

```mermaid
flowchart LR
  U[Buyer and seller] --> CDN[Cloudflare CDN]
  CDN --> W[Next.js]
  W --> DB[(Postgres + RLS)]
  U -->|signed link| R2[R2: images]
  W --> Q[Queue]
  Q --> M[Image moderation]
  Q --> N[Email, SMS]
```

| | |
| --- | --- |
| **Stack** | Next.js, Supabase, Cloudflare R2, Resend, 1sms.az, Sightengine, Sentry |
| **Cost** | 0–100 users: $0. 10,000 monthly users: about $60–110 |
| **Biggest risk** | Fake listings and scraping. Limits, moderation and a report button from day one. |
| **When it grows** | First indexes and cache, then a read replica, and a separate search engine last |

Lessons: [indexing](../01-system-design/05-databases-and-data/database-indexing.md) · [CDN](../01-system-design/01-traffic-and-scalability/cdn.md) · [rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md)

## 2. AI SaaS: chat with documents

```mermaid
flowchart LR
  U[User] --> W[Next.js]
  W -->|file| R2[R2]
  R2 --> J[Job: read, split, embed]
  J --> V[(Postgres + pgvector)]
  W -->|question| V
  V -->|5–8 parts| L[LLM]
  L -->|streamed answer + sources| U
  L --> T[Langfuse]
```

| | |
| --- | --- |
| **Stack** | Next.js, Supabase (Postgres + pgvector), R2, Inngest, Claude, Gemini Embedding, Langfuse |
| **Cost** | 10,000 questions a month: infrastructure $25–50, model $5–220 |
| **Biggest risk** | One company seeing another's document. The `tenant_id` filter must be inside the search. |
| **When it grows** | Prompt caching, a small model for easy questions, a limit per user |

Lessons: [RAG](../03-ai-systems/rag.md) · [multi-tenancy](multi-tenancy.md) · [evals](../03-ai-systems/evals.md)

## 3. Booking (salon, clinic, restaurant)

```mermaid
sequenceDiagram
  participant A as Client A
  participant B as Client B
  participant D as Postgres
  A->>D: Friday 18:00
  B->>D: Friday 18:00
  D-->>A: confirmed
  D-->>B: taken, choose another time
```

```sql
-- the database itself makes a double booking impossible
create extension if not exists btree_gist;
alter table bookings add constraint no_overlap
  exclude using gist (staff_id with =, tstzrange(starts_at, ends_at) with &&) where (status <> 'cancelled');
```

| | |
| --- | --- |
| **Stack** | Next.js, Supabase, 1sms.az or WhatsApp, Epoint, Google Calendar API |
| **Cost** | 1,000 reminder SMS a month ≈ 50–99 AZN, hosting $0–25 |
| **Biggest risk** | Double booking and time zones. Store UTC, show `Asia/Baku`. |
| **When it grows** | Deposits against no-shows, a waiting list, branches |

Lessons: [race conditions](../01-system-design/04-concurrency-and-memory/race-conditions.md) · [idempotency](../01-system-design/02-reliability-and-resilience/idempotency.md)

## 4. Chat and video calls

```mermaid
flowchart TB
  A[User A] & B[User B] <-->|WebSocket: messages| RT[Supabase Realtime]
  RT --> DB[(Postgres)]
  A & B <-->|WebRTC: audio, video| SFU[LiveKit SFU]
  API[Your server] -->|short-lived token| A
  SFU --> REC[Recording → R2]
```

| | |
| --- | --- |
| **Stack** | Supabase Realtime, LiveKit or Daily, R2, FCM (push) |
| **Cost** | 60,000 participant minutes: ≈ $200/mo on Daily |
| **Biggest risk** | Sending a message only over WebSocket without saving it: it is lost when the connection drops. |
| **When it grows** | Your own LiveKit server, regions, an archive for old messages |

Lessons: [WebSocket](../01-system-design/03-messaging-and-async/websockets.md) · [video services](../04-services/video-calls-and-streaming.md)

## 5. AI content factory

```mermaid
flowchart LR
  T[Topic sheet] --> N[n8n]
  N --> S[Script: LLM]
  S --> V[Voice: ElevenLabs]
  S --> F[Video: rendered from HTML]
  V --> F
  F --> H{ Human approval }
  H -->|yes| P[Postiz → Instagram, TikTok, YouTube]
  H -->|no| S
```

| | |
| --- | --- |
| **Stack** | n8n, Claude, ElevenLabs, HyperFrames or RAEA or Remotion, Postiz |
| **Cost** | 30 short videos a month: server ~€6, voice $6–22, model $1–10 |
| **Biggest risk** | Publishing an unchecked fact. Do not remove the approval step. |
| **When it grows** | A template library, versions per language, a loop that measures results |

More: [Marketing and media](../10-marketing-media/README.md) · [Automation](../09-automation/README.md)

## Design your own with AI

```text
Act as a software architect. Product: [one sentence]. Users: [number, peak time]. Budget: [per month].
Must never happen: [double booking, leaked data, ...]. I already know: [languages, services].

1. Ask me up to 5 questions whose answers would change the design. Wait for my answers.
2. Give the simplest design that works: a Mermaid diagram, each service with its free limit and its monthly cost at my numbers.
3. Name the first thing that will break at 10x and what to do then. Do not build it now.
4. List three ways this design could lose data or money and how the design prevents each.
Check prices and limits on official pages and give the links. Reply in English.
```

---

[← Section](README.md) · [Home](../../README.en.md)
