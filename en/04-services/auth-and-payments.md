[Azərbaycanca](../../az/04-services/auth-and-payments.md) · **English** · [Русский](../../ru/04-services/auth-and-payments.md)

# Sign-in and payments

> Never write these two from scratch. Take a ready, tested solution.

## Sign-in

| Solution | Price | When |
| --- | --- | --- |
| [Supabase Auth](https://supabase.com/auth) | 50,000 users free, 100,000 in Pro | Your database is already Supabase |
| [Clerk](https://clerk.com) | 50,000 users free; Pro $25/mo or $20/mo yearly | Ready screens, teams (B2B) |
| [Better Auth](https://github.com/better-auth/better-auth) | free, open source | Keep the data in your own database |
| [Firebase Auth](https://firebase.google.com/docs/auth) | 50,000 users free | Mobile apps |

**Sign in with Google:** [Google Cloud Console](https://console.cloud.google.com/auth/clients) → OAuth client → copy the redirect address from your auth service. Ask only for `email` and `profile`.

## Payments

```mermaid
flowchart TB
  A{ Where is the company? } -->|Azerbaijan| B{ Who do you sell to? }
  A -->|Country with Stripe| S[Stripe]
  B -->|Local customers, AZN| E[Epoint or bank acquiring]
  B -->|Software worldwide| P[Paddle / Polar]
```

| Service | Fee | Notes |
| --- | --- | --- |
| [Epoint](https://epoint.az) | by contract | Local cards, Apple Pay, Google Pay, recurring and split payments, QR and links, API |
| [Stripe](https://stripe.com) | 2.9% + 30¢ | Best docs, but Azerbaijan and Georgia are not on the list |
| [Paddle](https://www.paddle.com) | 5% + 50¢ | Merchant of record: it handles sales tax |
| [Polar](https://polar.sh) | 5% + 50¢ | Same model, made for developers |

Before signing up, ask in writing whether your country and payout method are supported. Check tax questions with an accountant.

### The golden rule

**The webhook, not the browser**, says that a payment succeeded. A user can open the "success" page by typing its address.

- [ ] The webhook signature is checked. → [Webhook](../01-system-design/03-messaging-and-async/webhooks.md)
- [ ] If the same event comes twice, the order opens once. → [Idempotency](../01-system-design/02-reliability-and-resilience/idempotency.md)
- [ ] The amount is computed on the server and stored as whole cents.
- [ ] Card numbers never pass through your server.

- ▶ [How to add Stripe payments to ANY Next.js 14 App! (Easy Tutorial for Beginners)](https://www.youtube.com/watch?v=fgbEwVWlpsI) — Sonny Sangha, 26:19 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
