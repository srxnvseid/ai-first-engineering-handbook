[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/server-sent-events.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/server-sent-events.md)

# Server-sent events (SSE)

> The server sends a series of updates to the browser over one open connection.

## In plain words

Like match commentary: the host speaks and you listen. To ask a question you make a separate call.

## How it works

1. The browser opens a normal HTTP request.
2. The server writes piece by piece as `text/event-stream`.
3. If the line drops, the browser's `EventSource` object reconnects by itself.
4. This is how ChatGPT and Claude answers appear word by word.

### Code example

```ts
// Stream an AI answer to the browser piece by piece
export async function POST(req: Request) {
  const { question } = await req.json();
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const text of askModel(question, { signal: req.signal })) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
      }
      controller.enqueue(encoder.encode("event: done\ndata: {}\n\n"));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
  });
}
```

## Real scenario

An AI answer takes 12 seconds. The user stares at an empty screen and leaves at second 5. With SSE the first word appears after 0.6 seconds: the total time is the same, but the user is already reading.

## When you need it

- **You need it:** for AI answers, progress bars, live prices
- **Not yet:** the user writes often too: use WebSocket.

## What AI gets wrong here

- It forgets that Nginx collects the answer and sends it all at once (you need `X-Accel-Buffering: no`).
- It does not stop the model when the page closes, so you keep paying for tokens.
- It hides errors that happen mid-stream.

## Checklist

- [ ] Cancelling also stops the model call
- [ ] There are separate end and error events
- [ ] Proxy buffering is off

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Server-sent events (SSE)" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find responses that make users wait for the full result, and streams with no cancel, error event or proxy settings
2. PLAN (wait for my approval): design the event names, end and error events, reconnect ID and buffering settings
3. TEST: close the tab halfway and check that the server and the model call both stop

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Server-Sent Events Crash Course](https://www.youtube.com/watch?v=4HlNv1qpZFY) — Hussein Nasser, 29:48 (EN)

**Related topics:** [WebSockets](websockets.md) · [Long polling](long-polling.md) · [Streaming UX](../../03-ai-systems/streaming-ux.md)

---

← [Long polling](long-polling.md) · [Messaging and async](README.md) · [Cron jobs](cron-jobs.md) →
