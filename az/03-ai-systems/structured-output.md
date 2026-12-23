**Azərbaycanca** · [English](../../en/03-ai-systems/structured-output.md) · [Русский](../../ru/03-ai-systems/structured-output.md)

# Strukturlu cavab (Structured output)

> Modelin sərbəst mətn yox, proqramın oxuya biləcəyi sabit sahələrlə cavab verməsi.

## Sadə izah

Müştəridən "özünüz haqqında yazın" yox, anket istəyirsiniz: ad, telefon, tarix. Anketi kompüter oxuyur, inşanı yox.

## Necə işləyir

1. Lazım olan sahələri sxem kimi yazırsınız (Zod, JSON Schema).
2. API modeli yalnız bu formaya uyğun cavab verməyə məcbur edir.
3. Kod cavabı yoxlanılmış obyekt kimi alır.
4. Forma düzgündür, **məna** isə səhv ola bilər: miqdar 0-dan böyükdürmü, tarix keçmişdədirmi? Bunu kodunuz yoxlayır.

### Kod nümunəsi

```ts
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const Order = z.object({
  customer: z.string(),
  items: z.array(z.object({ name: z.string(), quantity: z.number().int() })),
  delivery_date: z.string().nullable(),   // null is better than an invented date
});

const client = new Anthropic();
const res = await client.messages.parse({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: `Extract the order:\n${message}` }],
  output_config: { format: zodOutputFormat(Order) },
});
if (res.stop_reason !== "end_turn" || !res.parsed_output) throw new Error(`No usable output: ${res.stop_reason}`);
const order = res.parsed_output;          // typed; now check business rules yourself
```

## Real ssenari

WhatsApp-dan gələn "2 dənə ağ köynək, cüməyə" mesajı sifarişə çevrilir. Köhnə kod mətni regex ilə kəsirdi və 10 mesajdan 3-də sınırdı. Sxemlə 100 mesajdan 97-si düzgün keçir, 3-ü "tarix yoxdur" deyib operatora gedir.

## Nə vaxt lazımdır

- **Lazımdır:** nəticə koda, bazaya və ya formaya düşür
- **Hələ lazım deyil:** insan oxuyacaq mətn.

## AI burada nəyi səhv edir

- Promptda "yalnız JSON qaytar" yazır, API-nin sxem imkanından istifadə etmir.
- Hər sahəni məcburi edir: model olmayan tarixi uydurur.
- Sxemdən keçən məlumatı düzgün sayır.

## Yoxlama siyahısı

- [ ] Sxem kodda bir yerdədir
- [ ] Bilinməyən dəyər üçün `null` var
- [ ] Cavab yarımçıq kəsiləndə davranış yazılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Structured output" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find places where AI text is cut with regex, split or JSON.parse, or used with no check
2. PLAN (wait for my approval): propose a schema for each, how "unknown" is written, what happens on refusal or cut-off output and which business rules code must check
3. TEST: run 20 real inputs including empty, very long and misleading ones and count valid, correct and wrongly confident results

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [OpenAI Structured Output - All You Need to Know](https://www.youtube.com/watch?v=fuMKrKlaku4) — Dave Ebbelaar, 24:46 (EN)
- ▶ [16 методов Промпт Инжиниринга с нуля до PRO](https://www.youtube.com/watch?v=38AKndMnwYE) — Cg_Stas | Нейросети с Головой, 20:39 (RU)

**Əlaqəli mövzular:** [Alət çağırışı](tool-calling.md) · [Prompt yazmaq](prompt-engineering.md) · [Evals (AI yoxlaması)](evals.md)

---

← [Kontekst mühəndisliyi](context-engineering.md) · [AI sistemləri](README.md) · [Embedding (mənanın rəqəmi)](embeddings.md) →
