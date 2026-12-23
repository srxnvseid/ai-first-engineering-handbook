**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/backups.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/backups.md)

# Ehtiyat nüsxələr (Backups)

> Məlumatın ayrı yerdə saxlanan və geri qaytarıla bilən surəti.

## Sadə izah

Telefonun şəkillərini kompüterə köçürmüsünüz. Amma telefon da, kompüter də eyni çantadadırsa, çanta oğurlananda ikisi də gedir. Surət ayrı yerdə olmalıdır.

## Necə işləyir

1. **3-2-1 qaydası:** 3 surət, 2 fərqli yer, 1-i başqa hesabda.
2. Tam surət gündə bir dəfə, vacib bazada dəqiqəlik bərpa (PITR).
3. Surət şifrələnir və müəyyən müddət saxlanır.
4. Vaxtaşırı boş bazaya bərpa edilib yoxlanır.

### Kod nümunəsi

```bash
# Copy the database, encrypt it, send it to storage in another account
pg_dump --format=custom "$DATABASE_URL" \
  | age -r "$BACKUP_PUBLIC_KEY" \
  | rclone rcat "backup:db/$(date +%F).dump.age"

# The part everybody skips: prove that it can be restored
rclone cat "backup:db/$(date +%F).dump.age" | age -d -i key.txt > /tmp/test.dump
pg_restore --clean --if-exists --dbname "$TEST_DATABASE_URL" /tmp/test.dump
```

## Real ssenari

Supabase-in pulsuz planında avtomatik backup yoxdur, Pro planda isə gündəlikdir və 7 gün saxlanır. Pulsuz planda işləyən layihədə səhv `DELETE` 6 aylıq qeydləri silir və onları qaytarmaq mümkün olmur. Gündəlik `pg_dump` bunu 5 dəqiqəlik işə çevirərdi.

## Nə vaxt lazımdır

- **Lazımdır:** itirməyə razı olmadığınız ilk sətir yaranan andan
- **Hələ lazım deyil:** məlumat başqa mənbədən yenidən yığıla bilir.

## AI burada nəyi səhv edir

- Backup yazır, bərpanı heç sınamır. Boş fayl aylarla gedə bilər.
- Yalnız bazanı götürür, yüklənmiş faylları unudur.
- Backup skriptinə parolu açıq yazır.

## Yoxlama siyahısı

- [ ] Son bərpa sınağının tarixi var
- [ ] Fayllar da daxildir
- [ ] Backup alınmasa, bildiriş gəlir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Backups" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what is backed up, how often, where, for how long and who can delete it, including storage files and secrets
2. PLAN (wait for my approval): propose a schedule that follows 3-2-1 with encryption, retention and an alert on failure
3. TEST: restore the latest copy into an empty database and compare row counts of the main tables

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [PostgreSQL Backup & Point-In-Time Recovery](https://www.youtube.com/watch?v=Jvdtx-Smffo) — Scaling Postgres, 19:31 (EN)
- ▶ [Резервное копирование и восстановление PostgreSQL — Антон Дорошкевич, PGConf.Russia 2023](https://www.youtube.com/watch?v=O1kfUqRrzjg) — Postgres Professional, 57:06 (RU)

**Əlaqəli mövzular:** [Fəlakətdən bərpa](disaster-recovery.md) · [Saxlanan məlumatın şifrələnməsi](../08-security/encryption-at-rest.md) · [Baza miqrasiyaları](../05-databases-and-data/database-migrations.md)

---

← [Fəlakətdən bərpa](disaster-recovery.md) · [Etibarlılıq və dözümlülük](README.md) · [Xaos mühəndisliyi](chaos-engineering.md) →
