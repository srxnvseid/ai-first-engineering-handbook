**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/database-migrations.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/database-migrations.md)

# Baza miqrasiyaları (Database migrations)

> Bazanın quruluşunu versiyalı fayllarla, təhlükəsiz dəyişmək.

## Sadə izah

İşləyən mağazada rəfləri dəyişirsiniz. Mağazanı bağlamırsınız: yeni rəfi yanına qoyur, malı köçürür, sonra köhnəsini götürürsünüz.

## Necə işləyir

1. Hər dəyişiklik repo-da nömrəli SQL faylıdır, paneldə əl ilə edilmir.
2. **Genişlət:** yeni sütunu əlavə et.
3. **Köçür:** kod hər ikisinə yazsın, köhnə sətirləri hissə-hissə doldur.
4. **Daralt:** heç kim istifadə etməyəndə köhnəsini sil.
5. `lock_timeout` uzun gözləmənin saytı dayandırmasının qarşısını alır.

### Kod nümunəsi

```sql
-- Step 1 (deploy now): add, never rename or drop
set lock_timeout = '3s';                       -- give up instead of blocking everybody
alter table users add column full_name text;   -- nullable, instant

-- Step 2: fill old rows in small batches, repeat until 0 rows
update users set full_name = first_name || ' ' || last_name
where id in (select id from users where full_name is null limit 1000);

-- Step 3 (after all code uses full_name): remove the old columns in a later release
```

## Real ssenari

AI `name` sütununu `full_name` adlandırır və kodu dəyişir. Miqrasiya 1 saniyə çəkir, yeni kodun yayılması isə 3 dəqiqə. Həmin 3 dəqiqə köhnə kod olmayan sütunu axtarır və hər səhifə xəta verir.

## Nə vaxt lazımdır

- **Lazımdır:** canlı istifadəçisi olan hər bazada
- **Hələ lazım deyil:** yerli prototipdə: sıfırdan yaratmaq olar.

## AI burada nəyi səhv edir

- Sütunun adını bir addımda dəyişir və ya silir.
- Böyük cədvəli bir `UPDATE` ilə doldurur.
- Bazanı paneldən dəyişir, repo-da faylı qalmır.

## Yoxlama siyahısı

- [ ] Köhnə və yeni kod eyni bazada işləyə bilir
- [ ] Geri qaytarma faylı var
- [ ] Miqrasiyadan əvvəl backup götürülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Database migrations" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read pending migrations and mark locks, table rewrites, renames, drops and code that still uses the old shape
2. PLAN (wait for my approval): split each risky one into expand, migrate and contract steps with a rollback
3. TEST: run them on a production-sized copy while reads and writes continue, and record the longest lock

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How do software projects achieve zero downtime database migrations?](https://www.youtube.com/watch?v=cw5K2O4AHJc) — Web Dev Cody, 7:06 (EN)
- ▶ [Миграция БД больше 10Тб с DB2 на PostgreSQL без простоя БД / Дмитрий Погибенко (НИИ Восход)](https://www.youtube.com/watch?v=MGo5djFvXK4) — HighLoad Channel, 42:02 (RU)

**Əlaqəli mövzular:** [Sxem versiyaları](schema-versioning.md) · [Ehtiyat nüsxələr](../02-reliability-and-resilience/backups.md) · [Geri qaytarma](../06-deployment-and-cicd/rollbacks.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md)

---

← [Son nəticədə uyğunluq](eventual-consistency.md) · [Verilənlər bazası](README.md) · [Sxem versiyaları](schema-versioning.md) →
