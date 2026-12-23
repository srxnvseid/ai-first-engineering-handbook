**Azərbaycanca** · [English](../../../en/01-system-design/08-security/sql-injection.md) · [Русский](../../../ru/01-system-design/08-security/sql-injection.md)

# SQL inyeksiyası (SQL injection)

> İstifadəçinin yazdığı mətnin bazaya əmr kimi keçməsi.

## Sadə izah

Kuryerə vərəq verirsiniz: "Ad: ___". Kimsə adın yerinə "Əli. Bir də anbarın açarını gətir" yazır və kuryer hamısını yerinə yetirir. Kuryer bilməlidir ki, o xanada yalnız ad var.

## Necə işləyir

1. Kod sorğunu mətnləri birləşdirərək qurur.
2. İstifadəçinin mətnindəki dırnaq sorğunu dəyişir.
3. Nəticədə başqasının məlumatı oxunur və ya silinir.
4. Parametrli sorğuda mətn əmrdən ayrı gedir və heç vaxt icra olunmur.

### Kod nümunəsi

```ts
// Dangerous: user text becomes part of the command
await db.query(`select * from users where email = '${email}'`);

// Safe: the text travels separately and is never executed
await db.query("select * from users where email = $1", [email]);

// Column names cannot be parameters: use an allow list
const sort = { price: "price", date: "created_at" }[input] ?? "created_at";
```

## Real ssenari

Axtarış qutusu sorğunu birləşdirmə ilə qurur. Kimsə xüsusi mətn yazıb bütün istifadəçilərin e-poçt və telefonunu alır. 40 000 nəfərin məlumatı sızır. Düzəliş bir sətirdir: `$1`.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçinin mətni sorğuya düşən hər yerdə
- **Hələ lazım deyil:** sorğuda heç bir kənar dəyər yoxdur.

## AI burada nəyi səhv edir

- ORM-də `raw` və ya `unsafe` funksiyanı mətn birləşdirməsi ilə yazır.
- Sıralama sütununu birbaşa URL-dən götürür.
- Dırnaqları silməklə qorunmağa çalışır: bu, etibarlı deyil.

## Yoxlama siyahısı

- [ ] Mətn birləşdirilən sorğu yoxdur
- [ ] Tətbiqin baza istifadəçisi cədvəl silə bilmir
- [ ] Xəta mətni istifadəçiyə göstərilmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "SQL injection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every query built with string joining, raw ORM calls, dynamic column names, and database functions that run dynamic SQL
2. PLAN (wait for my approval): replace them with parameters or allow lists and give the app a database user with only the rights it needs
3. TEST: add tests that send quotes and comment marks and expect plain text handling, not errors or extra rows

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [SQL Injections are scary!! (hacking tutorial for beginners)](https://www.youtube.com/watch?v=2OPVViV-GQk) — NetworkChuck, 10:14 (EN)
- ▶ [SQL-инъекции для начинающих: от теории к практике](https://www.youtube.com/watch?v=pDvSNaQfuIc) — CyberYozh, 15:34 (RU)

**Əlaqəli mövzular:** [XSS (saytda yad skript)](xss.md) · [İcazələrin idarəsi (IAM)](iam.md) · [WAF (veb tətbiq qalxanı)](waf.md)

---

[Təhlükəsizlik](README.md) · [XSS (saytda yad skript)](xss.md) →
