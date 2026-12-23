[Azərbaycanca](../../../az/01-system-design/08-security/jwt-rotation.md) · **English** · [Русский](../../../ru/01-system-design/08-security/jwt-rotation.md)

# JWT rotation

> A short-lived access pass and a safe way to renew it.

## In plain words

A festival wristband is valid for one day. Tomorrow you get a new one at the desk. A stolen band works until evening, not all season.

## How it works

1. A JWT holds identity, expiry and a signature. You can read it but not change it.
2. An access token lives 5–15 minutes.
3. A refresh token lives longer and changes on every use.
4. If an old refresh token comes back, it counts as stolen and all sessions close.

### Code example

```ts
import { jwtVerify, createRemoteJWKSet } from "jose";
const keys = createRemoteJWKSet(new URL("https://auth.example.az/.well-known/jwks.json"));

const { payload } = await jwtVerify(token, keys, {
  algorithms: ["ES256"],            // never trust the algorithm named inside the token
  issuer: "https://auth.example.az",
  audience: "api",
});
```

## Real scenario

A token lives for 1 year. It still works on the phone of someone who left the company and opens the customer list. A JWT is hard to take back. With 15-minute tokens and a cancelled refresh token, access ends within 15 minutes.

## When you need it

- **You need it:** you have a mobile app, several services or an API
- **Not yet:** one website: a session cookie stored on the server is simpler.

## What AI gets wrong here

- It issues long-lived tokens.
- It puts secrets inside a JWT, which is signed, not encrypted.
- It only decodes the token and never checks the signature.

## Checklist

- [ ] Access tokens live at most 15 minutes
- [ ] The algorithm is fixed on the server
- [ ] Logout cancels the refresh token

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "JWT rotation" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check algorithm, issuer, audience, lifetime, storage and what happens on logout, password change and key change
2. PLAN (wait for my approval): propose short access tokens, rotating refresh tokens with reuse detection and a key rotation plan
3. TEST: try an expired, altered and unsigned token and an already used refresh token, and expect refusal each time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Refresh Token Rotation and Reuse Detection in Node.js JWT Authentication](https://www.youtube.com/watch?v=s-4k5TcGKHg) — Dave Gray, 35:08 (EN)

**Related topics:** [OAuth](oauth.md) · [IAM](iam.md) · [Secrets management](secrets-management.md)

---

← [OAuth](oauth.md) · [Security](README.md) · [TLS](tls.md) →
