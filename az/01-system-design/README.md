**Azərbaycanca** · [English](../../en/01-system-design/README.md) · [Русский](../../ru/01-system-design/README.md)

# Sistem dizaynı

> 10 sahə, 110 dərs: tətbiq böyüyəndə nə sınır və onu necə qorumaq olar.

![Bir sorğunun yolu](../../assets/request-journey.az.svg)

| # | Sahə | Hansı suala cavab verir | Dərs |
| --- | --- | --- | --- |
| 1 | [Trafik və miqyaslama](01-traffic-and-scalability/README.md) | İstifadəçi sayı artanda tətbiqin yavaşlamaması və çökməməsi üçün lazım olan mövzular. | 12 |
| 2 | [Etibarlılıq və dözümlülük](02-reliability-and-resilience/README.md) | Bir hissə sınanda bütün sistemin dayanmaması üçün lazım olan qaydalar. | 12 |
| 3 | [Mesajlaşma və asinxron iş](03-messaging-and-async/README.md) | İstifadəçini gözlətmədən ağır işi arxa planda görmək və xidmətlər arasında xəbər ötürmək. | 11 |
| 4 | [Paralellik və yaddaş](04-concurrency-and-memory/README.md) | Eyni anda baş verən işlərin bir-birini pozmaması və yaddaşın dolmaması. | 9 |
| 5 | [Verilənlər bazası](05-databases-and-data/README.md) | Məlumatı sürətli oxumaq, itirməmək və cədvəlləri dayanmadan dəyişmək. | 11 |
| 6 | [Yerləşdirmə və CI/CD](06-deployment-and-cicd/README.md) | Kodu istifadəçiyə təhlükəsiz çatdırmaq və səhv olanda dəqiqələr içində geri qaytarmaq. | 14 |
| 7 | [Müşahidə və istismar](07-observability-and-operations/README.md) | Canlı sistemdə nə baş verdiyini görmək və problemə sakit, qaydalı cavab vermək. | 12 |
| 8 | [Təhlükəsizlik](08-security/README.md) | İstifadəçinin məlumatını, pulunuzu və adınızı qoruyan vərdişlər. | 14 |
| 9 | [Şəbəkə və protokollar](09-networking-and-protocols/README.md) | Məlumatın yolda necə getdiyi, niyə gecikdiyi və sistemlərin bir-birini necə başa düşdüyü. | 12 |
| 10 | [Xərc və serverless](10-cost-and-serverless/README.md) | Buludda nəyə pul getdiyini bilmək və serverless-in sərhədlərini tanımaq. | 3 |

## Haradan başlamalı?

Hamısını sıra ilə oxumaq lazım deyil. Əvvəlcə hər tətbiqə lazım olan 12 dərs:

1. [İndekslər](05-databases-and-data/database-indexing.md) · [Miqrasiyalar](05-databases-and-data/database-migrations.md) · [Ehtiyat nüsxələr](02-reliability-and-resilience/backups.md)
2. [Secrets](08-security/secrets-management.md) · [SQL injection](08-security/sql-injection.md) · [Rate limiting](01-traffic-and-scalability/rate-limiting.md)
3. [Vaxt limiti](02-reliability-and-resilience/timeouts.md) · [Təkrar cəhd](02-reliability-and-resilience/retries.md) · [İdempotentlik](02-reliability-and-resilience/idempotency.md)
4. [Loglar](07-observability-and-operations/logging.md) · [Geri qaytarma](06-deployment-and-cicd/rollbacks.md) · [Yarış vəziyyəti](04-concurrency-and-memory/race-conditions.md)

## Bütün layihə üçün audit promptu

```text
Act as a senior engineer who joins this project today. Change nothing.
Read the code and answer for each area: traffic, reliability, messaging, concurrency, data, deployment,
observability, security, networking, cost.
Give a table: area, current state in one line, the biggest risk, proof (file:line), effort (S/M/L).
Then list the 5 fixes to do first, ordered by (damage x probability) / effort, and say what can wait until 10x more users.
Write "not found" where you have no proof. Reply in Azerbaijani.
```

- ▶ [System Design Concepts Course and Interview Prep](https://www.youtube.com/watch?v=F2FmTdLtb_4) — freeCodeCamp.org, 53:38 (EN)
- ▶ [Первая часть гайда по System Design (все IT направления) / Пройти интервью на Middle+](https://www.youtube.com/watch?v=PgC7LzIG29k) — Антон Назаров I Осознанная Меркантильность, 1:25:05 (RU)
- ▶ [Bulud Texnologiyası Nədir ? (What is cloud computing ?) ⚙️](https://www.youtube.com/watch?v=rdkW_t4dGE8) — Technomen, 4:54 (AZ)
- ▶ [SQL Injection nədir? Necə baş verir? – Cyber-Tech #6](https://www.youtube.com/watch?v=GslflB0Z_jg) — Technote, 2:42 (AZ)
- ▶ [Yeni başlayanlar üçün SQL Azərbaycan dilində 40 dəqiqədə!](https://www.youtube.com/watch?v=M5tQtM7j_kw) — DataRuf, 36:18 (AZ)

---

[Əsas səhifə](../../README.md)
