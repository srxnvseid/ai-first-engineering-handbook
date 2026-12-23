**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/rollbacks.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/rollbacks.md)

# Geri qaytarma (Rollbacks)

> Səhv yayımı tez bir zamanda əvvəlki işlək vəziyyətə qaytarmaq.

## Sadə izah

Sənəddə "Ctrl+Z". Amma göndərilmiş məktubu geri almaq olmur. Yayımda da eynidir: kodu qaytarmaq asandır, silinmiş sütunu isə yox.

## Necə işləyir

1. Hər yayımın dəqiq versiyası saxlanır.
2. Problem olanda əvvəl geri qaytarırsınız, səbəbi sonra araşdırırsınız.
3. Baza dəyişiklikləri yalnız əlavə xarakterli olur ki, köhnə kod da işləsin.
4. Açarla bağlamaq mümkündürsə, ən sürətli yol odur.

## Real ssenari

Cümə 18:40, yayımdan sonra sifariş düyməsi işləmir. Proqramçı 50 dəqiqə səbəb axtarır və hər dəqiqə satış itir. Vercel-də və ya `git revert` ilə geri qayıtmaq 1–3 dəqiqə çəkir. Səbəbi sakitcə bazar ertəsi tapmaq olar.

## Nə vaxt lazımdır

- **Lazımdır:** hər canlı layihədə, ilk yayımdan
- **Hələ lazım deyil:** geri dönməyən iş (e-poçt göndərmək): orada əvvəlcədən yoxlama lazımdır.

## AI burada nəyi səhv edir

- Problem zamanı yeni düzəliş üstünə düzəliş yazır, geri qaytarmır.
- Kodu qaytarır, miqrasiyanı unudur.
- Mobil tətbiqin geri qaytarılmadığını nəzərə almır: orada server tərəfi açar lazımdır.

## Yoxlama siyahısı

- [ ] Geri qaytarma əmri yazılıb və 5 dəqiqədən az çəkir
- [ ] Son miqrasiya köhnə kodu sındırmır
- [ ] Komandada hər kəs bunu edə bilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Rollbacks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the exact steps and time needed to undo the last release, including database, config, caches and mobile clients
2. PLAN (wait for my approval): choose the default way back per kind of change and who may do it
3. TEST: undo a release in staging, time it and check that data written by the new version is still readable

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Əlaqəli mövzular:** [Funksiya açarları](feature-flags.md) · [Baza miqrasiyaları](../05-databases-and-data/database-migrations.md) · [Mavi-yaşıl yayım](blue-green-deployments.md) · [Canlı mühitdə qəzalar](../07-observability-and-operations/production-incidents.md)

---

← [Tədricən yeniləmə](rolling-deployments.md) · [Yerləşdirmə və CI/CD](README.md) · [Kod kimi infrastruktur](infrastructure-as-code.md) →
