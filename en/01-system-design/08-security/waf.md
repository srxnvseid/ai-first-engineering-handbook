[Azərbaycanca](../../../az/01-system-design/08-security/waf.md) · **English** · [Русский](../../../ru/01-system-design/08-security/waf.md)

# WAF

> A filter in front of the site that keeps suspicious requests out.

## In plain words

An airport scanner: if it sees a knife you do not pass. It does not catch everything, so the cockpit door is protected as well.

## How it works

1. Each request is compared with rules: known attack patterns, bad bots, country.
2. A match is blocked or challenged.
3. When a new hole appears, managed rules are updated within hours.
4. Cloudflare, AWS WAF and Vercel Firewall offer this.

## Real scenario

A hole is announced in a WordPress plugin. Updating takes two days, but bots start searching within an hour. A managed WAF rule buys those two days. It buys time; it is not the fix.

## When you need it

- **You need it:** you have a public login, payment or admin page
- **Not yet:** a tool on the internal network only.

## What AI gets wrong here

- It treats a WAF as a replacement for fixing code.
- It leaves the server's real IP public, so an attacker goes around the WAF.
- It turns rules on in blocking mode at once and cuts off real customers.

## Checklist

- [ ] The server accepts traffic only from the CDN
- [ ] New rules start in log mode
- [ ] Wrongly blocked requests are reviewed

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "WAF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list public routes, current rules and what they blocked in 30 days, including wrongly blocked users
2. PLAN (wait for my approval): propose managed rules in log mode first, stricter rules for login, admin and AI routes, and hiding the origin server address
3. TEST: send harmless test patterns to your own site and check blocking, logging and that normal checkout still works

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is a Web Application Firewall (WAF)?](https://www.youtube.com/watch?v=p8CQcF_9280) — F5 DevCentral Community, 10:04 (EN)

**Related topics:** [DDoS protection](ddos-protection.md) · [Rate limiting](../01-traffic-and-scalability/rate-limiting.md) · [SQL injection](sql-injection.md)

---

← [Encryption in transit](encryption-in-transit.md) · [Security](README.md) · [DDoS protection](ddos-protection.md) →
