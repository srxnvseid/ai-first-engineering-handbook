**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/server-sent-events.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/server-sent-events.md)

# Serverdən gələn hadisələr (SSE) (Server-sent events (SSE))

> Serverin bir açıq bağlantı ilə brauzerə ardıcıl məlumat göndərməsi.

## Sadə izah

Maç şərhi kimi: aparıcı danışır, siz dinləyirsiniz. Sual vermək istəsəniz, ayrıca zəng edirsiniz.

## Necə işləyir

1. Brauzer adi HTTP sorğusu açır.
2. Server `text/event-stream` tipində hissə-hissə yazır.
3. Bağlantı qırılsa, brauzerin `EventSource` obyekti özü yenidən qoşulur.
4. ChatGPT və Claude cavablarının söz-söz gəlməsi bu üsula əsaslanır.

### Kod nümunəsi

```ts
// Stream an AI answer to the browser piece by piece
export async function POST(req: Request) {
  const { question } = await req.json();
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const text of askModel(question, { signal: req.signal })) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
      }
      controller.enqueue(encoder.encode("event: done\ndata: {}\n\n"));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
  });
}
```

## Real ssenari

AI cavabı 12 saniyəyə hazır olur. İstifadəçi boş ekrana baxıb 5-ci saniyədə səhifəni bağlayır. SSE ilə ilk söz 0,6 saniyədə görünür: ümumi vaxt eynidir, amma istifadəçi oxumağa başlayıb.

## Nə vaxt lazımdır

- **Lazımdır:** AI cavabı, irəliləyiş göstəricisi, canlı qiymət
- **Hələ lazım deyil:** istifadəçi də tez-tez yazır: WebSocket.

## AI burada nəyi səhv edir

- Nginx-in cavabı yığıb bir dəfəyə göndərdiyini unudur (`X-Accel-Buffering: no` lazımdır).
- Səhifə bağlananda modeli dayandırmır və tokenlərə pul gedir.
- Axının ortasında baş verən xətanı göstərmir.

## Yoxlama siyahısı

- [ ] Ləğv olunanda model çağırışı da dayanır
- [ ] Bitmə və xəta üçün ayrıca hadisə var
- [ ] Proksi buferləməsi söndürülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Server-sent events (SSE)" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find responses that make users wait for the full result, and streams with no cancel, error event or proxy settings
2. PLAN (wait for my approval): design the event names, end and error events, reconnect ID and buffering settings
3. TEST: close the tab halfway and check that the server and the model call both stop

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Server-Sent Events Crash Course](https://www.youtube.com/watch?v=4HlNv1qpZFY) — Hussein Nasser, 29:48 (EN)

**Əlaqəli mövzular:** [WebSocket-lər](websockets.md) · [Uzun sorğulama](long-polling.md) · [Axınla cavab](../../03-ai-systems/streaming-ux.md)

---

← [Uzun sorğulama](long-polling.md) · [Mesajlaşma və asinxron iş](README.md) · [Planlı işlər (cron)](cron-jobs.md) →
