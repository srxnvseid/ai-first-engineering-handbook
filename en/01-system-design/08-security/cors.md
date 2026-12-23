[Azərbaycanca](../../../az/01-system-design/08-security/cors.md) · **English** · [Русский](../../../ru/01-system-design/08-security/cors.md)

# CORS

> Telling the browser which other sites may read this API's answers.

## In plain words

Reception has a list: "Documents may be given to these three companies". Someone not on it can come and ask, but they get no answer.

## How it works

1. The browser adds `Origin` to the request.
2. The server names the allowed address in `Access-Control-Allow-Origin`.
3. Before some requests the browser asks permission with `OPTIONS` (preflight).
4. Without permission it hides the answer from the site's code. Scripts and Postman do not follow this rule.

### Code example

```ts
const allowed = new Set(["https://example.az", "https://admin.example.az"]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowed.has(origin)) {          // exact match, never "contains"
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    return res.status(204).end();
  }
  next();
});
```

## Real scenario

You see "CORS error", AI says to set `*`, then cookies fail, and AI returns whatever `Origin` arrives. Now everything works, but any site can read the API in the user's name. The right answer is an exact three-line list.

## When you need it

- **You need it:** the front end and API are on different domains
- **Not yet:** they share one domain: no CORS needed, and that is the simplest way.

## What AI gets wrong here

- It returns the incoming `Origin` without checking.
- It checks with `endsWith("example.az")`, so `evilexample.az` passes too.
- It treats CORS as a login check.

## Checklist

- [ ] There is an exact list per environment
- [ ] `Vary: Origin` is present
- [ ] The API checks login and permission separately

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "CORS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list CORS settings per route and mark reflected origins, wildcards, loose matching and missing Vary
2. PLAN (wait for my approval): propose an exact list per environment and which routes need credentials
3. TEST: send requests with an allowed, an unknown and a look-alike origin and check the headers of each answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [CORS in 100 Seconds](https://www.youtube.com/watch?v=4KHiSt0oLJ0) — Fireship, 2:31 (EN)

**Related topics:** [CSRF](csrf.md) · [XSS](xss.md) · [IAM](iam.md)

---

← [DDoS protection](ddos-protection.md) · [Security](README.md)
