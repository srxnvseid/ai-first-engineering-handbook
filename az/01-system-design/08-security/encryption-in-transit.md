**Azərbaycanca** · [English](../../../en/01-system-design/08-security/encryption-in-transit.md) · [Русский](../../../ru/01-system-design/08-security/encryption-in-transit.md)

# Ötürülən məlumatın şifrələnməsi (Encryption in transit)

> Məlumatın yolda, hər keçiddə şifrəli getməsi.

## Sadə izah

Pulu zirehli maşınla banka aparırsınız, sonra bankın arxa qapısından adi torbada keçirirsiniz. Zəncir ən zəif halqası qədər möhkəmdir.

## Necə işləyir

1. Yol hissələrə bölünür: brauzer → CDN → server → baza → xarici API.
2. Hər hissədə TLS olmalıdır.
3. Bazaya qoşulmada `sslmode=verify-full` serverin kimliyini də yoxlayır.
4. Webhook üçün həm HTTPS, həm imza lazımdır.

## Real ssenari

Sayt HTTPS-dir, amma server bazaya internet üzərindən şifrəsiz qoşulur. Kafe Wi-Fi-ında işləyən proqramçının trafikində baza parolu açıq görünür. Bağlantı sətrində bir parametr bunu bağlayır.

## Nə vaxt lazımdır

- **Lazımdır:** məlumat bir maşından çıxan kimi
- **Hələ lazım deyil:** eyni serverin daxilində, xaricə bağlı soket.

## AI burada nəyi səhv edir

- "Daxili şəbəkədir" deyə şifrələməni söndürür.
- `sslmode=require` yazıb serverin kimliyinin yoxlanmadığını demir.
- Tokeni URL-də göndərir: o, loglarda qalır.

## Yoxlama siyahısı

- [ ] Yolun hər hissəsi yoxlanılıb
- [ ] Baza şifrəsiz bağlantını rədd edir
- [ ] Həssas məlumat URL-də getmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Encryption in transit" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): draw every hop data takes (browser, CDN, app, database, queue, outside APIs, backups) and mark hops without encryption or certificate checks
2. PLAN (wait for my approval): propose TLS for each and the order to turn it on
3. TEST: refuse plain connections in staging and check that all parts still work

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — ByteByteGo, 5:54 (EN)
- ▶ [КАК РАБОТАЕТ ШИФРОВАНИЕ? С НУЛЯ ЗА ЧАС](https://www.youtube.com/watch?v=qgofSZFTuVc) — Alek OS, 57:04 (RU)

**Əlaqəli mövzular:** [TLS və HTTPS](tls.md) · [Saxlanan məlumatın şifrələnməsi](encryption-at-rest.md) · [Açarların idarəsi](secrets-management.md)

---

← [Saxlanan məlumatın şifrələnməsi](encryption-at-rest.md) · [Təhlükəsizlik](README.md) · [WAF (veb tətbiq qalxanı)](waf.md) →
