[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/garbage-collection.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/garbage-collection.md)

# Garbage collection

> The program finds unused objects by itself and frees their memory.

## In plain words

A café waiter collects empty glasses. A few at a time, you do not notice. All at once, service stops for several minutes.

## How it works

1. The program creates objects and most soon become useless.
2. GC cleans young objects often and fast, old ones rarely and for longer.
3. During a long clean-up the program may pause briefly.
4. JavaScript, Python, Java and Go have it; Rust and C++ manage memory differently.

## Real scenario

A reports API reads a 300 MB JSON file fully into memory. GC pauses for 400 ms each time and slows every other request on that server. Reading the file as a stream, line by line, takes memory from 300 MB to 20 MB.

## When you need it

- **You need it:** response times have spikes you cannot explain
- **Not yet:** an ordinary website: the defaults are fine.

## What AI gets wrong here

- It suggests tuning GC settings when the cause is reading a big file whole.
- It sets Node's memory limit above the container's, and the container is killed.
- It copies a large list several times with `map().filter().map()`.

## Checklist

- [ ] Large files are read as streams
- [ ] The process limit is below the container limit
- [ ] GC pauses are watched next to p99

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Garbage collection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): collect GC pauses, heap size and allocation rate next to p99 latency, and find code that creates many short-lived objects or loads whole files
2. PLAN (wait for my approval): propose streaming, reuse, batch sizes and a memory limit that matches the container
3. TEST: run the same load before and after and compare p99 and pause time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM) — ByteByteGo, 5:09 (EN)

**Related topics:** [Memory leaks](memory-leaks.md) · [p99 latency](../09-networking-and-protocols/p99-latency.md) · [Distributed locks](distributed-locks.md)

---

← [Memory leaks](memory-leaks.md) · [Concurrency and memory](README.md) · [Optimistic locking](optimistic-locking.md) →
