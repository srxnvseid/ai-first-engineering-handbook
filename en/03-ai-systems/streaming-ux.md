[Azərbaycanca](../../az/03-ai-systems/streaming-ux.md) · **English** · [Русский](../../ru/03-ai-systems/streaming-ux.md)

# Streaming UX

> Showing an answer as it is written instead of waiting for all of it.

## In plain words

In a restaurant you do not sit at an empty table until every dish is ready: bread comes, then salad, then the main. The total time is the same, the feeling is not.

## How it works

1. The model sends the answer in pieces and the browser shows them at once.
2. The key number is **time to the first word**.
3. A stop button must really cancel the request, or tokens keep being spent.
4. While a tool runs, say what is happening: "Checking your order…".

### Code example

```ts
// Server route: relay only the text, never your key or the model's internal steps
export async function POST(req: Request) {
  const { question } = await req.json();
  const stream = client.messages.stream(
    { model: "claude-opus-5-6", max_tokens: 64000, messages: [{ role: "user", content: question }] },
    { signal: req.signal },                       // user closed the page: stop paying
  );
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      const enc = new TextEncoder();
      stream.on("text", (t) => c.enqueue(enc.encode(t)));
      stream.finalMessage().then(() => c.close(), (e) => c.error(e));
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
```

## Real scenario

A report takes 25 seconds. With a spinner 40% of users refresh the page, and each time a new paid request goes out. With streaming the first word appears in 1 second and repeat requests almost disappear. The speed is the same.

## When you need it

- **You need it:** a person waits for a long answer
- **Not yet:** the answer goes to code or is one word.

## What AI gets wrong here

- The stop button only hides the screen while the server keeps writing.
- It shows unfinished Markdown and the page jumps.
- It loses all the text when the connection drops.

## Checklist

- [ ] The first word appears within 2 seconds
- [ ] Stop also ends the work on the server
- [ ] A partial answer is saved

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Streaming UX" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure time to the first visible word and to the full answer, and check what the user sees on stop, on a broken connection and during a long tool step
2. PLAN (wait for my approval): propose streaming, a stop button that really cancels, saved partial answers and clear step labels
3. TEST: test on a slow phone network with stop, refresh and lost connection and check that no text or money is lost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Related topics:** [Server-sent events (SSE)](../01-system-design/03-messaging-and-async/server-sent-events.md) · [Latency](../01-system-design/09-networking-and-protocols/latency.md) · [Tokens and context](tokens-and-context.md)

---

← [Prompt caching and AI cost](prompt-caching-and-cost.md) · [AI systems](README.md) · [Fine-tuning](fine-tuning.md) →
