**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/horizontal-scaling.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/horizontal-scaling.md)

# Üfüqi miqyaslama (Horizontal scaling)

> Bir güclü server əvəzinə eyni işi görən bir neçə server işlətmək.

## Sadə izah

Bir usta evi 10 günə təmir edir. Onu on dəfə sürətləndirə bilməzsiniz, amma 5 usta tuta bilərsiniz. Şərt budur ki, iş bölünə bilsin və hamı eyni plana baxsın.

## Necə işləyir

1. Serverlərin heç birində vacib məlumat saxlanmır (stateless), hamısı ortaq bazadan oxuyur.
2. Qarşıda load balancer durur.
3. Güc lazım olanda bir nüsxə də əlavə olunur.
4. Bir server sınsa, digərləri davam edir.

```mermaid
flowchart TB
subgraph S[Stateless]
A1[App 1]
A2[App 2]
A3[App 3]
end
S --> R[(Redis: sessiya)]
S --> D[(Postgres: məlumat)]
S --> F[(R2 / S3: fayllar)]
```

## Real ssenari

Çat tətbiqi bir serverdə 8 000 açıq bağlantı saxlayır və hədd budur. İkinci server əlavə edilir, amma A serverindəki istifadəçi B serverindəkinin mesajını görmür. Mesajlar Redis Pub/Sub ilə ötürüləndən sonra server sayı istədiyiniz qədər arta bilir.

## Nə vaxt lazımdır

- **Lazımdır:** bir serverin gücü bitir və ya onun çökməsi saytı dayandırmamalıdır
- **Hələ lazım deyil:** server CPU-nun 20%-ni işlədir: əvvəl yavaş sorğuları düzəldin.

## AI burada nəyi səhv edir

- Cron işini tətbiqin içində işə salır. 3 server olanda e-poçt 3 dəfə gedir.
- Hər serverin açılışında miqrasiya işlədir və onlar bir-birinə mane olur.
- Tətbiqi çoxaldır, tıxac isə bazadadır.

## Yoxlama siyahısı

- [ ] İki nüsxə ilə giriş, fayl yükləmə və bildiriş işləyir
- [ ] Planlı işlər yalnız bir yerdə işləyir
- [ ] Tıxacın tətbiqdə, yoxsa bazada olduğunu ölçmüsünüz

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Horizontal scaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find anything that breaks with two instances: memory sessions, local files, in-process timers, WebSocket rooms, startup migrations
2. PLAN (wait for my approval): decide where each piece of state moves and in which order
3. TEST: run two instances locally behind a proxy and walk through login, upload and a scheduled job

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [System Design BASICS: Horizontal vs. Vertical Scaling](https://www.youtube.com/watch?v=xpDnVSmNFX0) — Gaurav Sen, 7:56 (EN)
- ▶ [🚀Собираем масштабируемую архитектуру веб-приложения. Горизонтальное и вертикальное масштабирование](https://www.youtube.com/watch?v=kclYmb47LTg) — Диджитализируй!, 47:45 (RU)

**Əlaqəli mövzular:** [Şaquli miqyaslama](vertical-scaling.md) · [Yük balanslaşdırma](load-balancing.md) · [Oxuma replikaları](../05-databases-and-data/read-replicas.md) · [Şardinq](../05-databases-and-data/sharding.md)

---

← [Avtomatik miqyaslama](autoscaling.md) · [Trafik və miqyaslama](README.md) · [Şaquli miqyaslama](vertical-scaling.md) →
