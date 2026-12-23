[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/README.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/README.md)

# Concurrency and memory

> Work that happens at the same time must not spoil other work, and memory must not fill up.

Testing alone on your computer, everything works. When two users press the same button in the same second, the last item is sold twice. Such bugs hide in tests and cost money in production.

This section answers two questions: "what if two people change it at once?" and "will memory fill up after a week of running?"

```mermaid
sequenceDiagram
participant A as Buyer A
participant D as Stock: 1
participant B as Buyer B
A->>D: read: 1 left
B->>D: read: 1 left
A->>D: sold
B->>D: sold (!)
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Race conditions](race-conditions.md) | The result depends on which of two jobs finishes first. |
| 2 | [Deadlocks](deadlocks.md) | Two jobs wait for each other and neither ever finishes. |
| 3 | [Thread safety](thread-safety.md) | Code stays correct when several requests or threads use it at the same moment. |
| 4 | [Memory leaks](memory-leaks.md) | A program does not release memory it no longer needs and keeps swelling. |
| 5 | [Garbage collection](garbage-collection.md) | The program finds unused objects by itself and frees their memory. |
| 6 | [Optimistic locking](optimistic-locking.md) | Change without a lock, but when saving, check whether someone changed it meanwhile. |
| 7 | [Pessimistic locking](pessimistic-locking.md) | Locking a row before changing it, so others wait. |
| 8 | [Distributed locks](distributed-locks.md) | A shared lock that lets only one of several servers do a certain job. |
| 9 | [Leader election](leader-election.md) | Picking one of several equal servers to be in charge, and picking a new one when it dies. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### Selling what is not there

1,420 orders are accepted for 500 items because the code first reads the stock and then lowers it. **Fix:** lower it in one query with a condition.

### The expired lock

A process takes a lock, freezes for 20 seconds, the lock passes to another one, and the first wakes up and writes old data. **Fix:** a growing number (fencing token) and refusing old numbers.

### The server that restarts every day

Each connection adds a listener that is never removed. Memory grows by 1 GB a day. **Fix:** clean up everything when a connection ends.

---

[Home](../../../README.en.md)
