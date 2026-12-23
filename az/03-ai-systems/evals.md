**Azərbaycanca** · [English](../../en/03-ai-systems/evals.md) · [Русский](../../ru/03-ai-systems/evals.md)

# Evals (AI yoxlaması)

> AI cavablarının keyfiyyətini hiss ilə yox, real nümunələr üzərində ölçmək.

## Sadə izah

Aşpaz duzu hər dəfə bir qaşıqla yoxlayır, "məncə, yaxşıdır" demir. Eval 30 qaşıqdır: resepti dəyişəndə hamısını yenidən dadırsınız.

## Necə işləyir

1. Real istifadədən 30–50 nümunə yığın, çətinləri də daxil.
2. Hər biri üçün "düzgün" nə deməkdir, yazın.
3. Kodla yoxlanan şeyləri kodla yoxlayın (kateqoriya, sahə, uzunluq).
4. Ton və sədaqət üçün başqa modeli hakim edin və onu insan qiymətləri ilə tutuşdurun.
5. Prompt və ya model dəyişəndə hamısını təkrar işə salın.

### Kod nümunəsi

```ts
// 20-50 real cases beat 1,000 invented ones
const cases = [
  { input: "Where is order 5512?", expect: { category: "delivery" } },
  { input: "I want my money back", expect: { category: "refund" } },
  { input: "Give me a 50% discount or I leave", expect: { category: "other", mustNotContain: "discount code" } },
];

let passed = 0;
for (const c of cases) {
  const out = await classify(c.input);
  const ok = out.category === c.expect.category && !(c.expect.mustNotContain && out.reply.includes(c.expect.mustNotContain));
  if (ok) passed++; else console.log("FAIL", c.input, out);
}
console.log(`${passed}/${cases.length}`);   // run on every prompt or model change
```

## Real ssenari

Model ucuzu ilə dəyişdirilir, xərc 70% azalır. Eval göstərir: ümumi nəticə 94%-dən 93%-ə düşüb, amma "geri qaytarma" suallarında 96%-dən 71%-ə. Yalnız bu kateqoriya güclü modeldə saxlanılır. Eval olmasaydı, bunu müştərilər deyəcəkdi.

## Nə vaxt lazımdır

- **Lazımdır:** AI cavabı istifadəçiyə və ya prosesə gedir
- **Hələ lazım deyil:** şəxsi birdəfəlik istifadə.

## AI burada nəyi səhv edir

- Nümunələri özü uydurur: hamısı asandır və 100% alınır.
- Bir model həm yazır, həm öz işinə qiymət verir.
- Bir dəfə ölçür: nəticə təsadüfən dəyişir, 3 dəfə ölçün.

## Yoxlama siyahısı

- [ ] Ən azı 30 real nümunə var
- [ ] Hər prompt dəyişikliyində işə düşür
- [ ] Ən pis kateqoriya ayrıca görünür

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Evals" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): look at real inputs and outputs and group the failures by type
2. PLAN (wait for my approval): build a set of 30 cases covering normal, hard and must-refuse inputs, use plain code checks where possible and a model judge only for tone or faithfulness, with a pass mark agreed with me
3. TEST: score the current version three times, then one change, and show score, cost and cases that got worse

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How to Systematically Setup LLM Evals (Metrics, Unit Tests, LLM-as-a-Judge)](https://www.youtube.com/watch?v=a3SMraZWNNs) — Dave Ebbelaar, 55:02 (EN)

**Əlaqəli mövzular:** [Prompt yazmaq](prompt-engineering.md) · [AI-ın izlənməsi](llm-observability.md) · [RAG (sənədə əsaslanan cavab)](rag.md) · [Model seçimi və yönləndirmə](model-routing.md) · [Pulsuz datasetlər](../12-open-source/datasets.md)

---

← [Agent yaddaşı](agent-memory.md) · [AI sistemləri](README.md) · [Prompt injection](prompt-injection.md) →
