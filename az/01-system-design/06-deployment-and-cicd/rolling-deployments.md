**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/rolling-deployments.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/rolling-deployments.md)

# Tədricən yeniləmə (Rolling deployments)

> Serverləri bir-bir yeniləmək ki, qalanları işləməyə davam etsin.

## Sadə izah

Təyyarənin mühərriklərini hamısı birdən yox, bir-bir yoxlayırlar. Hər an uçmağa kifayət qədər mühərrik işləyir.

## Necə işləyir

1. Yeni versiyalı bir nüsxə açılır və hazır olması gözlənilir.
2. Köhnələrdən biri trafikdən çıxarılır, işini bitirib söndürülür.
3. Bu, hamısı yenilənənə qədər təkrarlanır.
4. Bu müddətdə iki versiya eyni anda işləyir.

### Kod nümunəsi

```ts
// Finish current work before the server stops
process.on("SIGTERM", async () => {
  isReady = false;                                   // /readyz now returns 503
  await new Promise((r) => setTimeout(r, 5_000));    // time for the balancer to notice
  server.close(async () => {                         // no new requests, finish old ones
    await pool.end();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 25_000).unref(); // last resort
});
```

## Real ssenari

Hər yayımda 20–30 istifadəçi xəta görür. Səbəb: server söndürmə siqnalını (`SIGTERM`) alanda açıq sorğuları kəsir. Əvvəl hazır olmadığını bildirib, sonra cari işləri bitirib sönəndə xətalar sıfıra düşür.

## Nə vaxt lazımdır

- **Lazımdır:** ən azı 2 nüsxə var və iki versiya birlikdə yaşaya bilir
- **Hələ lazım deyil:** versiyalar uyğunsuzdur: mavi-yaşıl.

## AI burada nəyi səhv edir

- `SIGTERM` siqnalını emal etmir.
- Readiness yoxlaması olmadan yeni nüsxəyə dərhal trafik verir.
- Yeni ön tərəfin köhnə API-yə sorğu göndərə biləcəyini unudur.

## Yoxlama siyahısı

- [ ] Yayım zamanı xəta sayı sıfırdır
- [ ] Cari sorğular bitirilir
- [ ] İki versiya bir saat birlikdə işləyə bilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Rolling deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the update settings and shutdown code, and find requests, jobs and sockets cut during a release
2. PLAN (wait for my approval): choose how many instances change at once, readiness rules and shutdown time
3. TEST: release under constant load and expect zero failed requests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)
- ▶ [Стратегия Деплоя для Эффективной Разработки // Демо-занятие курса «DevOps практики и инструменты»](https://www.youtube.com/watch?v=-9AQUiC3ktQ) — OTUS IT Онлайн - образование, 1:04:59 (RU)

**Əlaqəli mövzular:** [Liveness və readiness yoxlamaları](../02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Mavi-yaşıl yayım](blue-green-deployments.md) · [Yük balanslaşdırma](../01-traffic-and-scalability/load-balancing.md)

---

← [Kanareyka yayımı](canary-releases.md) · [Yerləşdirmə və CI/CD](README.md) · [Geri qaytarma](rollbacks.md) →
