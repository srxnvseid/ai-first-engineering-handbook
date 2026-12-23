[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/backups.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/backups.md)

# Backups

> A copy of your data that lives elsewhere and can really be restored.

## In plain words

You copied your phone photos to a laptop. But if both are in the same bag and it is stolen, both are gone. The copy must be in another place.

## How it works

1. **The 3-2-1 rule:** 3 copies, 2 different places, 1 in another account.
2. A full copy once a day; point-in-time recovery (PITR) for important databases.
3. Copies are encrypted and kept for a set period.
4. From time to time one is restored into an empty database and checked.

### Code example

```bash
# Copy the database, encrypt it, send it to storage in another account
pg_dump --format=custom "$DATABASE_URL" \
  | age -r "$BACKUP_PUBLIC_KEY" \
  | rclone rcat "backup:db/$(date +%F).dump.age"

# The part everybody skips: prove that it can be restored
rclone cat "backup:db/$(date +%F).dump.age" | age -d -i key.txt > /tmp/test.dump
pg_restore --clean --if-exists --dbname "$TEST_DATABASE_URL" /tmp/test.dump
```

## Real scenario

Supabase's free plan has no automatic backups; the Pro plan makes daily ones and keeps them for 7 days. In a project on the free plan a wrong `DELETE` removes 6 months of records with no way back. A daily `pg_dump` would have made it a 5-minute job.

## When you need it

- **You need it:** from the first row you are not willing to lose
- **Not yet:** the data can be collected again from another source.

## What AI gets wrong here

- It writes a backup but never tests a restore. An empty file can go unnoticed for months.
- It copies only the database and forgets uploaded files.
- It puts the password in plain text in the script.

## Checklist

- [ ] You know the date of the last restore test
- [ ] Files are included
- [ ] A failed backup sends an alert

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Backups" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what is backed up, how often, where, for how long and who can delete it, including storage files and secrets
2. PLAN (wait for my approval): propose a schedule that follows 3-2-1 with encryption, retention and an alert on failure
3. TEST: restore the latest copy into an empty database and compare row counts of the main tables

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [PostgreSQL Backup & Point-In-Time Recovery](https://www.youtube.com/watch?v=Jvdtx-Smffo) — Scaling Postgres, 19:31 (EN)

**Related topics:** [Disaster recovery](disaster-recovery.md) · [Encryption at rest](../08-security/encryption-at-rest.md) · [Database migrations](../05-databases-and-data/database-migrations.md)

---

← [Disaster recovery](disaster-recovery.md) · [Reliability and resilience](README.md) · [Chaos engineering](chaos-engineering.md) →
