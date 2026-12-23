[Azərbaycanca](../../az/09-automation/zapier.md) · **English** · [Русский](../../ru/09-automation/zapier.md)

# Zapier: setup and 6 recipes

> Join two programs in 5 minutes with no code and no server.

**Plans (23 December 2026).** Free: 100 tasks a month, two-step Zaps. Professional: from $19.99 a month billed yearly, 750 tasks, many steps and webhooks. Team: from $69 a month.

## First Zap

1. [zapier.com](https://zapier.com) → **Create → Zaps**.
2. **Trigger:** Google Forms → *New Form Response* → connect the account, choose the form, test.
3. **Action:** Gmail → *Send Email* → put the form's email in "To".
4. Test → **Publish**.

## Recipes

| # | What it does | Trigger | Actions | Tasks |
| --- | --- | --- | --- | --- |
| 1 | Do not lose leads from adverts | Facebook Lead Ads: *New Lead* | Google Sheets → reply email → message to the team | 3 |
| 2 | Prepare for a meeting | Google Calendar: *Event Start* (30 min before) | AI: summary of your notes on the guest → message to yourself | 2 |
| 3 | Invoices in one folder | Gmail: *New Attachment* (label: invoice) | Google Drive: *Upload File* → Sheets | 2 |
| 4 | From blog to social media | RSS: *New Item* | AI: 3 versions of the text → Buffer: draft | 2 |
| 5 | Quick reply to a bad review | Google Business Profile: *New Review* | Filter: stars ≤ 3 → AI: draft reply → to the manager | 2 |
| 6 | From your own site to Zapier | Webhooks: *Catch Hook* | anything | 1+ |

Filter and Formatter steps usually do not count as tasks: put them first so unneeded work never starts.

### Code for recipe 6

```ts
// Call it from your server, not the browser: anyone who sees the address can use it
await fetch(process.env.ZAPIER_HOOK_URL!, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ event: "order_paid", order_id: order.id, amount: order.total }),   // no personal data you do not need
});
```

## Use it from an AI agent

**Zapier MCP** lets tools such as Claude, ChatGPT and Cursor act in thousands of programs. Enable only the actions you need: "Gmail: create draft" yes, "Gmail: send" only with approval.

## When to move on from Zapier?

When the bill passes $50 a month, or flows need loops, complex rules and much data, look at [n8n](n8n.md). Move flows one at a time and run both for a week, with only one of them sending messages.

- ▶ [Zapier AI Tutorial for Beginners: Automation Made Simple 🟧](https://www.youtube.com/watch?v=JtdUgJGI_Oo) — Kevin Stratvert, 19:43 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
