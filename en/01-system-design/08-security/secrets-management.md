[Azərbaycanca](../../../az/01-system-design/08-security/secrets-management.md) · **English** · [Русский](../../../ru/01-system-design/08-security/secrets-management.md)

# Secrets management

> Keeping API keys, passwords and tokens outside the code in a safe place and changing them regularly.

## In plain words

You do not tape the house key to the door. If a neighbour has a spare, you know who has it, and you change the lock if needed.

## How it works

1. Keys live in the platform's secret store (Vercel, Cloudflare, GitHub Secrets, Vault).
2. The local `.env` is in `.gitignore`; the repo holds only `.env.example`.
3. Each environment has its own keys.
4. A leaked key is not deleted but replaced: it stays in git history.

### Code example

```bash
# Is a key already in the history? (run in your own repo)
gitleaks git .
# Anything here is public: it is built into the browser code
grep -rn "NEXT_PUBLIC_" .env* src/
```

## Real scenario

AI puts an OpenAI key in browser code to "make it work". Bots scan GitHub all the time and find it within minutes. By morning the bill is $900. The key must be on the server only, with a spending limit on the account.

## When you need it

- **You need it:** you have even one key
- **Not yet:** a project that uses none.

## What AI gets wrong here

- It exposes a secret to the browser with `NEXT_PUBLIC_`.
- It uses Supabase's `service_role` key in the front end: it bypasses every RLS rule.
- It writes the key in chat or logs.

## Checklist

- [ ] No keys in the repo or its history
- [ ] Every key has spending and permission limits
- [ ] Rotation steps are written down

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Secrets management" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): search code, history, build output, logs and AI tool settings for keys, and list each secret with owner, rights and age, without printing values
2. PLAN (wait for my approval): propose where each one lives, narrower rights and a rotation order
3. TEST: rotate one key in staging and check that nothing breaks and the old key is refused

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is Secrets Management?](https://www.youtube.com/watch?v=iETENR5MEB8) — IBM Technology, 9:11 (EN)

**Related topics:** [IAM](iam.md) · [Encryption at rest](encryption-at-rest.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md) · [Prompt injection](../../03-ai-systems/prompt-injection.md)

---

← [CSRF](csrf.md) · [Security](README.md) · [IAM](iam.md) →
