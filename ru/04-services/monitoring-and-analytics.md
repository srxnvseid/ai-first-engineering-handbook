[Azərbaycanca](../../az/04-services/monitoring-and-analytics.md) · [English](../../en/04-services/monitoring-and-analytics.md) · **Русский**

# Наблюдение и аналитика

> Узнавайте о проблеме раньше клиента. Четыре инструмента ниже ставятся за час на бесплатных планах.

| Вопрос | Инструмент | Бесплатно | Платно |
| --- | --- | --- | --- |
| Сайт открыт? | [Better Stack](https://betterstack.com) | есть | по плану |
| Где ломается код? | [Sentry](https://sentry.io) | 1 человек, 5 000 ошибок/мес | $29: 50 000 ошибок |
| Что делают люди? | [PostHog](https://posthog.com) | 1 млн событий, 5 000 записей, 1 млн флагов | по факту |
| Что в логах? | [Axiom](https://axiom.co) | 500 ГБ в месяц | $25 |
| Серверы и графики? | [Grafana Cloud](https://grafana.com/pricing/) | 10 000 серий, 50 ГБ логов | $19+ |
| Что отвечает ИИ? | [Langfuse](https://langfuse.com) | 50 000 ед./мес | $29 |
| Картинка допустима? | [Sightengine](https://sightengine.com) | 2 000 проверок/мес | $29: 10 000 |

## Первый час по порядку

1. **Sentry:** `npx @sentry/wizard@latest -i nextjs`. Загрузите source maps, иначе ошибки не прочитать.
2. **Проверка доступности:** главная и `/health` каждую минуту, оповещение на телефон.
3. **PostHog:** начните с 5 событий: регистрация, первая польза, оплата, возврат, отмена.
4. **Логи:** в JSON, с `request_id`, без личных данных.

```ts
// What to track: one line per real business event
posthog.capture("order_paid", { order_id: order.id, amount: order.total, method: "card" });
```

> **Приватность.** Скрывайте поля форм в записях, спрашивайте согласие, для Европы выбирайте регион ЕС.

**Уроки:** [Наблюдаемость](../01-system-design/07-observability-and-operations/README.md) · [Наблюдение за ИИ](../03-ai-systems/llm-observability.md)

- ▶ [Мониторинг ошибок с помощью Sentry](https://www.youtube.com/watch?v=Yqi-wye4QF8) — KulenkovGroup, 9:56 (RU)
- ▶ [Sentry in Six Minutes](https://www.youtube.com/watch?v=4djseRVSan8) — Sentry, 6:14 (EN)
- ▶ [Обзор PostHog: аналитика и эксперименты в одном флаконе](https://www.youtube.com/watch?v=V5CFN03xMIU) — Cyrillica Tech, 26:21 (RU)
- ▶ [Posthog Tutorial (2025) - Posthog Demo for Product Analytics & Feature Tracking](https://www.youtube.com/watch?v=zyF70z_d7Zw) — Digibase Media, 8:02 (EN)
- ▶ [10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management](https://www.youtube.com/watch?v=2E8iTvGo9Hs) — Langfuse, 10:10 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
