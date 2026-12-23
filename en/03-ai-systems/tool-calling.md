[Azərbaycanca](../../az/03-ai-systems/tool-calling.md) · **English** · [Русский](../../ru/03-ai-systems/tool-calling.md)

# Tool calling

> The model chooses and calls your functions: look in a database, calculate, send.

## In plain words

A guide on the phone does not go anywhere but says "open shelf 2 and read number 5512". You are the one with hands, and you do not open a shelf without permission.

## How it works

1. You write a tool's name, description and fields.
2. When needed, the model answers "call this tool with these values".
3. **Your code** checks rights and does the work.
4. The result goes back, and the model answers or calls another tool.

```mermaid
sequenceDiagram
participant U as User
participant A as Your code
participant M as Model
U->>A: Where is my order?
A->>M: question + tools
M-->>A: get_order(5512)
A->>A: check rights, read database
A->>M: result
M-->>U: It arrives tomorrow
```

### Code example

```ts
import Anthropic from "@anthropic-ai/sdk";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const getOrder = betaZodTool({
  name: "get_order",
  description: "Status and delivery date of one order of the current customer.",
  inputSchema: z.object({ order_id: z.string() }),
  run: async ({ order_id }) => {
    const order = await db.order(order_id, session.userId);   // rights come from the session, not the model
    return order ? JSON.stringify(order) : "No such order for this customer.";
  },
});

const answer = await new Anthropic().beta.messages.toolRunner({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  tools: [getOrder],
  messages: [{ role: "user", content: question }],
});
```

## Real scenario

A bank assistant gets a `run_sql` tool. A user asks a clever question about someone else's balance and the model writes the query. Replace it with `get_my_balance()`: no parameters, the user comes from the session. The leak becomes impossible.

## When you need it

- **You need it:** the model must see live data or do something
- **Not yet:** the answer comes only from the given text.

## What AI gets wrong here

- It makes `user_id` a tool parameter, so the model can write any number.
- It creates 25 similar tools and the model picks the wrong one.
- It returns an empty answer instead of an error text, and the model invents.

## Checklist

- [ ] Rights come from the session
- [ ] Money, deletion and sending need a person's approval
- [ ] The description says when to use the tool

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Tool calling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the tools my AI can call and mark unclear names, overlapping tools, huge results, unhelpful errors, and any action done with rights taken from the model's text
2. PLAN (wait for my approval): propose fewer, clearer tools, short results, rights from the session and human approval for money, deletion and messages
3. TEST: run 20 requests, including ones that need no tool, and check tool choice, arguments and refusals

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Tool Calling? Connecting LLMs to Your Data](https://www.youtube.com/watch?v=h8gMhXYAv1k) — IBM Technology, 4:57 (EN)

**Related topics:** [MCP](mcp.md) · [AI agents](agents.md) · [Structured output](structured-output.md) · [Prompt injection](prompt-injection.md)

---

← [RAG](rag.md) · [AI systems](README.md) · [MCP](mcp.md) →
