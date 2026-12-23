[Azərbaycanca](../../../az/01-system-design/08-security/csrf.md) · **English** · [Русский](../../../ru/01-system-design/08-security/csrf.md)

# CSRF

> Another site sends an action in your name using your open session.

## In plain words

The bank knows you. Someone hands you a paper to sign: "just a survey". Under it is a money transfer order, and the bank trusts your signature.

## How it works

1. You are logged in to `bank.az` and the browser keeps the cookie.
2. Another site sends a request to `bank.az` with a hidden form.
3. The browser may attach the cookie by itself.
4. Protection: a `SameSite` cookie, an `Origin` check, a form token.

### Code example

```ts
// 1. Browsers do not send this cookie from other sites' forms
res.cookie("session", id, { httpOnly: true, secure: true, sameSite: "lax" });

// 2. State-changing requests must come from our own site
if (req.method !== "GET" && req.headers.origin !== "https://example.az") {
  return res.status(403).end();
}
```

## Real scenario

An app deletes accounts at `GET /account/delete`. Someone puts that address in a forum instead of an image. Every logged-in visitor loses their account. An action that changes something must never be a `GET`.

## When you need it

- **You need it:** the session is stored in a cookie
- **Not yet:** the API works only with an `Authorization` header.

## What AI gets wrong here

- It uses `GET` for an action that changes data.
- It sets `SameSite=None` to "make it work" and adds no other protection.
- It thinks CORS fully protects against CSRF.

## Checklist

- [ ] Cookies are `SameSite=Lax` or `Strict`
- [ ] No `GET` changes data
- [ ] Critical actions ask for the password or a code again

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "CSRF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list cookie-authenticated actions that change data and mark those done with GET or with no origin check
2. PLAN (wait for my approval): propose SameSite, an origin check or token, and re-entering the password for critical actions
3. TEST: from another local address submit a hidden form and expect 403, then check that the normal form still works

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cross Site Request Forgery - Computerphile](https://www.youtube.com/watch?v=vRBihr41JTo) — Computerphile, 9:20 (EN)

**Related topics:** [XSS](xss.md) · [CORS](cors.md) · [OAuth](oauth.md)

---

← [SSRF](ssrf.md) · [Security](README.md) · [Secrets management](secrets-management.md) →
