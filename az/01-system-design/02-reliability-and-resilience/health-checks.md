**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/health-checks.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/health-checks.md)

# Sağlamlıq yoxlaması (Health checks)

> Xidmətin işlədiyini bildirən kiçik ünvan və onu müntəzəm yoxlayan sistem.

## Sadə izah

Həkim nəbzi yoxlayır: bir neçə saniyə çəkir, amma vacib şeyi deyir. Tam müayinə isə başqa işdir və hər dəqiqə edilmir.

## Necə işləyir

1. `/healthz` prosesin cavab verdiyini göstərir.
2. `/readyz` bazaya qoşulub trafik qəbul edə bildiyini göstərir.
3. Load balancer və ya monitorinq onu 10–60 saniyədən bir çağırır.
4. Bir neçə ardıcıl uğursuzluqdan sonra server siyahıdan çıxarılır və ya bildiriş gedir.

### Kod nümunəsi

```ts
// /healthz: is this process able to answer at all?
app.get("/healthz", (_req, res) => res.send("ok"));

// /readyz: may it receive traffic right now?
app.get("/readyz", async (_req, res) => {
  const db = await ping(pool, { timeoutMs: 1000 }).catch(() => false);
  res.status(db ? 200 : 503).json({ db });
});
```

## Real ssenari

Sayt gecə 02:00-da dayanır, siz səhər 09:00-da müştəridən eşidirsiniz: 7 saat satış yoxdur. Better Stack və ya UptimeRobot-un pulsuz planı ünvanı bir neçə dəqiqədən bir yoxlayır və 02:05-də telefonunuza zəng və ya mesaj gəlir.

## Nə vaxt lazımdır

- **Lazımdır:** internetə çıxan hər layihədə ilk gündən
- **Hələ lazım deyil:** yalnız öz kompüterinizdə işləyən skriptdə.

## AI burada nəyi səhv edir

- Heç nəyi yoxlamadan həmişə `200` qaytarır.
- Yoxlamanın içində ödəniş və AI API-lərini çağırır: onlar yavaşlayanda öz serveriniz "xəstə" sayılır.
- Cavabda versiya, ünvan və ya açar məlumatı göstərir.

## Yoxlama siyahısı

- [ ] Xaricdən izləyən uptime monitoru var
- [ ] Yoxlama 1 saniyədən tez cavab verir
- [ ] Cavabda daxili məlumat yoxdur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Health checks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find health endpoints that always return 200, call slow outside services, or leak versions and settings
2. PLAN (wait for my approval): propose one light check and one readiness check with short timeouts, plus an outside uptime monitor
3. TEST: stop the database and check which endpoint changes and how soon you are alerted

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Kubernetes Health Checks: Liveness vs. Readiness vs. Startup Probe](https://www.youtube.com/watch?v=fqfieWP1jY4) — Anton Putra, 2:35 (EN)
- ▶ [Как защитить свой сервис от падений? Health Check в Kubernetes и не только!](https://www.youtube.com/watch?v=ak_KBf74jb0) — Слёрм, 14:45 (RU)

**Əlaqəli mövzular:** [Liveness və readiness yoxlamaları](liveness-and-readiness-probes.md) · [Yük balanslaşdırma](../01-traffic-and-scalability/load-balancing.md) · [Monitorinq](../07-observability-and-operations/monitoring.md) · [Bildirişlər](../07-observability-and-operations/alerting.md)

---

← [İdempotentlik](idempotency.md) · [Etibarlılıq və dözümlülük](README.md) · [Liveness və readiness yoxlamaları](liveness-and-readiness-probes.md) →
