[Azərbaycanca](../../az/04-services/monitoring-and-analytics.md) · **English** · [Русский](../../ru/04-services/monitoring-and-analytics.md)

# Monitoring and analytics

> Know about a problem before your customer does. The four tools below can be set up in an hour on free plans.

| Question | Tool | Free | Paid |
| --- | --- | --- | --- |
| Is the site up? | [Better Stack](https://betterstack.com) | yes | by plan |
| Where does the code break? | [Sentry](https://sentry.io) | 1 person, 5,000 errors/mo | $29: 50 000 errors |
| What do people do? | [PostHog](https://posthog.com) | 1M events, 5,000 recordings, 1M flag requests | by usage |
| What is in the logs? | [Axiom](https://axiom.co) | 500 GB a month | $25 |
| Servers and charts? | [Grafana Cloud](https://grafana.com/pricing/) | 10,000 series, 50 GB logs | $19+ |
| What does the AI answer? | [Langfuse](https://langfuse.com) | 50,000 units/mo | $29 |
| Is an image acceptable? | [Sightengine](https://sightengine.com) | 2,000 checks/mo | $29: 10 000 |

## The first hour, in order

1. **Sentry:** `npx @sentry/wizard@latest -i nextjs`. Upload source maps or errors will be unreadable.
2. **Uptime check:** home page and `/health` every minute, alert to your phone.
3. **PostHog:** start with only 5 events: sign-up, first value, payment, return, cancel.
4. **Logs:** in JSON, with a `request_id`, without personal data.

```ts
// What to track: one line per real business event
posthog.capture("order_paid", { order_id: order.id, amount: order.total, method: "card" });
```

> **Privacy.** Mask form fields in recordings, ask for consent and choose the EU region for European users.

**Lessons:** [Observability](../01-system-design/07-observability-and-operations/README.md) · [LLM observability](../03-ai-systems/llm-observability.md)

- ▶ [Sentry in Six Minutes](https://www.youtube.com/watch?v=4djseRVSan8) — Sentry, 6:14 (EN)
- ▶ [Posthog Tutorial (2025) - Posthog Demo for Product Analytics & Feature Tracking](https://www.youtube.com/watch?v=zyF70z_d7Zw) — Digibase Media, 8:02 (EN)
- ▶ [10 min Walkthrough of Langfuse – Open Source LLM Observability, Evaluation, and Prompt Management](https://www.youtube.com/watch?v=2E8iTvGo9Hs) — Langfuse, 10:10 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
