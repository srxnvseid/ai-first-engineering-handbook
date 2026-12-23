**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/circuit-breakers.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/circuit-breakers.md)

# Dövrə açarı (Circuit breakers)

> İşləməyən xidmətə müraciəti müvəqqəti dayandırıb dərhal ehtiyat cavab vermək.

## Sadə izah

Evdəki elektrik avtomatı kimi: qısaqapanma olanda dövrəni açır ki, ev yanmasın. Bir azdan yoxlayırsınız: problem həll olunubsa, yenidən qoşursunuz.

## Necə işləyir

1. **Bağlı:** hər şey normaldır, sorğular keçir.
2. **Açıq:** ardıcıl xətalar həddi keçib. Sorğu göndərilmir, dərhal ehtiyat cavab qaytarılır.
3. **Yarıaçıq:** bir az sonra bir sınaq sorğusu buraxılır. Uğurludursa, dövrə bağlanır.

```mermaid
stateDiagram-v2
Closed --> Open: 5 ardıcıl xəta
Open --> HalfOpen: 30 saniyə sonra
HalfOpen --> Closed: sınaq uğurludur
HalfOpen --> Open: sınaq uğursuzdur
```

## Real ssenari

AI köməkçiniz bir model təminatçısından asılıdır. O dayanır və hər sorğu 60 saniyə gözləyir. 200 istifadəçi 200 açıq bağlantı tutur, saytın qalan hissəsi də donur. Circuit breaker 5 xətadan sonra açılır: sorğular dərhal başqa modelə keçir, bir dəqiqədən bir əsas model yoxlanılır.

## Nə vaxt lazımdır

- **Lazımdır:** ödəniş, AI, SMS kimi xarici xidmətlərə çox müraciət edirsiniz
- **Hələ lazım deyil:** gündə bir neçə xarici sorğu var: timeout və bir təkrar bəs edir.

## AI burada nəyi səhv edir

- Açılmış dövrə üçün ehtiyat cavab yazmır, istifadəçi sadəcə "500" görür.
- 400 tipli xətaları (istifadəçinin səhvi) da sayır və işlək xidməti söndürür.
- Vəziyyəti hər serverdə ayrıca saxladığını demir.

## Yoxlama siyahısı

- [ ] Hər xarici xidmət üçün ehtiyat cavab var
- [ ] Yalnız timeout və 5xx sayılır
- [ ] Dövrə açılanda bildiriş gəlir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Circuit breakers" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every outside dependency (payments, AI, SMS, email) and what the user sees when each one fails or hangs
2. PLAN (wait for my approval): choose the error threshold, open time and fallback per dependency
3. TEST: block one dependency on purpose and expect a fast fallback, then restore it and expect automatic recovery

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [11 Understanding the circuit breaker pattern - Spring Boot Microservices Level 2](https://www.youtube.com/watch?v=mJ8JSach2P4) — Java Brains, 7:12 (EN)
- ▶ [Микросервисы падают? Нужен Circuit Breaker](https://www.youtube.com/watch?v=r0bTFRZS6n8) — balun.courses, 28:48 (RU)

**Əlaqəli mövzular:** [Vaxt limiti](timeouts.md) · [Təkrar cəhdlər](retries.md) · [Ehtiyata keçid](failover.md) · [Model seçimi və yönləndirmə](../../03-ai-systems/model-routing.md)

---

[Etibarlılıq və dözümlülük](README.md) · [Vaxt limiti](timeouts.md) →
