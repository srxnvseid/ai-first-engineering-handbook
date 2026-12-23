**Azərbaycanca** · [English](../../en/04-services/monitoring-and-analytics.md) · [Русский](../../ru/04-services/monitoring-and-analytics.md)

# İzləmə və statistika

> Problemi müştəridən əvvəl siz bilin. Aşağıdakı dörd aləti pulsuz planda bir saata qurmaq olar.

| Sual | Alət | Pulsuz | Ödənişli |
| --- | --- | --- | --- |
| Sayt açıqdır? | [Better Stack](https://betterstack.com) | var | plana görə |
| Kod harada sınır? | [Sentry](https://sentry.io) | 1 nəfər, 5 000 xəta/ay | $29: 50 000 xəta |
| İnsanlar nə edir? | [PostHog](https://posthog.com) | 1M hadisə, 5 000 yazı, 1M flag sorğusu | istifadəyə görə |
| Loglarda nə var? | [Axiom](https://axiom.co) | ayda 500 GB | $25 |
| Server və qrafiklər? | [Grafana Cloud](https://grafana.com/pricing/) | 10 000 seriya, 50 GB log | $19+ |
| AI nə cavab verir? | [Langfuse](https://langfuse.com) | 50 000 vahid/ay | $29 |
| Şəkil uyğundurmu? | [Sightengine](https://sightengine.com) | 2 000 yoxlama/ay | $29: 10 000 |

## İlk saat: sıra ilə

1. **Sentry:** `npx @sentry/wizard@latest -i nextjs`. Source map yüklənsin, yoxsa xəta oxunmaz olacaq.
2. **Açıq/bağlı yoxlaması:** ana səhifə və `/health` hər dəqiqə, bildiriş telefona.
3. **PostHog:** yalnız 5 hadisə ilə başlayın: qeydiyyat, ilk dəyər, ödəniş, geri dönüş, ləğv.
4. **Loglar:** JSON formatında, `request_id` ilə, şəxsi məlumat olmadan.

```ts
// What to track: one line per real business event
posthog.capture("order_paid", { order_id: order.id, amount: order.total, method: "card" });
```

> **Məxfilik.** Ekran yazısında forma sahələrini gizlədin, razılıq istəyin, Avropa istifadəçiləri üçün AB regionunu seçin.

**Dərslər:** [Müşahidə olunma](../01-system-design/07-observability-and-operations/README.md) · [AI-ın izlənməsi](../03-ai-systems/llm-observability.md)

- ▶ [Sentry in Six Minutes](https://www.youtube.com/watch?v=4djseRVSan8) — Sentry, 6:14 (EN)
- ▶ [Мониторинг ошибок с помощью Sentry](https://www.youtube.com/watch?v=Yqi-wye4QF8) — KulenkovGroup, 9:56 (RU)
- ▶ [Posthog Tutorial (2025) - Posthog Demo for Product Analytics & Feature Tracking](https://www.youtube.com/watch?v=zyF70z_d7Zw) — Digibase Media, 8:02 (EN)
- ▶ [Обзор PostHog: аналитика и эксперименты в одном флаконе](https://www.youtube.com/watch?v=V5CFN03xMIU) — Cyrillica Tech, 26:21 (RU)
- ▶ [10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management](https://www.youtube.com/watch?v=2E8iTvGo9Hs) — Langfuse, 10:10 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
