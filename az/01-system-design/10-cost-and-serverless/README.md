**Azərbaycanca** · [English](../../../en/01-system-design/10-cost-and-serverless/README.md) · [Русский](../../../ru/01-system-design/10-cost-and-serverless/README.md)

# Xərc və serverless

> Buludda nəyə pul getdiyini bilmək və serverless-in sərhədlərini tanımaq.

Serverless-də server yoxdur ki, çöksün, amma hesab var ki, böyüsün. Səhv kod serveri deyil, büdcəni bitirir.

Üç qayda kifayətdir: hər xidmətdə xərc limiti və bildiriş, ayda bir dəfə fakturaya baxmaq, daimi yük olanda sabit qiymətli variantı hesablamaq. Real qiymətlər [xidmətlər cədvəlindədir](../../04-services/README.md).

```mermaid
flowchart LR
U[Az istifadə] --> S[Serverless: ~0 $]
H[Daim yüksək yük] --> V[Sabit server: sabit qiymət]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Xərcin azaldılması](cost-optimization.md) | Eyni işi daha az pula, keyfiyyəti itirmədən görmək. |
| 2 | [Soyuq başlanğıc](cold-starts.md) | Uzun müddət istifadə olunmayan funksiyanın ilk sorğuda yavaş açılması. |
| 3 | [Serverless limitləri](serverless-limits.md) | Serverless funksiyanın vaxt, yaddaş, ölçü və bağlantı həddləri. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Özünü çağıran funksiya

Funksiya şəkli kiçildib eyni qovluğa yazır, yeni fayl funksiyanı yenidən işə salır. Bir həftəsonuna 34 000 dollar. **Həll:** ayrı qovluq və eyni anda işləyən nüsxələrə hədd.

### Görünməyən trafik vergisi

Serverlər daxili faylları NAT şlüzü üzərindən yükləyir, ayda minlərlə dollar gedir. **Həll:** daxili endpoint.

### Yavaş açılan ödəniş

Gecə ilk müştəri 6 saniyə gözləyir və gedir. **Həll:** kiçik paket və bir isti nüsxə.

## Azərbaycanca video

- ▶ [Bulud Texnologiyası Nədir ? (What is cloud computing ?) ⚙️](https://www.youtube.com/watch?v=rdkW_t4dGE8) — Technomen, 4:54

---

[Əsas səhifə](../../../README.md)
