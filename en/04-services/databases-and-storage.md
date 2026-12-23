[Azərbaycanca](../../az/04-services/databases-and-storage.md) · **English** · [Русский](../../ru/04-services/databases-and-storage.md)

# Databases and file storage

> The answer for most projects: one Postgres database and one object store for files.

| Service | Best for | Free | Paid | Watch out |
| --- | --- | --- | --- | --- |
| [Supabase](https://supabase.com) | Web and mobile apps: Postgres + login + files + realtime | 2 projects, 500 MB, 50,000 MAU, 5 GB egress | $25: 8 GB, 100 000 MAU, 250 GB, 7 days of backups | A free project pauses after 1 idle week; no backups |
| [Neon](https://neon.com) | Postgres only, a database per branch | 100 projects, 1 GB each | $0.106/CU-h + $0.35/GB | A sleeping database wakes on the first query |
| [Firebase](https://firebase.google.com) | Mobile, push (FCM), offline | 1 GB, 50,000 reads and 20,000 writes a day | by usage | Each read is billed: list pages get expensive |
| [Convex](https://www.convex.dev) | Live-updating apps, TypeScript | 1M calls, 0.5 GB | $25/person | No SQL, hard to leave |
| [Cloudflare D1](https://developers.cloudflare.com/d1/) | Small SQLite for Workers | 5 GB, 5M rows read a day | in the $5 plan | Lacks Postgres features |
| [Upstash Redis](https://upstash.com) | Cache, rate limits, counters | 500,000 commands/mo | $0.20/100K | Not as a main database |

## Files

| Storage | Free | Storing | Download traffic |
| --- | --- | --- | --- |
| [Cloudflare R2](cloudflare-r2.md) | 10 GB | $0.015/GB → $0.0185 (2027) | **$0** |
| Supabase Storage | 1 GB | 100 GB in Pro | 250 GB in Pro |
| Google Cloud Storage | 5 GB (US) | by region | paid |

If images and video are downloaded a lot, R2 is almost always cheaper because egress is free.

> **Closing and archived.** InsForge's hosted service closes on 31 March 2027. The PocketBase repo was archived in October 2026: do not pick it for a new project.

## Do this on day one

- [ ] [RLS](../01-system-design/08-security/iam.md) is on for every table.
- [ ] The secret key (`service_role`) is only on the server.
- [ ] Changes go through [migration files](../01-system-design/05-databases-and-data/database-migrations.md).
- [ ] A [backup](../01-system-design/02-reliability-and-resilience/backups.md) was restored once as a test.

- ▶ [Supabase in 100 Seconds](https://www.youtube.com/watch?v=zBZgdTb-dns) — Fireship, 2:37 (EN)
- ▶ [Firebase in 100 Seconds](https://www.youtube.com/watch?v=vAoB4VbhRzM) — Fireship, 2:35 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
