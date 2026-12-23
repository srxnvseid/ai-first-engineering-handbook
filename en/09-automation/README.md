[Azərbaycanca](../../az/09-automation/README.md) · **English** · [Русский](../../ru/09-automation/README.md)

# Automation: n8n, Zapier and others

> Connect programs so repeated work does itself.

![An automation flow](../../assets/automation-flow.en.svg)

**Guides:** [n8n: setup and 7 recipes](n8n.md) · [Zapier: setup and 6 recipes](zapier.md)

## Four words

- **Trigger:** the event that starts the flow (new email, 09:00, a form).
- **Action:** the work done (write to a sheet, send a message).
- **Webhook:** an address another program calls.
- **Credential:** the key to a service, stored apart from the flow.

## Which one?

| | n8n | Zapier | Make | Activepieces | Code |
| --- | --- | --- | --- | --- | --- |
| For | Technical, large volume | No code, needed fast | Visual, in between | Open source alternative | A core part of your product |
| Free | On your own server | 100 tasks/mo, two steps | see their site | On your own server | – |
| Paid | €20/mo (yearly): 2,500 runs | $19.99/mo (yearly): 750 tasks | see their site | see their site | server |
| What is counted | A whole flow = 1 run | Each action = 1 task | Operations | – | – |

**Where the difference shows:** 100 orders a day with 5 actions each. That is 3,000 runs a month in n8n and 15,000 tasks in Zapier.

**When to write code:** if the flow is your product itself (payments, bookings), build it in code with a [queue](../01-system-design/03-messaging-and-async/message-queues.md). n8n and Zapier are great for internal work.

## What should I automate?

Write down repeated work for a week. Multiply **minutes × times a month**. Start with the first job that takes over 60 minutes a month and has clear rules.

## 6 rules of a reliable flow

- [ ] An error sends you a message (error workflow).
- [ ] If an event comes twice the work happens once. → [Idempotency](../01-system-design/02-reliability-and-resilience/idempotency.md)
- [ ] The AI answer has a fixed shape and is checked. → [Structured output](../03-ai-systems/structured-output.md)
- [ ] For the first month a person approves messages to customers.
- [ ] The webhook is protected with a secret header.
- [ ] The flow is exported and kept in git.

## Build a flow with AI

```text
I want to automate: [what happens now, step by step, how often, how many minutes].
Tools I already use: [list]. Budget: [per month].
1. Say honestly if this is worth automating and which tool fits: n8n, Zapier or code.
2. Design the flow as a table: step, app, action, input fields, what to do on error.
3. Show where a person must approve and where the same event could run twice.
4. Give me 5 test cases, including empty and wrong data. Reply in English.
```

- ▶ [n8n Tutorial – Zero to Hero Course](https://www.youtube.com/watch?v=UIf-SlmMays) — freeCodeCamp.org, 3:35:08 (EN)
- ▶ [Zapier AI Tutorial for Beginners: Automation Made Simple 🟧](https://www.youtube.com/watch?v=JtdUgJGI_Oo) — Kevin Stratvert, 19:43 (EN)

---

[Home](../../README.en.md)
