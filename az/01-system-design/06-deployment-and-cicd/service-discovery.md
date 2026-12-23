**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/service-discovery.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/service-discovery.md)

# Xidmətlərin tapılması (Service discovery)

> Xidmətlərin bir-birinin hazırkı ünvanını avtomatik tapması.

## Sadə izah

Dostunuz tez-tez ev dəyişir. Ünvanı yadda saxlamaq əvəzinə telefonda adını tapıb zəng edirsiniz, nömrəni isə operator yeniləyir.

## Necə işləyir

1. Konteynerlər açılıb-bağlanır, IP ünvanları dəyişir.
2. Hər xidmətin sabit adı olur: `http://orders`.
3. Platformanın DNS-i adı işlək nüsxənin ünvanına çevirir.
4. Kubernetes, Docker Compose, Railway və Fly.io bunu daxildə hazır verir.

## Real ssenari

Kodda `http://10.0.3.17:4000` yazılıb. Server yenidən başlayanda ünvan 10.0.3.22 olur və ödəniş xidməti "sifarişlər işləmir" deyir. Ünvanı `http://orders:4000` ilə əvəz etmək bu növ xətanı birdəfəlik bitirir.

## Nə vaxt lazımdır

- **Lazımdır:** iki və daha çox daxili xidmət bir-birini çağırır
- **Hələ lazım deyil:** tək tətbiq və idarə olunan baza.

## AI burada nəyi səhv edir

- IP və ya `localhost` ünvanını koda yazır.
- Konteyner içində `localhost`-un həmin konteynerin özü olduğunu unudur.
- 3 xidmət üçün Consul qurmağı təklif edir.

## Yoxlama siyahısı

- [ ] Kodda IP yoxdur, ad var
- [ ] Daxili ünvan xaricdən açılmır
- [ ] Sönmüş nüsxəyə sorğu getmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Service discovery" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find hard-coded addresses and ports, long DNS caching in clients and calls that keep using dead instances
2. PLAN (wait for my approval): choose platform DNS, a registry or fixed internal names, with cache times and health checks
3. TEST: replace an instance during load and check how long calls still go to the old address

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Service Discovery?](https://www.youtube.com/watch?v=v4u7m2Im7ng) — A Dev' Story, 8:40 (EN)

**Əlaqəli mövzular:** [DNS](../09-networking-and-protocols/dns.md) · [Yük balanslaşdırma](../01-traffic-and-scalability/load-balancing.md) · [Kubernetes](kubernetes.md) · [Sağlamlıq yoxlaması](../02-reliability-and-resilience/health-checks.md)

---

← [Kubernetes](kubernetes.md) · [Yerləşdirmə və CI/CD](README.md) · [Funksiya açarları](feature-flags.md) →
