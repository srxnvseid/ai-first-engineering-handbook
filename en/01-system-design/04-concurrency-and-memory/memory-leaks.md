[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/memory-leaks.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/memory-leaks.md)

# Memory leaks

> A program does not release memory it no longer needs and keeps swelling.

## In plain words

You borrow library books and never return them. One day the shelves are empty although nobody reads most of those books.

## How it works

1. While something still refers to an object, the system cannot remove it.
2. Usual causes: listeners never removed, `setInterval` never stopped, sockets never closed, a `Map` cache with no limit.
3. The sign: the memory graph climbs like stairs instead of a saw.
4. To find it, take two heap snapshots and compare them.

### Code example

```tsx
useEffect(() => {
  const socket = connect(roomId);
  const timer = setInterval(refresh, 5000);
  window.addEventListener("resize", onResize);
  return () => {                       // without this, every visit leaves garbage behind
    socket.close();
    clearInterval(timer);
    window.removeEventListener("resize", onResize);
  };
}, [roomId]);
```

## Real scenario

A courier map creates a new live subscription each time it opens and never removes it. A courier opens it 40 times a day; by evening the phone is hot and the app closes. One `return () => …` line solves it.

## When you need it

- **You need it:** the process runs for days or a screen opens and closes often
- **Not yet:** a script that ends in a few seconds.

## What AI gets wrong here

- It leaves out the clean-up function in `useEffect`.
- It uses a `Map` as a cache with no size limit.
- It hides the problem with "restart every night".

## Checklist

- [ ] Every subscription has an unsubscribe
- [ ] In-memory caches have a maximum size
- [ ] Memory is on a graph

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Memory leaks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find listeners, timers, subscriptions and sockets with no clean-up, caches with no size limit, and arrays that only grow
2. PLAN (wait for my approval): propose a clean-up or limit for each and a memory graph with an alert
3. TEST: open and close the same screen 100 times or run steady load for 30 minutes and expect memory to return to its starting level

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Understanding and Debugging Memory Leaks in Your Node.js Applications (I)](https://www.youtube.com/watch?v=hliOMEQRqf8) — node.js, 30:48 (EN)

**Related topics:** [Garbage collection](garbage-collection.md) · [WebSockets](../03-messaging-and-async/websockets.md) · [Caching](../01-traffic-and-scalability/caching.md) · [Monitoring](../07-observability-and-operations/monitoring.md)

---

← [Thread safety](thread-safety.md) · [Concurrency and memory](README.md) · [Garbage collection](garbage-collection.md) →
