**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/chaos-engineering.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/chaos-engineering.md)

# Xaos mühəndisliyi (Chaos engineering)

> Sistemi nəzarət altında qəsdən sındırıb zəif yerləri istifadəçidən əvvəl tapmaq.

## Sadə izah

Məktəbdə yanğın təlimi keçirilir. Real yanğın yoxdur, amma çıxış qapısının kilidli olduğunu məhz təlim göstərir.

## Necə işləyir

1. Fərziyyə yazılır: "Redis dayansa, sayt yavaşlayır, amma işləyir".
2. Kiçik miqyasda bir xəta yaradılır: xidmət söndürülür, gecikmə əlavə olunur.
3. Dayandırma şərti və məsul şəxs əvvəlcədən bilinir.
4. Nəticə fərziyyədən fərqlidirsə, düzəliş tapşırığı açılır.

## Real ssenari

Komanda əmindir ki, keş olmasa da sayt işləyəcək. Sınaq mühitində Redis söndürülür və giriş səhifəsi açılmır: sessiyalar da oradaymış. Bunu çərşənbə günortası bilmək, kampaniya gecəsi bilməkdən yaxşıdır.

## Nə vaxt lazımdır

- **Lazımdır:** ehtiyat mexanizmləriniz var və onların işlədiyinə əmin olmaq istəyirsiniz
- **Hələ lazım deyil:** monitorinq və backup hələ yoxdur: əvvəl onları qurun.

## AI burada nəyi səhv edir

- Canlı sistemdə başlamağı təklif edir.
- Dayandırma şərtini yazmır.
- Bir anda bir neçə şeyi sındırır və səbəb bilinmir.

## Yoxlama siyahısı

- [ ] Fərziyyə və dayandırma şərti yazılıb
- [ ] İlk sınaq canlı mühitdə deyil
- [ ] Tapıntılar tapşırığa çevrilib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Chaos engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the assumptions we make about failures ("if Redis is down, the site still works") and mark the ones never tested
2. PLAN (wait for my approval): design one small experiment with a hypothesis, limited scope, stop condition and owner
3. TEST: run it in staging first and compare the result with the hypothesis

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Chaos Monkey?](https://www.youtube.com/watch?v=hubE-wqGSzU) — Reliability Engineering, 5:31 (EN)
- ▶ [Chaos Engineering: Роняем прод, чтобы стать сильнее – «В SREду на кухне» – AvitoTech](https://www.youtube.com/watch?v=UeZtZMeonnY) — AvitoTech, 49:31 (RU)

**Əlaqəli mövzular:** [Dövrə açarı](circuit-breakers.md) · [Ehtiyata keçid](failover.md) · [Müşahidə olunma](../07-observability-and-operations/observability.md) · [Canlı mühitdə qəzalar](../07-observability-and-operations/production-incidents.md)

---

← [Ehtiyat nüsxələr](backups.md) · [Etibarlılıq və dözümlülük](README.md) · [Çoxregionlu yerləşdirmə](multi-region-deployments.md) →
