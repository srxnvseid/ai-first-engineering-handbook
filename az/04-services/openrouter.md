**Azərbaycanca** · [English](../../en/04-services/openrouter.md) · [Русский](../../ru/04-services/openrouter.md)

# OpenRouter ilə başlamaq

> Bir hesab və bir açarla müxtəlif şirkətlərin modellərini işlətmək və biri işləməyəndə digərinə keçmək.

## Addımlar

1. [openrouter.ai](https://openrouter.ai) → hesab açın.
2. **Keys → Create key** → **kredit limiti** qoyun (məsələn, $5).
3. Pulsuz modellərlə sınayın: adının sonunda `:free` olur. Gündə 50 sorğu.
4. Model adını [siyahıdan](https://openrouter.ai/models) köçürün.

```ts
// Same request shape as OpenAI; the first model that works answers
const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({
    models: ["~anthropic/claude-sonnet-latest", process.env.FALLBACK_MODEL],   // main, then fallback
    messages: [{ role: "user", content: "Salam!" }],
  }),
});
const data = await res.json();
console.log(data.model, data.choices[0].message.content);
```

## Nə vaxt uyğundur

| Uyğundur | Uyğun deyil |
| --- | --- |
| Modelləri müqayisə etmək | Bir modeldən çox istifadə: birbaşa API 5,5% ucuzdur |
| Ehtiyat model | Təminatçının ən yeni xüsusi funksiyaları |
| Coding agentlərə ucuz model qoşmaq | Çox məxfi məlumat: araya bir şirkət də girir |

- [ ] Ayarlarda məlumatın öyrətmə üçün istifadəsinə baxılıb.
- [ ] Ehtiyat model eyni alətləri və formatı dəstəkləyir.

- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)
- ▶ [Что такое Openrouter и зачем он нужен?](https://www.youtube.com/watch?v=OraBylp6ZWk) — Дмитрий Ченгаев. Веб-разработка, AI., 4:42 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
