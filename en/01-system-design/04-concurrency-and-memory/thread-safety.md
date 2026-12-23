[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/thread-safety.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/thread-safety.md)

# Thread safety

> Code stays correct when several requests or threads use it at the same moment.

## In plain words

There is one whiteboard and two teachers write different lessons on it at once. Students see a mix. Either each teacher needs a board, or they take turns.

## How it works

1. One server process serves hundreds of requests at the same time.
2. A variable at module level is shared by all of them.
3. Safe ways: data per request, values that never change, a lock when needed.
4. Python and Java also have real threads: changing a shared list needs a lock.

### Code example

```ts
// Wrong: one variable shared by every request on this server
let currentUser: User;                       // user A can be replaced by user B

// Right: each request carries its own data
import { AsyncLocalStorage } from "node:async_hooks";
const ctx = new AsyncLocalStorage<{ user: User }>();

app.use((req, _res, next) => ctx.run({ user: req.user }, next));
const me = () => ctx.getStore()!.user;       // always the right user
```

## Real scenario

In AI-written code `currentUser` sits at the top of the file. With one user all is great. When two people log in at once, one sees the other's profile. That is a privacy breach too.

## When you need it

- **You need it:** whenever the server has any shared variable
- **Not yet:** a short script that runs alone.

## What AI gets wrong here

- It keeps user data in a global variable.
- It makes a cache in a server component or Worker shared by all users.
- It believes Python's GIL protects everything.

## Checklist

- [ ] No user data in global variables
- [ ] Shared cache keys include the user ID
- [ ] There is a parallel test with two users

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Thread safety" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find global or module-level variables, singletons and caches that hold request or user data, and libraries used from many threads that are not safe for it
2. PLAN (wait for my approval): propose request-scoped data, immutable values or a lock for each
3. TEST: send mixed requests from two users in parallel and check that no answer contains the other user's data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Thread Safety in Java](https://www.youtube.com/watch?v=px4W-HXRWKk) — Telusko, 9:13 (EN)

**Related topics:** [Race conditions](race-conditions.md) · [Memory leaks](memory-leaks.md) · [Horizontal scaling](../01-traffic-and-scalability/horizontal-scaling.md)

---

← [Deadlocks](deadlocks.md) · [Concurrency and memory](README.md) · [Memory leaks](memory-leaks.md) →
