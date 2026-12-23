**Azərbaycanca** · [English](../../../en/01-system-design/08-security/README.md) · [Русский](../../../ru/01-system-design/08-security/README.md)

# Təhlükəsizlik

> İstifadəçinin məlumatını, pulunuzu və adınızı qoruyan vərdişlər.

AI işləyən kod yazır, amma təhlükəsiz kodu yalnız soruşanda yazır. Ən çox rast gəlinən boşluqlar sadədir: açar brauzerdə, icazə yoxlaması yalnız ekranda, RLS söndürülüb.

Bu bölmə müdafiə üçündür: nəyin necə sındığını bilin ki, öz layihənizi bağlaya biləsiniz. Yoxlamaları yalnız öz sisteminizdə edin.

```mermaid
flowchart LR
U[İstək] --> W[WAF / DDoS] --> T[TLS] --> A[Kimsən?] --> P[Nəyə icazən var?] --> V[Məlumat düzgündür?] --> D[(Database)]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [SQL inyeksiyası](sql-injection.md) | İstifadəçinin yazdığı mətnin bazaya əmr kimi keçməsi. |
| 2 | [XSS (saytda yad skript)](xss.md) | Hücumçunun yazdığı skriptin başqa istifadəçinin brauzerində işləməsi. |
| 3 | [SSRF (serverin aldadılması)](ssrf.md) | Serverinizi istifadəçinin verdiyi ünvana, o cümlədən daxili şəbəkəyə sorğu göndərməyə vadar etmək. |
| 4 | [CSRF (sizin adınızdan sorğu)](csrf.md) | Başqa saytın sizin açıq sessiyanızla sizin adınızdan əməliyyat göndərməsi. |
| 5 | [Açarların idarəsi](secrets-management.md) | API açarı, parol və tokenləri koddan kənarda, təhlükəsiz yerdə saxlamaq və vaxtaşırı dəyişmək. |
| 6 | [İcazələrin idarəsi (IAM)](iam.md) | Kimin (insan, xidmət, agent) nəyi edə biləcəyini müəyyən etmək. |
| 7 | [OAuth](oauth.md) | İstifadəçinin parolunu bilmədən, başqa xidmətin təsdiqi ilə giriş və ya məhdud icazə almaq. |
| 8 | [JWT və token yenilənməsi](jwt-rotation.md) | Qısa ömürlü giriş bileti və onu təhlükəsiz təzələmək qaydası. |
| 9 | [TLS və HTTPS](tls.md) | Brauzer və server arasındakı söhbəti şifrələyən və saytın həqiqi olduğunu təsdiqləyən protokol. |
| 10 | [Saxlanan məlumatın şifrələnməsi](encryption-at-rest.md) | Diskdə, bazada və backup-da duran məlumatı açarsız oxunmaz etmək. |
| 11 | [Ötürülən məlumatın şifrələnməsi](encryption-in-transit.md) | Məlumatın yolda, hər keçiddə şifrəli getməsi. |
| 12 | [WAF (veb tətbiq qalxanı)](waf.md) | Saytın qarşısında duran və şübhəli sorğuları içəri buraxmayan süzgəc. |
| 13 | [DDoS qorunması](ddos-protection.md) | Saytı saxta sorğularla boğmaq cəhdlərinə davam gətirmək. |
| 14 | [CORS](cors.md) | Brauzerə "hansı başqa saytlar bu API-nin cavabını oxuya bilər?" sualının cavabını vermək. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Şəkil ünvanı ilə daxili şəbəkəyə giriş

"Ünvandan şəkil yüklə" funksiyası daxili metadata ünvanını da açır və bulud açarları sızır. **Həll:** yalnız icazəli ünvanlar, daxili IP-lərin bağlanması.

### İmzasız token

Server tokenin içində yazılan alqoritmə inanır və `none` yazılmış saxta admin tokenini qəbul edir. **Həll:** alqoritmi serverdə sabit yazmaq.

### Hər sayta açıq API

CORS gələn ünvanı olduğu kimi geri yazır və kuki ilə birgə icazə verir. İstənilən sayt istifadəçi adından məlumat oxuyur. **Həll:** ünvanların dəqiq siyahısı.

## Azərbaycanca video

- ▶ [SQL Injection nədir? Necə baş verir? – Cyber-Tech #6](https://www.youtube.com/watch?v=GslflB0Z_jg) — Technote, 2:42

---

[Əsas səhifə](../../../README.md)
