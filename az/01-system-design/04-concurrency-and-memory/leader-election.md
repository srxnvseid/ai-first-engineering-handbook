**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/leader-election.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/leader-election.md)

# Lider seçimi (Leader election)

> Bir neçə eyni server arasından işi idarə edən birini seçmək və o sönəndə yenisini seçmək.

## Sadə izah

Sinifdə nümayəndə seçilir. O xəstələnəndə yenidən səs verilir. Qalib olmaq üçün yarıdan çox səs lazımdır, ona görə iki nümayəndə ola bilməz.

## Necə işləyir

1. Lider vaxtaşırı "buradayam" siqnalı göndərir.
2. Siqnal kəsiləndə qalanlar səs verir.
3. Çoxluq (3-dən 2, 5-dən 3) toplayan yeni lider olur.
4. Buna görə serverlərin sayı adətən tək olur. Raft alqoritmi və etcd, Consul bu işi hazır görür.

```mermaid
flowchart TB
L[Node A: lider] -->|heartbeat| B[Node B] & C[Node C]
L -. susdu .-> V{ Səsvermə: 3-dən 2 }
V --> N[Node B: yeni lider]
```

## Real ssenari

3 nüsxəli xidmətdə yalnız biri qiymətləri birjadan oxumalıdır. Komanda `if (server === 1)` yazır. 1-ci server sönəndə qiymətlər donur. Kubernetes `Lease` obyekti ilə 15 saniyə ərzində başqa nüsxə işi götürür.

## Nə vaxt lazımdır

- **Lazımdır:** yalnız bir aktiv nüsxə olmalıdır və fasilə qısa olmalıdır
- **Hələ lazım deyil:** idarə olunan növbə və ya cron bu işi görür.

## AI burada nəyi səhv edir

- Özü seçim alqoritmi yazmağa başlayır.
- 2 serverlə çoxluq qurur: biri itəndə çoxluq yoxdur.
- Köhnə liderin hələ işlədiyi anı nəzərə almır.

## Yoxlama siyahısı

- [ ] Hazır həll istifadə olunur (Lease, etcd, advisory lock)
- [ ] Köhnə lider öz səlahiyyətini itirdiyini bilir
- [ ] Keçid vaxtı ölçülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Leader election" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find components that assume a single active instance and how that is guaranteed
2. PLAN (wait for my approval): choose a managed option (Kubernetes Lease, Postgres advisory lock, managed queue) before any custom algorithm
3. TEST: cut the leader off the network and check that only one leader acts and how long the gap is

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Distributed Consensus - Raft Leader Election – Systems Design Interview 0 to 1 with Ex-Google SWE](https://www.youtube.com/watch?v=Al2JNJBGG30) — Jordan has no life, 8:37 (EN)
- ▶ [Как при помощи бумаги, карандаша и алгоритма Raft достичь консенсуса / Ярослав Дынников (Picodata)](https://www.youtube.com/watch?v=Wj-Y1pdNiDw) — HighLoad Channel, 1:26:39 (RU)

**Əlaqəli mövzular:** [Paylanmış kilidlər](distributed-locks.md) · [Şəbəkə bölünməsi](../09-networking-and-protocols/network-partitions.md) · [Ehtiyata keçid](../02-reliability-and-resilience/failover.md)

---

← [Paylanmış kilidlər](distributed-locks.md) · [Paralellik və yaddaş](README.md)
