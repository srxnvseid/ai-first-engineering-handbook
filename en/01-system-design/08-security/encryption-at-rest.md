[Azərbaycanca](../../../az/01-system-design/08-security/encryption-at-rest.md) · **English** · [Русский](../../../ru/01-system-design/08-security/encryption-at-rest.md)

# Encryption at rest

> Making data on disks, in databases and in backups unreadable without a key.

## In plain words

You put your diary in a safe. Even if someone enters the house, they cannot read it without the key. But a key left on top of the safe makes it pointless.

## How it works

1. Cloud databases encrypt the disk automatically: this protects against a stolen disk.
2. Very sensitive fields (ID number, token) are encrypted in the app with a separate key.
3. Passwords are not encrypted but hashed one way (Argon2id, bcrypt).
4. The key is kept apart from the data.

## Real scenario

A developer's laptop is stolen with a dump of the live database on it. The disk is not encrypted: data of 12,000 customers is gone. With BitLocker or FileVault on and the dump encrypted, only a laptop would be lost.

## When you need it

- **You need it:** you store personal, financial or health data
- **Not yet:** public data such as articles.

## What AI gets wrong here

- It encrypts passwords (which can be reversed) or hashes them with MD5.
- It keeps the key in the same database.
- It thinks disk encryption protects against SQL injection.

## Checklist

- [ ] Passwords use Argon2id or bcrypt
- [ ] Backups are encrypted too
- [ ] Sensitive data you do not need is not stored at all

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Encryption at rest" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list where sensitive data is stored (tables, files, backups, logs, laptops, exports) and what protects it
2. PLAN (wait for my approval): decide what needs only disk encryption, what needs field encryption with separate keys, what should be hashed and what should not be stored at all
3. TEST: open a raw copy of the database and check that sensitive fields are unreadable, then test key rotation

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [🔒 Data Encryption for Beginners: At Rest & In Transit Explained!](https://www.youtube.com/watch?v=3p8Q4vXe568) — CodeLucky, 4:34 (EN)

**Related topics:** [Encryption in transit](encryption-in-transit.md) · [Secrets management](secrets-management.md) · [Backups](../02-reliability-and-resilience/backups.md)

---

← [TLS](tls.md) · [Security](README.md) · [Encryption in transit](encryption-in-transit.md) →
