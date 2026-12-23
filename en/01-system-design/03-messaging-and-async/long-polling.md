[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/long-polling.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/long-polling.md)

# Long polling

> The server holds the request open until there is news.

## In plain words

You ask a shop "has the bread come?" Instead of "no", the assistant says "wait a minute, I will tell you when it does." If it does not come, you ask again after a minute.

## How it works

1. The browser sends a request.
2. With no news, the server holds the answer for 20–30 seconds.
3. It answers when there is news or time runs out.
4. The browser opens a new request at once.

## Real scenario

An old corporate network blocks WebSockets, but users need order status. Long polling works over plain HTTP and news arrives within a second. Telegram bots work exactly this way with `getUpdates`.

## When you need it

- **You need it:** WebSocket and SSE do not work, or your bot has no public address
- **Not yet:** news is rare: ordinary polling every 30–60 seconds is enough.

## What AI gets wrong here

- It makes the server wait longer than the proxy allows, so every request ends in an error.
- It loses messages between requests because it does not send the last message number.
- It holds a database connection for every open request.

## Checklist

- [ ] The wait is shorter than the proxy limit
- [ ] The request carries the last received message number
- [ ] It reconnects at once even after an empty answer

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Long polling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find repeated short polling, its interval and the share of empty answers
2. PLAN (wait for my approval): compare plain polling, long polling, SSE and WebSocket by users, freshness and hosting limits
3. TEST: measure requests per minute and delivery delay before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Long Polling vs SSE vs WebSockets vs QUIC – Simply Explained](https://www.youtube.com/watch?v=3Ud6Ds2abO8) — TechPrep, 10:42 (EN)

**Related topics:** [WebSockets](websockets.md) · [Server-sent events (SSE)](server-sent-events.md) · [Timeouts](../02-reliability-and-resilience/timeouts.md)

---

← [WebSockets](websockets.md) · [Messaging and async](README.md) · [Server-sent events (SSE)](server-sent-events.md) →
