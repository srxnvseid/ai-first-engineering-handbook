**Azərbaycanca** · [English](../../en/03-ai-systems/model-routing.md) · [Русский](../../ru/03-ai-systems/model-routing.md)

# Model seçimi və yönləndirmə (Model routing)

> Hər işə uyğun modeli seçmək və biri işləməyəndə başqasına keçmək.

![Model seçimi və yönləndirmə (Model routing)](../../assets/model-routing.az.svg)

## Sadə izah

Zərf aparmaq üçün yük maşını çağırmırsınız. Kuryer, taksi və yük maşını ayrı-ayrı işlər üçündür. Kuryer xəstələnəndə isə ehtiyat nömrəniz var.

## Necə işləyir

1. **Kiçik model:** təsnifat, qısa xülasə, sahə çıxarma.
2. **Orta model:** gündəlik kod, müştəri cavabı.
3. **Ən güclü model:** çətin plan, uzun agent işi.
4. Əvvəl güclü modeldə işlədin, sonra eval ilə daha ucuzuna enin.
5. Şlüz (OpenRouter, Cloudflare AI Gateway) bir açarla çox modelə çıxış və ehtiyat verir.

## Real ssenari

Tətbiq hər iş üçün ən güclü modeli çağırır: ayda 1 400 dollar. Çağırışların 80%-i "bu şərh spamdır, ya yox?" sualıdır. Onlar kiçik modelə keçir (1 milyon giriş tokeni 4 dollar əvəzinə 0,10 dollar). Hesab 310 dollara düşür, eval nəticəsi dəyişmir.

## Nə vaxt lazımdır

- **Lazımdır:** ayda 50 dollardan çox AI xərci və ya bir neçə fərqli iş
- **Hələ lazım deyil:** tək funksiya, az istifadə: bir model kifayətdir.

## AI burada nəyi səhv edir

- Yaddaşından köhnə model adı yazır: siyahını rəsmi səhifədən verin.
- Ehtiyat modelin eyni alətləri və formatı dəstəklədiyini yoxlamır.
- Modeli söhbətin ortasında dəyişir və prompt keşi itir.

## Yoxlama siyahısı

- [ ] Hər iş üçün model eval ilə seçilib
- [ ] Ehtiyat model sınanıb
- [ ] Model adı kodda bir yerdədir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Model routing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list my AI calls with purpose, model, monthly volume, tokens, cost, waiting time and what a mistake would cost
2. PLAN (wait for my approval): propose the cheapest model that passes the eval for each call, one fallback, and where a gateway helps
3. TEST: run the eval per call on two or three models and show quality, cost per 1,000 calls and p95 time in one table

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is an LLM Gateway? Complete Tutorial with Python & OpenRouter](https://www.youtube.com/watch?v=TH80tHfMPDs) — Intellipaat, 28:21 (EN)
- ▶ [Что такое Openrouter и зачем он нужен?](https://www.youtube.com/watch?v=OraBylp6ZWk) — Дмитрий Ченгаев. Веб-разработка, AI., 4:42 (RU)

**Əlaqəli mövzular:** [Prompt keşi və AI xərci](prompt-caching-and-cost.md) · [Evals (AI yoxlaması)](evals.md) · [Dövrə açarı](../01-system-design/02-reliability-and-resilience/circuit-breakers.md) · [API şlüzü](../01-system-design/01-traffic-and-scalability/api-gateways.md)

---

← [Prompt injection](prompt-injection.md) · [AI sistemləri](README.md) · [Prompt keşi və AI xərci](prompt-caching-and-cost.md) →
