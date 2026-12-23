**Azərbaycanca** · [English](../../en/03-ai-systems/llm-observability.md) · [Русский](../../ru/03-ai-systems/llm-observability.md)

# AI-ın izlənməsi (LLM observability)

> Hər AI çağırışında nə göndərildiyini, nə qayıtdığını və neçəyə başa gəldiyini görmək.

## Sadə izah

Təyyarənin qara qutusu. Uçuş yaxşı olanda heç kim baxmır. Problem olanda isə hər addımı saniyəsi ilə göstərir.

## Necə işləyir

1. Hər sorğu bir trace olur: axtarış, prompt, model, alətlər.
2. Hər addımda token, qiymət və vaxt yazılır.
3. İstifadəçi rəyi (bəyəndim / bəyənmədim) trace-ə bağlanır.
4. Pis nümunələr eval dəstinə əlavə olunur. Langfuse, PostHog və Sentry bunu verir.

```mermaid
flowchart LR
R[Sorğu] --> T[Trace: prompt, model, alətlər, token, xərc, vaxt]
T --> D[Panel və bildiriş]
T --> E[Pis nümunələr → eval]
```

## Real ssenari

İstifadəçi yazır: "Bot mənə səhv qiymət dedi". Trace olmadan bunu təkrarlamaq mümkün deyil. Trace göstərir: axtarış 2024-cü ilin qiymət cədvəlini tapıb. Problem modeldə deyil, silinməmiş köhnə fayldadır. Düzəliş 5 dəqiqə çəkir.

## Nə vaxt lazımdır

- **Lazımdır:** AI funksiyası real istifadəçilərdədir
- **Hələ lazım deyil:** yalnız özünüz sınayırsınız.

## AI burada nəyi səhv edir

- Yalnız son cavabı loglayır, tapılan sənədləri və alət nəticələrini yox.
- Şəxsi məlumatı maskalamadan üçüncü tərəfə göndərir.
- Orta xərcə baxır, bir istifadəçinin 60%-i xərclədiyini görmür.

## Yoxlama siyahısı

- [ ] İstənilən cavabın səbəbini tapmaq olur
- [ ] Gündəlik xərc bildirişi var
- [ ] Şəxsi məlumat maskalanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "LLM observability" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check what is recorded for each AI call and whether I can answer "why did it say that?" for one chosen user answer
2. PLAN (wait for my approval): propose one trace per request with prompt version, model, tool steps, tokens, cost, time and user feedback, plus personal data masking and spending alerts
3. TEST: pick three bad answers from last week and show that each can be explained from the trace alone

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management](https://www.youtube.com/watch?v=2E8iTvGo9Hs) — Langfuse, 10:10 (EN)

**Əlaqəli mövzular:** [Evals (AI yoxlaması)](evals.md) · [Paylanmış izləmə](../01-system-design/07-observability-and-operations/distributed-tracing.md) · [Loglama](../01-system-design/07-observability-and-operations/logging.md) · [Prompt keşi və AI xərci](prompt-caching-and-cost.md)

---

← [Lokal modellər](local-models.md) · [AI sistemləri](README.md)
