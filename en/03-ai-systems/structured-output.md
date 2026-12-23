[Azərbaycanca](../../az/03-ai-systems/structured-output.md) · **English** · [Русский](../../ru/03-ai-systems/structured-output.md)

# Structured output

> The model answers in fixed fields a program can read, not free text.

## In plain words

You do not ask a customer to "write about yourself", you give them a form: name, phone, date. A computer can read a form, not an essay.

## How it works

1. You describe the fields as a schema (Zod, JSON Schema).
2. The API makes the model answer only in that shape.
3. The code receives a checked object.
4. The shape is right, but the **meaning** can be wrong: is the quantity above 0, is the date in the past? Your code checks that.

### Code example

```ts
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

const Order = z.object({
  customer: z.string(),
  items: z.array(z.object({ name: z.string(), quantity: z.number().int() })),
  delivery_date: z.string().nullable(),   // null is better than an invented date
});

const client = new Anthropic();
const res = await client.messages.parse({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  messages: [{ role: "user", content: `Extract the order:\n${message}` }],
  output_config: { format: zodOutputFormat(Order) },
});
if (res.stop_reason !== "end_turn" || !res.parsed_output) throw new Error(`No usable output: ${res.stop_reason}`);
const order = res.parsed_output;          // typed; now check business rules yourself
```

## Real scenario

A WhatsApp message "2 white shirts, by Friday" becomes an order. The old code cut the text with regex and broke on 3 of 10 messages. With a schema 97 of 100 pass correctly and 3 say "no date" and go to an operator.

## When you need it

- **You need it:** the result goes into code, a database or a form
- **Not yet:** text for a person to read.

## What AI gets wrong here

- It writes "return only JSON" in the prompt instead of using the API's schema feature.
- It makes every field required, so the model invents a missing date.
- It treats data that passed the schema as correct.

## Checklist

- [ ] The schema is in one place in the code
- [ ] Unknown values can be `null`
- [ ] There is a plan for cut-off answers

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Structured output" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find places where AI text is cut with regex, split or JSON.parse, or used with no check
2. PLAN (wait for my approval): propose a schema for each, how "unknown" is written, what happens on refusal or cut-off output and which business rules code must check
3. TEST: run 20 real inputs including empty, very long and misleading ones and count valid, correct and wrongly confident results

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [OpenAI Structured Output - All You Need to Know](https://www.youtube.com/watch?v=fuMKrKlaku4) — Dave Ebbelaar, 24:46 (EN)

**Related topics:** [Tool calling](tool-calling.md) · [Prompt engineering](prompt-engineering.md) · [Evals](evals.md)

---

← [Context engineering](context-engineering.md) · [AI systems](README.md) · [Embeddings](embeddings.md) →
