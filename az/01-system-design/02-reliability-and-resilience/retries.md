**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/retries.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/retries.md)

# Təkrar cəhdlər (Retries)

> Müvəqqəti xətadan sonra sorğunu yenidən göndərmək.

## Sadə izah

Dostunuza zəng edirsiniz, məşğuldur. Bir dəqiqədən sonra yenə yığırsınız. Amma "belə nömrə yoxdur" deyilirsə, yüz dəfə də yığsanız, xeyri yoxdur.

## Necə işləyir

1. Xətanın növünə baxılır: timeout, `429`, `5xx` müvəqqəti ola bilər; `400`, `401`, `404` isə təkrarla düzəlmir.
2. Hər cəhd arasında fasilə artır.
3. Cəhd sayı məhduddur, adətən 3.
4. Yazma əməliyyatı təkrar olunursa, idempotent olmalıdır.

```mermaid
flowchart LR
A[Xəta] --> Q{ Müvəqqətidir? }
Q -->|timeout, 429, 5xx| R[Gözlə və təkrar et]
Q -->|400, 401, 404| S[Dayan]
```

## Real ssenari

Sifariş e-poçtu göndərən API gündə bir neçə dəfə 1 saniyəlik `503` verir. Təkrar olmayanda gündə 30 müştəri qəbz almır. 1, 2 və 4 saniyə fasilə ilə üç cəhd bu rəqəmi sıfıra endirir.

## Nə vaxt lazımdır

- **Lazımdır:** şəbəkə üzərindən oxuma və ya idempotent yazma edirsiniz
- **Hələ lazım deyil:** əməliyyat ikinci dəfə zərərlidir və idempotentlik açarı yoxdur.

## AI burada nəyi səhv edir

- Hər xətanı, hətta səhv parolu da təkrar edir.
- SDK, xidmət və növbə səviyyəsində ayrıca 3 cəhd qoyur: 3 × 3 × 3 = 27 sorğu.
- `Retry-After` başlığını oxumur.

## Yoxlama siyahısı

- [ ] Yalnız müvəqqəti xətalar təkrar olunur
- [ ] Təkrar yalnız bir qatda edilir
- [ ] Son cəhd də uğursuzdursa, tapşırıq itmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Retries" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find calls that never retry, retry forever, retry on 4xx, or retry in several layers at once
2. PLAN (wait for my approval): choose which errors to retry, how many times and in which single layer
3. TEST: return two 503 answers then a 200 and expect success with exactly three calls, and one call only for a 400

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Retry Strategies: Exponential Backoff & Jitter Explained](https://www.youtube.com/watch?v=NByH-cau97A) — CodeLucky, 4:28 (EN)
- ▶ [😱 ПОСТАВИЛИ НА КОЛЕНИ... СЕРВЕР! Как Resilience4j Retry спасает от лавины запросов?](https://www.youtube.com/watch?v=FKwJes7RQPk) — Java полегче!, 11:29 (RU)

**Əlaqəli mövzular:** [Artan fasilə](exponential-backoff.md) · [İdempotentlik](idempotency.md) · [Dövrə açarı](circuit-breakers.md) · [Uğursuz mesajlar növbəsi](../03-messaging-and-async/dead-letter-queues.md)

---

← [Vaxt limiti](timeouts.md) · [Etibarlılıq və dözümlülük](README.md) · [Artan fasilə](exponential-backoff.md) →
