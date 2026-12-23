[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/logging.md) · **English** · [Русский](../../../ru/01-system-design/07-observability-and-operations/logging.md)

# Logging

> Writing what happens in the system as records you can search.

## In plain words

A ship's log: time, place, event. After a storm you know what happened from the log, not from memory.

## How it works

1. Each record is JSON: time, level, message, fields.
2. Every request gets a `requestId` that appears in all its records.
3. Levels: `error` needs a fix, `warn` needs attention, `info` is an important event, `debug` is for development only.
4. Passwords, tokens and card data are never written.

### Code example

```ts
import pino from "pino";
export const log = pino({
  redact: ["password", "token", "*.authorization", "card"],  // never written
});

log.info({ requestId, userId: user.id, orderId, ms: 142 }, "order created");
log.error({ requestId, err }, "payment provider failed");
```

## Real scenario

A customer writes: "my payment failed last night". The log holds only the word "error" and the search takes 2 hours. With JSON logs you search by `userId` and in 20 seconds see the bank's answer "limit exceeded".

## When you need it

- **You need it:** on any live server
- **Not yet:** in a local script where `console.log` is enough.

## What AI gets wrong here

- It writes `catch {}` and the error vanishes.
- It logs the whole user object, password hash included.
- It makes every step `info`, and logs cost more than the server.

## Checklist

- [ ] Logs are JSON with a `requestId`
- [ ] Sensitive fields are hidden automatically
- [ ] A retention period is set

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Logging" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find free-text logs, errors swallowed by empty catch blocks, missing request IDs and personal data or keys in logs
2. PLAN (wait for my approval): propose JSON logs with a fixed set of fields, levels, redaction and retention
3. TEST: follow one failing request by its ID from the browser to the database and check that no secret is visible

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [12 Logging BEST Practices in 12 minutes](https://www.youtube.com/watch?v=I2mWnh66Bkg) — Better Stack, 12:00 (EN)

**Related topics:** [Distributed tracing](distributed-tracing.md) · [Observability](observability.md) · [Secrets management](../08-security/secrets-management.md)

---

← [Monitoring](monitoring.md) · [Observability and operations](README.md) · [Distributed tracing](distributed-tracing.md) →
