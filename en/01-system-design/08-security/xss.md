[Azərbaycanca](../../../az/01-system-design/08-security/xss.md) · **English** · [Русский](../../../ru/01-system-design/08-security/xss.md)

# XSS

> An attacker's script runs in another user's browser.

## In plain words

Anyone may pin a note on a board. Someone pins a hidden microphone instead and listens to everyone who comes near.

## How it works

1. The attacker writes a script in a comment instead of text.
2. The site shows it as it is.
3. The script acts as the other user: it reads data and presses buttons.
4. Protection: show text as text, clean HTML, a CSP header and `HttpOnly` cookies.

### Code example

```tsx
import DOMPurify from "isomorphic-dompurify";

// React escapes text by default: safe
<p>{comment.text}</p>

// Needed for rich text or AI output in HTML: clean it first
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.html) }} />
```

## Real scenario

A shop's review field accepts HTML. Someone puts a script in a review, the admin opens the reviews, and the script creates a new admin with the admin's session. Showing reviews as plain text closes the attack.

## When you need it

- **You need it:** user or AI text is shown on screen
- **Not yet:** only fixed text you wrote yourself.

## What AI gets wrong here

- It turns Markdown and AI answers into HTML without cleaning.
- It keeps the token in `localStorage`, where a script can read it.
- It writes a CSP with `unsafe-inline`, and most of the protection is gone.

## Checklist

- [ ] Cleaning happens wherever HTML is shown
- [ ] The session cookie is `HttpOnly`
- [ ] There is a CSP header

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "XSS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find dangerouslySetInnerHTML, innerHTML, markdown and AI output shown as HTML, and links that accept javascript: addresses
2. PLAN (wait for my approval): propose plain text or cleaning for each, a Content-Security-Policy and HttpOnly cookies
3. TEST: save a harmless test script in every text field and check that it is shown as text everywhere

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Cross-Site Scripting: A 25-Year Threat That Is Still Going Strong](https://www.youtube.com/watch?v=z4LhLJnmoZ0) — IBM Technology, 9:33 (EN)

**Related topics:** [CSRF](csrf.md) · [CORS](cors.md) · [Prompt injection](../../03-ai-systems/prompt-injection.md)

---

← [SQL injection](sql-injection.md) · [Security](README.md) · [SSRF](ssrf.md) →
