**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/load-balancing.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/load-balancing.md)

# Yük balanslaşdırma (Load balancing)

> Gələn sorğuları bir neçə server arasında bölmək.

## Sadə izah

Supermarketdə beş kassa var. Girişdəki işçi hər yeni müştərini ən qısa növbəyə yönəldir, bağlı kassaya isə heç kimi göndərmir. Load balancer həmin işçidir.

## Necə işləyir

1. İstifadəçilər bir ünvana müraciət edir, bu ünvan balanslaşdırıcınındır.
2. O, sorğunu bir serverə verir: növbə ilə (round robin), ən az məşğul olana (least connections) və ya istifadəçinin kimliyinə görə (hash).
3. Hər bir neçə saniyədən bir serverlərin sağlamlığını yoxlayır və cavab verməyəni siyahıdan çıxarır.
4. L4 balanslaşdırıcı yalnız ünvan və porta, L7 isə URL və başlıqlara da baxır.

```mermaid
flowchart LR
U[İstifadəçilər] --> LB[Load balancer]
LB --> S1[Server 1 ✅]
LB --> S2[Server 2 ✅]
LB -. yoxlama uğursuz .-> S3[Server 3 ❌]
```

## Real ssenari

Kurs satan platformanın bir serveri var. Axşam 20:00-da canlı dərs başlayanda 3 000 tələbə girir və server donur. İkinci server və qarşısına balanslaşdırıcı qoyulur. İndi biri yenilənəndə və ya çökəndə digəri işləyir, tələbələr heç nə hiss etmir.

## Nə vaxt lazımdır

- **Lazımdır:** birdən çox serveriniz var və ya dayanmadan yeniləmə etmək istəyirsiniz
- **Hələ lazım deyil:** Vercel, Cloudflare Workers və ya Cloud Run istifadə edirsiniz: onlar bunu özləri edir.

## AI burada nəyi səhv edir

- Sessiyanı serverin yaddaşında saxlayır. İstifadəçi ikinci serverə düşəndə hesabdan çıxmış olur.
- Yüklənən faylları serverin diskinə yazır, digər server onu tapmır.
- Sağlamlıq yoxlaması əvəzinə sadəcə portun açıq olmasına baxır.

## Yoxlama siyahısı

- [ ] Hər server tək söndürüləndə sayt işləyir
- [ ] Sessiya və fayllar ortaq yerdədir (baza, Redis, R2/S3)
- [ ] Sağlamlıq yoxlaması real endpointə baxır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Load balancing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find state that lives on one server (sessions, uploads, in-memory queues), missing health checks and hard-coded server addresses
2. PLAN (wait for my approval): choose the balancing method, health check path, timeouts and where sessions move
3. TEST: stop one of two servers during load and expect no failed requests after the health check interval

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is a Load Balancer?](https://www.youtube.com/watch?v=sCR3SAVdyCc) — IBM Technology, 8:22 (EN)
- ▶ [Что такое балансировщик / Урок 30 / Уровни балансировки, алгоритмы балансровки](https://www.youtube.com/watch?v=tCvJW-IYZr8) — Лёша Маршал, 17:40 (RU)

**Əlaqəli mövzular:** [Üfüqi miqyaslama](horizontal-scaling.md) · [Sağlamlıq yoxlaması](../02-reliability-and-resilience/health-checks.md) · [Tərs proksi](reverse-proxies.md) · [Avtomatik miqyaslama](autoscaling.md)

---

← [Keşləmə](caching.md) · [Trafik və miqyaslama](README.md) · [Tərs proksi](reverse-proxies.md) →
