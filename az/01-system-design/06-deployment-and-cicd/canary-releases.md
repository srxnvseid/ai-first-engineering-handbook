**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/canary-releases.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/canary-releases.md)

# Kanareyka yayımı (Canary releases)

> Yeni versiyanı əvvəl istifadəçilərin kiçik hissəsinə vermək və rəqəmlərə baxıb genişləndirmək.

## Sadə izah

Aşpaz yeni sousu bütün zala paylamır, əvvəl iki masaya verir. Bəyənilsə, menyuya salır. Ad şaxtaçılardan gəlir: təhlükəli qazı kanareyka hamıdan əvvəl hiss edirdi.

## Necə işləyir

1. Trafikin 5%-i yeni versiyaya gedir.
2. Xəta faizi, cavab vaxtı və satış köhnə versiya ilə müqayisə olunur.
3. Yaxşıdırsa, 25%, sonra 100%.
4. Pisdirsə, avtomatik 0%-ə qayıdır.

```mermaid
flowchart LR
V[v2] --> A[5%] -->|30 dəq yaxşıdır| B[25%] --> C[100%]
A -. xəta artdı .-> R[0%]
```

## Real ssenari

Yeni ödəniş səhifəsi köhnə Android telefonlarda düyməni göstərmir. 100% yayımda satış bir saat 30% düşür. 5% kanareyka ilə eyni problem 20 dəqiqəyə tapılır və istifadəçilərin yüzdə birindən azına toxunur.

## Nə vaxt lazımdır

- **Lazımdır:** kifayət qədər trafik və göstərici var
- **Hələ lazım deyil:** gündə 200 istifadəçi: 5% on nəfər deməkdir, fərqi görmək olmaz.

## AI burada nəyi səhv edir

- Yalnız server xətalarına baxır, satışa yox.
- Eyni istifadəçini hər sorğuda versiyalar arasında dəyişir.
- Az trafiklə nəticə çıxarır.

## Yoxlama siyahısı

- [ ] Dayandırma şərti rəqəmlə yazılıb
- [ ] İstifadəçi bir versiyada qalır
- [ ] Biznes göstəricisi də izlənir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Canary releases" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check how a bad release is noticed today and how many users it reaches
2. PLAN (wait for my approval): choose rollout steps, the comparison metrics, minimum traffic per step and automatic stop rules
3. TEST: release a version with a 5% error rate in staging and check that the rollout stops by itself

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Əlaqəli mövzular:** [Funksiya açarları](feature-flags.md) · [Mavi-yaşıl yayım](blue-green-deployments.md) · [SLI (ölçülən göstərici)](../07-observability-and-operations/slis.md) · [Geri qaytarma](rollbacks.md)

---

← [Mavi-yaşıl yayım](blue-green-deployments.md) · [Yerləşdirmə və CI/CD](README.md) · [Tədricən yeniləmə](rolling-deployments.md) →
