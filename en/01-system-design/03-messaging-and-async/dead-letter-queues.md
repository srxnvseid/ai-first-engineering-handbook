[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/dead-letter-queues.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/dead-letter-queues.md)

# Dead letter queues

> A separate place for messages that could not be processed after several tries.

## In plain words

The post office does not throw away a letter with an unreadable address, and it does not stop all work either. It puts the letter in a special box for someone to look at. A DLQ is that box.

## How it works

1. After 3–5 failures a message moves to the DLQ.
2. The reason is stored with it: error text, time and number of attempts.
3. The main queue goes on with other messages.
4. After the bug is fixed, the messages are sent again (replay).

## Real scenario

A CRM integration passes 5,000 customers a day. One name has an unexpected character and the worker crashes. Without a DLQ the whole queue stops or the message silently disappears. With one, 4,999 pass and 1 waits for you with its reason.

## When you need it

- **You need it:** in every queue
- **Not yet:** losing a message does not matter, such as a live cursor position.

## What AI gets wrong here

- It creates a DLQ and tells nobody: thousands of orders lie there for months.
- It does not store the reason.
- It replays everything before fixing the bug.

## Checklist

- [ ] The first message in the DLQ triggers an alert
- [ ] Each message has its error reason
- [ ] There is a ready command to replay

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Dead letter queues" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find consumers that retry forever or silently drop failed messages
2. PLAN (wait for my approval): choose the attempt limit, what is stored with a failed message, the alert and the replay tool
3. TEST: send one broken and ten valid messages, expect ten processed and one in the DLQ, then fix the bug and replay it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Failure Handling Using a Lambda DLQ (Dead Letter Queue)](https://www.youtube.com/watch?v=nqQh2KmHiLY) — Be A Better Dev, 8:14 (EN)

**Related topics:** [Message queues](message-queues.md) · [Retries](../02-reliability-and-resilience/retries.md) · [Alerting](../07-observability-and-operations/alerting.md)

---

← [Saga pattern](saga-pattern.md) · [Messaging and async](README.md) · [Webhooks](webhooks.md) →
