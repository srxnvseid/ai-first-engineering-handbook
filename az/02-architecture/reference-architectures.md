**Azərbaycanca** · [English](../../en/02-architecture/reference-architectures.md) · [Русский](../../ru/02-architecture/reference-architectures.md)

# İstinad arxitekturaları

> Beş tipik məhsul üçün hazır başlanğıc: sxem, xidmətlər, xərc və əsas risklər.

![Sorğunun yolu](../../assets/request-journey.az.svg)

Xərclər 23 dekabr 2026 qiymətlərinə əsaslanan təxmini hesablamadır. Öz rəqəmlərinizlə [yenidən hesablayın](capacity-planning.md).

## 1. Marketpleys və ya elan saytı

```mermaid
flowchart LR
  U[Alıcı və satıcı] --> CDN[Cloudflare CDN]
  CDN --> W[Next.js]
  W --> DB[(Postgres + RLS)]
  U -->|imzalı link| R2[R2: şəkillər]
  W --> Q[Növbə]
  Q --> M[Şəkil yoxlaması]
  Q --> N[E-poçt, SMS]
```

| | |
| --- | --- |
| **Yığım** | Next.js, Supabase, Cloudflare R2, Resend, 1sms.az, Sightengine, Sentry |
| **Xərc** | 0–100 istifadəçi: $0. 10 000 aylıq istifadəçi: təxminən $60–110 |
| **Ən böyük risk** | Saxta elanlar və skraping. İlk gündən limit, moderasiya və şikayət düyməsi. |
| **Böyüyəndə** | Əvvəl indeks və keş, sonra oxuma replikası, ən sonda ayrıca axtarış sistemi |

Dərslər: [indeks](../01-system-design/05-databases-and-data/database-indexing.md) · [CDN](../01-system-design/01-traffic-and-scalability/cdn.md) · [rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md)

## 2. AI SaaS: sənədlərlə söhbət

```mermaid
flowchart LR
  U[İstifadəçi] --> W[Next.js]
  W -->|fayl| R2[R2]
  R2 --> J[Arxa plan işi: oxu, böl, embedding]
  J --> V[(Postgres + pgvector)]
  W -->|sual| V
  V -->|5–8 hissə| L[LLM]
  L -->|axınla cavab + mənbə| U
  L --> T[Langfuse]
```

| | |
| --- | --- |
| **Yığım** | Next.js, Supabase (Postgres + pgvector), R2, Inngest, Claude, Gemini Embedding, Langfuse |
| **Xərc** | Ayda 10 000 sual: infrastruktur $25–50, model $5–220 |
| **Ən böyük risk** | Bir şirkətin sənədinin başqasına görünməsi. `tenant_id` süzgəci axtarışın içində olmalıdır. |
| **Böyüyəndə** | Prompt keşi, sadə suallara kiçik model, istifadəçi başına limit |

Dərslər: [RAG](../03-ai-systems/rag.md) · [multi-tenancy](multi-tenancy.md) · [evals](../03-ai-systems/evals.md)

## 3. Rezervasiya sistemi (salon, klinika, restoran)

```mermaid
sequenceDiagram
  participant A as Müştəri A
  participant B as Müştəri B
  participant D as Postgres
  A->>D: Cümə 18:00
  B->>D: Cümə 18:00
  D-->>A: təsdiqləndi
  D-->>B: tutulub, başqa vaxt seçin
```

```sql
-- the database itself makes a double booking impossible
create extension if not exists btree_gist;
alter table bookings add constraint no_overlap
  exclude using gist (staff_id with =, tstzrange(starts_at, ends_at) with &&) where (status <> 'cancelled');
```

| | |
| --- | --- |
| **Yığım** | Next.js, Supabase, 1sms.az və ya WhatsApp, Epoint, Google Calendar API |
| **Xərc** | Ayda 1 000 xatırlatma SMS-i ≈ 50–99 AZN, hosting $0–25 |
| **Ən böyük risk** | İkili rezerv və saat qurşağı. Vaxtı UTC-də saxlayın, `Asia/Baku` ilə göstərin. |
| **Böyüyəndə** | Gəlməyənlər üçün depozit, gözləmə siyahısı, filiallar |

Dərslər: [race conditions](../01-system-design/04-concurrency-and-memory/race-conditions.md) · [idempotentlik](../01-system-design/02-reliability-and-resilience/idempotency.md)

## 4. Çat və video zəng

```mermaid
flowchart TB
  A[İstifadəçi A] & B[İstifadəçi B] <-->|WebSocket: mesaj| RT[Supabase Realtime]
  RT --> DB[(Postgres)]
  A & B <-->|WebRTC: səs, video| SFU[LiveKit SFU]
  API[Serveriniz] -->|qısa ömürlü token| A
  SFU --> REC[Yazı → R2]
```

| | |
| --- | --- |
| **Yığım** | Supabase Realtime, LiveKit və ya Daily, R2, FCM (bildiriş) |
| **Xərc** | 60 000 iştirakçı-dəqiqə: Daily-də ≈ $200/ay |
| **Ən böyük risk** | Mesajı yalnız WebSocket-lə göndərib bazaya yazmamaq: bağlantı kəsiləndə itir. |
| **Böyüyəndə** | Öz LiveKit serveriniz, region üzrə yerləşmə, köhnə mesajların arxivi |

Dərslər: [WebSocket](../01-system-design/03-messaging-and-async/websockets.md) · [video xidmətləri](../04-services/video-calls-and-streaming.md)

## 5. AI kontent zavodu

```mermaid
flowchart LR
  T[Mövzu cədvəli] --> N[n8n]
  N --> S[Ssenari: LLM]
  S --> V[Səs: ElevenLabs]
  S --> F[Video: HTML-dən render]
  V --> F
  F --> H{ İnsan təsdiqi }
  H -->|bəli| P[Postiz → Instagram, TikTok, YouTube]
  H -->|xeyr| S
```

| | |
| --- | --- |
| **Yığım** | n8n, Claude, ElevenLabs, HyperFrames və ya RAEA və ya Remotion, Postiz |
| **Xərc** | Ayda 30 qısa video: server ~€6, səs $6–22, model $1–10 |
| **Ən böyük risk** | Yoxlanmamış faktın yayımlanması. Təsdiq addımını silməyin. |
| **Böyüyəndə** | Şablon kitabxanası, dillər üzrə variant, nəticəni ölçən dövrə |

Davamı: [Marketinq və media](../10-marketing-media/README.md) · [Avtomatlaşdırma](../09-automation/README.md)

## Öz sxeminizi AI ilə qurun

```text
Act as a software architect. Product: [one sentence]. Users: [number, peak time]. Budget: [per month].
Must never happen: [double booking, leaked data, ...]. I already know: [languages, services].

1. Ask me up to 5 questions whose answers would change the design. Wait for my answers.
2. Give the simplest design that works: a Mermaid diagram, each service with its free limit and its monthly cost at my numbers.
3. Name the first thing that will break at 10x and what to do then. Do not build it now.
4. List three ways this design could lose data or money and how the design prevents each.
Check prices and limits on official pages and give the links. Reply in Azerbaijani.
```

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
