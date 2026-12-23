**Azərbaycanca** · [English](../../en/08-ai-vault/templates.md) · [Русский](../../ru/08-ai-vault/templates.md)

# Vault şablonları

> Kopyalayın və öz sözlərinizlə doldurun. Şablonların dili ingiliscədir, qeydlərinizi istədiyiniz dildə yaza bilərsiniz.

## `AGENTS.md`

```markdown
# About me
Product builder, writes code with AI. Main stack: Next.js, Supabase. Comfortable with SQL, new to DevOps.
Languages: Azerbaijani, Russian, English. Answer in the language I write in.

# How to work with me
- Lead with the answer, then the reason. Short sentences, no filler.
- Give one recommendation, not five options.
- Routine technical choices are yours. Ask me about money, deleting data and product direction.
- Say "I am not sure" and how to check it, instead of guessing.

# Before you start
Read 10-Now/last-session.md and 10-Now/progress.md. For a project, read 20-Projects/<name>/<name>.md.

# Before you finish
Update last-session.md and progress.md. A new decision goes to the project's decisions folder.

# Never
Write secrets or personal data into notes. Delete notes: propose a list and wait.
```

## `10-Now/last-session.md`

```markdown
# Last session: 2026-12-23
Project: [[salon-app]]   Tool: Claude Code
Did: SMS reminders are sent by a job every 15 minutes (`src/features/reminders/`).
Learned: 1sms.az rejects numbers without the country code.
Stopped at: the retry logic works, the message text in Russian is missing.
```

## `10-Now/progress.md`

```markdown
# Open work
## Salon app: SMS reminders
- [x] Job and table
- [ ] Russian text in `messages/ru.json`
- [ ] Do not send at night (22:00-09:00, Asia/Baku)
Next step: add the key `reminder.sms` to `messages/ru.json`, copy the shape from `az.json`.
Tried and failed: sending from a database trigger, it blocked bookings when the SMS service was slow.
```

## `20-Projects/<name>/<name>.md`

```markdown
---
type: project
status: active
updated: 2026-12-23
---
# Salon app
Online booking for beauty salons in Baku. Owners get fewer missed visits, clients book without calling.

## Now
40 salons use it. Focus this month: SMS reminders.
## Stack
Next.js, Supabase, Cloudflare R2, 1sms.az. Diagram: [[salon-app architecture]]
## Rules that matter
- A client's phone number is visible only to the salon they booked.
- Times are stored in UTC and shown in Asia/Baku.
## Decisions
- [[2026-12-10 SMS through 1sms.az]]
```

## `decisions/YYYY-MM-DD <ad>.md`

```markdown
---
type: decision
status: accepted
project: "[[salon-app]]"
---
# SMS through 1sms.az
**Decision.** Reminders go through 1sms.az, not Twilio.
**Why.** About 0.05-0.10 AZN per SMS against $0.41.
**Cost of this choice.** Only local numbers; the sender name must be registered.
**Look again if** we open in Georgia.
```

## `40-Me/writing-style.md`

```markdown
# My writing style
Good examples (copy the rhythm, not the words): paste 3 texts you are proud of.
I say: "Baxaq", "Qısası". I never say: "innovative", "unlock", "in today's fast world".
Posts: first line under 8 words, one idea, one question at the end.
```

Hazır qeydləri AI ilə doldurmaq üçün:

```text
Read this repository and my last 30 commits. Fill 20-Projects/<name>/<name>.md from the template.
Use only what the code shows. Mark guesses with "unverified". Ask me at most 5 questions about the parts code cannot show:
who it is for, why we chose this stack, and what matters this month.
```

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
