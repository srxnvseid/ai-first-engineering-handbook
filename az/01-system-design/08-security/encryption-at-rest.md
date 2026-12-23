**Azərbaycanca** · [English](../../../en/01-system-design/08-security/encryption-at-rest.md) · [Русский](../../../ru/01-system-design/08-security/encryption-at-rest.md)

# Saxlanan məlumatın şifrələnməsi (Encryption at rest)

> Diskdə, bazada və backup-da duran məlumatı açarsız oxunmaz etmək.

## Sadə izah

Gündəliyi seyfə qoyursunuz. Kimsə evə girsə də, seyfin açarı olmadan oxuya bilmir. Amma açarı seyfin üstündə saxlasanız, mənası yoxdur.

## Necə işləyir

1. Bulud bazaları diski avtomatik şifrələyir: bu, oğurlanan diskdən qoruyur.
2. Çox həssas sahələr (şəxsiyyət nömrəsi, token) tətbiqdə ayrıca açarla şifrələnir.
3. Parollar şifrələnmir, geri qaytarılmayan şəkildə hash edilir (Argon2id, bcrypt).
4. Açar məlumatdan ayrı yerdə saxlanır.

## Real ssenari

Proqramçının noutbuku oğurlanır, içində canlı bazanın dump faylı var. Disk şifrələnməyib: 12 000 müştərinin məlumatı gedir. BitLocker və ya FileVault yandırılsaydı və dump şifrəli olsaydı, itki yalnız noutbuk olardı.

## Nə vaxt lazımdır

- **Lazımdır:** şəxsi, maliyyə və ya sağlamlıq məlumatı saxlayırsınız
- **Hələ lazım deyil:** açıq məlumat, məsələn məqalələr.

## AI burada nəyi səhv edir

- Parolu şifrələyir (geri açıla bilər) və ya MD5 ilə hash edir.
- Açarı eyni bazada saxlayır.
- Disk şifrələməsinin SQL inyeksiyasından qoruduğunu düşünür.

## Yoxlama siyahısı

- [ ] Parollar Argon2id və ya bcrypt ilədir
- [ ] Backup-lar da şifrəlidir
- [ ] Lazımsız həssas məlumat ümumiyyətlə saxlanmır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Encryption at rest" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list where sensitive data is stored (tables, files, backups, logs, laptops, exports) and what protects it
2. PLAN (wait for my approval): decide what needs only disk encryption, what needs field encryption with separate keys, what should be hashed and what should not be stored at all
3. TEST: open a raw copy of the database and check that sensitive fields are unreadable, then test key rotation

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [🔒 Data Encryption for Beginners: At Rest & In Transit Explained!](https://www.youtube.com/watch?v=3p8Q4vXe568) — CodeLucky, 4:34 (EN)
- ▶ [КАК РАБОТАЕТ ШИФРОВАНИЕ? С НУЛЯ ЗА ЧАС](https://www.youtube.com/watch?v=qgofSZFTuVc) — Alek OS, 57:04 (RU)

**Əlaqəli mövzular:** [Ötürülən məlumatın şifrələnməsi](encryption-in-transit.md) · [Açarların idarəsi](secrets-management.md) · [Ehtiyat nüsxələr](../02-reliability-and-resilience/backups.md)

---

← [TLS və HTTPS](tls.md) · [Təhlükəsizlik](README.md) · [Ötürülən məlumatın şifrələnməsi](encryption-in-transit.md) →
