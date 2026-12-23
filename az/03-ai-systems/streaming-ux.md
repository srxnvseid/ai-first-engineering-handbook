**Azərbaycanca** · [English](../../en/03-ai-systems/streaming-ux.md) · [Русский](../../ru/03-ai-systems/streaming-ux.md)

# Axınla cavab (Streaming UX)

> Cavabı tam hazır olana qədər gözlətmədən, yazıldıqca göstərmək.

## Sadə izah

Restoranda bütün yeməklər hazır olana qədər boş masa qarşısında oturmursunuz: çörək, salat, sonra isti gəlir. Ümumi vaxt eynidir, hiss isə tam fərqlidir.

## Necə işləyir

1. Model cavabı hissə-hissə göndərir, brauzer dərhal göstərir.
2. Vacib rəqəm: **ilk sözə qədər vaxt**.
3. "Dayandır" düyməsi sorğunu həqiqətən ləğv etməlidir, yoxsa token xərclənməyə davam edir.
4. Alət işləyəndə nə baş verdiyini yazın: "Sifarişinizi yoxlayıram…".

### Kod nümunəsi

```ts
// Server route: relay only the text, never your key or the model's internal steps
export async function POST(req: Request) {
  const { question } = await req.json();
  const stream = client.messages.stream(
    { model: "claude-opus-5-6", max_tokens: 64000, messages: [{ role: "user", content: question }] },
    { signal: req.signal },                       // user closed the page: stop paying
  );
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      const enc = new TextEncoder();
      stream.on("text", (t) => c.enqueue(enc.encode(t)));
      stream.finalMessage().then(() => c.close(), (e) => c.error(e));
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
```

## Real ssenari

Hesabat 25 saniyəyə hazırlanır. Fırlanan işarə ilə istifadəçilərin 40%-i səhifəni yeniləyir və hər dəfə yeni pullu sorğu gedir. Axınla ilk söz 1 saniyəyə görünür, təkrar sorğular demək olar ki, yox olur. Sürət eynidir.

## Nə vaxt lazımdır

- **Lazımdır:** insan uzun cavab gözləyir
- **Hələ lazım deyil:** cavab koda gedir və ya bir sözdür.

## AI burada nəyi səhv edir

- Dayandır düyməsi yalnız ekranı gizlədir, server isə yazmağa davam edir.
- Yarımçıq Markdown-u göstərir və səhifə titrəyir.
- Bağlantı kəsiləndə bütün mətni itirir.

## Yoxlama siyahısı

- [ ] İlk söz 2 saniyədən tez görünür
- [ ] Dayandır düyməsi serverdəki işi də kəsir
- [ ] Yarımçıq cavab saxlanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Streaming UX" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure time to the first visible word and to the full answer, and check what the user sees on stop, on a broken connection and during a long tool step
2. PLAN (wait for my approval): propose streaming, a stop button that really cancels, saved partial answers and clear step labels
3. TEST: test on a slow phone network with stop, refresh and lost connection and check that no text or money is lost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Əlaqəli mövzular:** [Serverdən gələn hadisələr (SSE)](../01-system-design/03-messaging-and-async/server-sent-events.md) · [Gecikmə](../01-system-design/09-networking-and-protocols/latency.md) · [Tokenlər və kontekst](tokens-and-context.md)

---

← [Prompt keşi və AI xərci](prompt-caching-and-cost.md) · [AI sistemləri](README.md) · [Fine-tuning](fine-tuning.md) →
