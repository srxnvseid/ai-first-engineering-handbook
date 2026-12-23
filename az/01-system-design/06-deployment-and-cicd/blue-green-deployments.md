**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/blue-green-deployments.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/blue-green-deployments.md)

# Mavi-yaşıl yayım (Blue-green deployments)

> İki eyni mühit saxlamaq, yenisini hazırlayıb trafiki bir anda ona keçirmək.

## Sadə izah

Teatrda iki səhnə var. Tamaşa birincidə gedir, ikincidə yeni dekorasiya qurulur. Hazır olanda işıq ikinciyə keçir. Dekorasiya yıxılsa, işıq dərhal geri qayıdır.

## Necə işləyir

1. Mavi canlıdır, yaşıla yeni versiya qoyulur.
2. Yaşıl real mühitdə yoxlanır və isidilir.
3. Trafik bir keçidlə yaşıla yönəlir.
4. Mavi bir müddət hazır saxlanır ki, geri qayıtmaq saniyələr çəksin.

```mermaid
flowchart LR
U[İstifadəçilər] --> R{Router}
R -->|100%| B[Blue v1]
R -.->|hazır olanda| G[Green v2]
B & G --> D[(Database)]
```

## Real ssenari

Vercel-də hər yayım yeni ünvandır, domen isə sadəcə ona yönəldilir. Səhv çıxanda "Instant Rollback" köhnə yayıma saniyələrə qaytarır. Bu, hazır mavi-yaşıl modeldir. Əsas şərt: yeni versiya bazada köhnənin oxuya bilmədiyi dəyişiklik etməsin.

## Nə vaxt lazımdır

- **Lazımdır:** dayanma olmamalıdır və tam geri qayıtma vacibdir
- **Hələ lazım deyil:** iki mühitin pulu çoxdur: rolling yayım.

## AI burada nəyi səhv edir

- Bazanın iki versiya üçün ortaq olduğunu unudur.
- Keçiddən əvvəl keşi isitmir və ilk dəqiqə yavaş olur.
- Köhnə mühiti dərhal silir.

## Yoxlama siyahısı

- [ ] Geri keçid sınanıb
- [ ] Baza hər iki versiya ilə uyğundur
- [ ] Arxa plan işçiləri iki dəfə işləmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Blue-green deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe how a release switches traffic today and what both versions share (database, cache, queues)
2. PLAN (wait for my approval): plan the two environments, the checks before switching, warm-up and the way back
3. TEST: switch both ways under load and expect no failed requests and no data the old version cannot read

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Əlaqəli mövzular:** [Kanareyka yayımı](canary-releases.md) · [Geri qaytarma](rollbacks.md) · [Baza miqrasiyaları](../05-databases-and-data/database-migrations.md)

---

← [Funksiya açarları](feature-flags.md) · [Yerləşdirmə və CI/CD](README.md) · [Kanareyka yayımı](canary-releases.md) →
