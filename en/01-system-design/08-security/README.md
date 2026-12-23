[Azərbaycanca](../../../az/01-system-design/08-security/README.md) · **English** · [Русский](../../../ru/01-system-design/08-security/README.md)

# Security

> Habits that protect your users' data, your money and your name.

AI writes code that works, but secure code only when asked. The most common holes are simple: a key in the browser, permission checks only on screen, RLS switched off.

This section is for defence: know how things break so you can close your own project. Test only systems you own.

```mermaid
flowchart LR
U[Request] --> W[WAF / DDoS] --> T[TLS] --> A[Who are you?] --> P[What may you do?] --> V[Is the input valid?] --> D[(Database)]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [SQL injection](sql-injection.md) | Text typed by a user reaches the database as a command. |
| 2 | [XSS](xss.md) | An attacker's script runs in another user's browser. |
| 3 | [SSRF](ssrf.md) | Making your server call an address chosen by the user, including your internal network. |
| 4 | [CSRF](csrf.md) | Another site sends an action in your name using your open session. |
| 5 | [Secrets management](secrets-management.md) | Keeping API keys, passwords and tokens outside the code in a safe place and changing them regularly. |
| 6 | [IAM](iam.md) | Deciding what each person, service or agent may do. |
| 7 | [OAuth](oauth.md) | Signing in or getting limited access through another service, without knowing the user's password. |
| 8 | [JWT rotation](jwt-rotation.md) | A short-lived access pass and a safe way to renew it. |
| 9 | [TLS](tls.md) | The protocol that encrypts the talk between browser and server and proves the site is real. |
| 10 | [Encryption at rest](encryption-at-rest.md) | Making data on disks, in databases and in backups unreadable without a key. |
| 11 | [Encryption in transit](encryption-in-transit.md) | Data travels encrypted on every step of its way. |
| 12 | [WAF](waf.md) | A filter in front of the site that keeps suspicious requests out. |
| 13 | [DDoS protection](ddos-protection.md) | Surviving attempts to drown the site in fake requests. |
| 14 | [CORS](cors.md) | Telling the browser which other sites may read this API's answers. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### Into the internal network through an image address

An "upload image from URL" feature also opens the internal metadata address, and cloud keys leak. **Fix:** allow only listed addresses and block internal IPs.

### The unsigned token

The server trusts the algorithm written inside the token and accepts a fake admin token that says `none`. **Fix:** set the algorithm on the server.

### An API open to every site

CORS repeats whatever origin arrives and allows cookies. Any site reads data in the user's name. **Fix:** an exact list of origins.

---

[Home](../../../README.en.md)
