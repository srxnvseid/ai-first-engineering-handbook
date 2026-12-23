**Azərbaycanca** · [English](../../en/03-ai-systems/tokens-and-context.md) · [Русский](../../ru/03-ai-systems/tokens-and-context.md)

# Tokenlər və kontekst (Tokens and context)

> Modelin mətni oxuma vahidi (token) və bir dəfəyə görə bildiyi hissə (kontekst).

![Tokenlər və kontekst (Tokens and context)](../../assets/context-window.az.svg)

## Sadə izah

Model müsahibəyə gələn ekspertdir, qarşısında balaca masa var. Yalnız masanın üstündəki kağızları görür. Masa böyük ola bilər, amma üstü zibillə dolsa, vacib vərəqi tapmaq çətinləşir.

## Necə işləyir

1. Mətn hissələrə bölünür: ingiliscə 1 token təxminən 4 hərfdir. Azərbaycan və rus dilində eyni mətn adətən daha çox token tutur.
2. Hər sorğuda **hər şey yenidən göndərilir:** təlimat, söhbət tarixçəsi, sənədlər.
3. Giriş və çıxış ayrıca ödənilir, çıxış təxminən 5 qat bahadır.
4. Kontekst dolanda köhnə hissə atılır və ya xülasə edilir.

### Kod nümunəsi

```ts
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic();

// Count before you send: the same text costs different tokens in different models
const { input_tokens } = await client.messages.countTokens({
  model: "claude-opus-5-6",
  messages: [{ role: "user", content: documentText }],
});
console.log(input_tokens, "tokens =", ((input_tokens / 1e6) * 4).toFixed(4), "USD in");
```

## Real ssenari

Çat botu hər mesajda bütün tarixçəni göndərir. 40-cı mesajda sorğu 60 000 tokendir. Söhbət başına xərc 0,02 dollardan 1,5 dollara çıxır, cavab isə pisləşir. Son 10 mesaj və qısa xülasə hər ikisini düzəldir.

## Nə vaxt lazımdır

- **Lazımdır:** modelə mətn göndərən hər layihədə
- **Hələ lazım deyil:** yalnız çat pəncərəsindən istifadə edirsinizsə, ümumi anlayış kifayətdir.

## AI burada nəyi səhv edir

- Token sayını "təxminən" yazır və ya başqa modelin sayğacı ilə ölçür.
- Bütün faylı və ya repo-nu kontekstə atır: "çox məlumat daha yaxşıdır".
- Modelin söhbətlər arasında yadda saxladığını güman edir.

## Yoxlama siyahısı

- [ ] Əsas sorğunun token sayı bilinir
- [ ] Tarixçəyə hədd var
- [ ] Uzun sənədin yalnız lazımi hissəsi göndərilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Tokens and context" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure for my five most used AI calls how many tokens go to instructions, history, documents, tool results and the answer
2. PLAN (wait for my approval): propose what to drop, shorten or load only when needed, and set a limit per call
3. TEST: run the same 20 real inputs before and after and compare quality, tokens and cost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is a Context Window? Unlocking LLM Secrets](https://www.youtube.com/watch?v=-QVoIxEpFkM) — IBM Technology, 11:31 (EN)
- ▶ [Что такое токен и почему AI берёт за Это деньги. LLM простыми словами](https://www.youtube.com/watch?v=ilBsdgcRC1I) — Bohomolov Lab, 26:00 (RU)

**Əlaqəli mövzular:** [Kontekst mühəndisliyi](context-engineering.md) · [Prompt keşi və AI xərci](prompt-caching-and-cost.md) · [Model seçimi və yönləndirmə](model-routing.md)

---

[AI sistemləri](README.md) · [Prompt yazmaq](prompt-engineering.md) →
