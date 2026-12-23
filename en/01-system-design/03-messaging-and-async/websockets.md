[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/websockets.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/websockets.md)

# WebSockets

> A connection that stays open between browser and server, where either side can write at any time.

## In plain words

A normal request is like a letter: you write and wait for a reply. A WebSocket is a phone call: the line is open and anyone can speak.

## How it works

1. The browser starts with a normal request and "upgrades" the connection.
2. It stays open and both sides send small messages.
3. If the line drops, the client must reconnect and ask for what it missed.
4. With several servers you need Pub/Sub between them.

```mermaid
sequenceDiagram
participant A as Aysel
participant S as Server
participant B as Kamran
A->>S: connect (once)
B->>S: connect (once)
A->>S: Hi
S->>B: Hi
B->>S: How are you?
S->>A: How are you?
```

## Real scenario

A support chat asks "any new messages?" every 2 seconds. 5,000 users make 2,500 empty requests a second. With WebSockets there are 5,000 open lines and only real messages travel. Supabase Realtime, Cloudflare Durable Objects, Ably and Pusher offer this ready-made.

## When you need it

- **You need it:** both sides write often: chat, games, shared editing
- **Not yet:** data comes only from the server: SSE is simpler.

## What AI gets wrong here

- It leaves out reconnecting and missed messages.
- It opens the connection in an ordinary serverless function that closes after a few minutes.
- It checks permission only on connect, not when joining a room.

## Checklist

- [ ] Reconnect and missed-message recovery exist
- [ ] A heartbeat closes dead connections
- [ ] Permission is checked per room

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "WebSockets" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find live features, how they reconnect, how they authenticate, and what happens with two servers
2. PLAN (wait for my approval): choose WebSocket, SSE or polling per feature, plus heartbeat, reconnect with backoff and missed message recovery
3. TEST: cut the network for 30 seconds, reconnect and check that no message is lost or doubled

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [WebSockets in 100 Seconds & Beyond with Socket.io](https://www.youtube.com/watch?v=1BfCnjr_Vjg) — Fireship, 8:31 (EN)

**Related topics:** [Server-sent events (SSE)](server-sent-events.md) · [Long polling](long-polling.md) · [Pub/Sub](pub-sub.md) · [Horizontal scaling](../01-traffic-and-scalability/horizontal-scaling.md)

---

← [Webhooks](webhooks.md) · [Messaging and async](README.md) · [Long polling](long-polling.md) →
