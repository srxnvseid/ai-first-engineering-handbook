**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md)

# Liveness və readiness yoxlamaları (Liveness and readiness probes)

> Kubernetes-in iki sualı: "Proses yaşayır?" və "Hazırda iş görə bilir?"

## Sadə izah

Satıcı yerindədir, ürəyi döyünür (liveness), amma kassası hələ açılmayıb (readiness). Ona görə müştəri göndərmirsiniz, amma işdən də çıxarmırsınız.

## Necə işləyir

1. **Startup:** tətbiqin açılmasına vaxt verir.
2. **Liveness:** cavab yoxdursa, konteyner yenidən başladılır.
3. **Readiness:** cavab yoxdursa, yalnız trafik dayandırılır.
4. Ona görə bazanı yalnız readiness yoxlaya bilər, liveness isə heç vaxt.

### Kod nümunəsi

```yaml
startupProbe:            # gives a slow app up to 60 s to start
  httpGet: { path: /healthz, port: 3000 }
  periodSeconds: 5
  failureThreshold: 12
livenessProbe:           # failed: restart the container
  httpGet: { path: /healthz, port: 3000 }
  periodSeconds: 10
  failureThreshold: 3
readinessProbe:          # failed: stop sending traffic, do not restart
  httpGet: { path: /readyz, port: 3000 }
  periodSeconds: 5
  failureThreshold: 2
```

## Real ssenari

Java tətbiqi 40 saniyəyə açılır, liveness isə 30 saniyədə 3 dəfə uğursuz sayır. Konteyner heç vaxt açılmır, sonsuz yenidən başlayır (CrashLoopBackOff). `startupProbe` 60 saniyə verir və problem yox olur.

## Nə vaxt lazımdır

- **Lazımdır:** Kubernetes və ya onun kimi orkestrator işlədirsiniz
- **Hələ lazım deyil:** Vercel, Railway, Cloud Run: bir sağlamlıq ünvanı bəs edir.

## AI burada nəyi səhv edir

- Liveness-də bazanı yoxlayır: baza yavaşlayanda bütün podlar yenidən başlayır.
- İki yoxlama üçün eyni ünvanı istifadə edir.
- Açılış vaxtını ölçmədən həddi təxminən yazır.

## Yoxlama siyahısı

- [ ] Liveness heç bir xarici xidmətə toxunmur
- [ ] Yavaş açılan tətbiqdə startupProbe var
- [ ] Hədlər ölçülmüş açılış vaxtına əsaslanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Liveness and readiness probes" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the probe settings and the code behind each path, and list dependencies touched by liveness
2. PLAN (wait for my approval): propose separate startup, readiness and liveness paths with thresholds
3. TEST: slow the database for 60 seconds in staging and expect no restarts, only paused traffic

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Kubernetes Health Checks: Liveness vs. Readiness vs. Startup Probe](https://www.youtube.com/watch?v=fqfieWP1jY4) — Anton Putra, 2:35 (EN)
- ▶ [13 - Liveness и Readiness Probes в Kubernetes](https://www.youtube.com/watch?v=BgADHZ2JTUM) — BAKAVETS, 18:12 (RU)

**Əlaqəli mövzular:** [Sağlamlıq yoxlaması](health-checks.md) · [Kubernetes](../06-deployment-and-cicd/kubernetes.md) · [Tədricən yeniləmə](../06-deployment-and-cicd/rolling-deployments.md)

---

← [Sağlamlıq yoxlaması](health-checks.md) · [Etibarlılıq və dözümlülük](README.md) · [Ehtiyata keçid](failover.md) →
