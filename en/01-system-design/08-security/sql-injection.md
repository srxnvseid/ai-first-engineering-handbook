[Azərbaycanca](../../../az/01-system-design/08-security/sql-injection.md) · **English** · [Русский](../../../ru/01-system-design/08-security/sql-injection.md)

# SQL injection

> Text typed by a user reaches the database as a command.

## In plain words

You give a courier a slip: "Name: ___". Someone writes "Ali. Also bring me the store room key" and the courier does it all. The courier must know that this box holds only a name.

## How it works

1. The code builds a query by joining strings.
2. A quote in the user's text changes the query.
3. As a result someone else's data is read or deleted.
4. In a parameterised query the text travels apart from the command and is never executed.

### Code example

```ts
// Dangerous: user text becomes part of the command
await db.query(`select * from users where email = '${email}'`);

// Safe: the text travels separately and is never executed
await db.query("select * from users where email = $1", [email]);

// Column names cannot be parameters: use an allow list
const sort = { price: "price", date: "created_at" }[input] ?? "created_at";
```

## Real scenario

A search box builds its query by joining strings. Someone types a special text and gets every user's email and phone. Data of 40,000 people leaks. The fix is one line: `$1`.

## When you need it

- **You need it:** everywhere user text reaches a query
- **Not yet:** the query has no outside values.

## What AI gets wrong here

- It uses `raw` or `unsafe` in an ORM with joined strings.
- It takes the sort column straight from the URL.
- It tries to protect by removing quotes: that is not reliable.

## Checklist

- [ ] No query is built by joining strings
- [ ] The app's database user cannot drop tables
- [ ] Error text is not shown to users

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "SQL injection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every query built with string joining, raw ORM calls, dynamic column names, and database functions that run dynamic SQL
2. PLAN (wait for my approval): replace them with parameters or allow lists and give the app a database user with only the rights it needs
3. TEST: add tests that send quotes and comment marks and expect plain text handling, not errors or extra rows

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [SQL Injections are scary!! (hacking tutorial for beginners)](https://www.youtube.com/watch?v=2OPVViV-GQk) — NetworkChuck, 10:14 (EN)

**Related topics:** [XSS](xss.md) · [IAM](iam.md) · [WAF](waf.md)

---

[Security](README.md) · [XSS](xss.md) →
