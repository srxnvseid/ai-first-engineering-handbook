[Azərbaycanca](../../../az/01-system-design/08-security/oauth.md) · **English** · [Русский](../../../ru/01-system-design/08-security/oauth.md)

# OAuth

> Signing in or getting limited access through another service, without knowing the user's password.

## In plain words

You hand your car to a hotel valet with a special key: it drives the car but does not open the boot. They never see your house key.

## How it works

1. The app sends the user to Google.
2. The user approves there; you never see the password.
3. Google returns a one-time code and your server exchanges it for tokens.
4. `state` and PKCE stop a stolen code, `scope` stops extra permissions.

```mermaid
sequenceDiagram
participant U as User
participant A as Your app
participant G as Google
U->>A: Sign in with Google
A->>G: redirect (state, PKCE)
U->>G: approves
G->>A: code
A->>G: code + verifier
G->>A: tokens (name, email)
```

## Real scenario

An AI calendar assistant asks Google for calendar, mail and files at once. Half the users refuse on that screen. Asking only to read the calendar raises approval to 85% and lowers the damage a leak could do.

## When you need it

- **You need it:** you want Google, Apple or GitHub sign-in or access to a user's data
- **Not yet:** a simple email code is enough.

## What AI gets wrong here

- It writes the whole flow itself instead of using a ready library (Supabase Auth, Better Auth, Clerk).
- It does not check `state`.
- It uses a wildcard (`*`) in the redirect address.

## Checklist

- [ ] Redirect addresses are exact
- [ ] Only the needed `scope` is requested
- [ ] Tokens are on the server or in an `HttpOnly` cookie

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "OAuth" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the login flow and check state, PKCE, exact redirect addresses, scopes, token storage and how accounts with the same email are linked
2. PLAN (wait for my approval): propose fixes using a maintained library instead of own code
3. TEST: try a changed state, a reused code and a foreign redirect address, and expect refusal each time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [OAuth 2 Explained In Simple Terms](https://www.youtube.com/watch?v=ZV5yTm4pT8g) — ByteByteGo, 4:32 (EN)

**Related topics:** [JWT rotation](jwt-rotation.md) · [IAM](iam.md) · [CSRF](csrf.md)

---

← [IAM](iam.md) · [Security](README.md) · [JWT rotation](jwt-rotation.md) →
