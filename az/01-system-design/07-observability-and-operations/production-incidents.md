**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/production-incidents.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/production-incidents.md)

# Canlı mühitdə qəzalar (Production incidents)

> Canlı sistem istifadəçiyə zərər verəndə kimin, nəyi, hansı sıra ilə etməsi.

## Sadə izah

Yanğında bir nəfər xilas edir, biri 112-yə zəng vurur, biri qonşulara xəbər verir. Hamı eyni anda vedrə daşısa, heç kim zəng etməz.

## Necə işləyir

1. Ciddilik müəyyən edilir: hamıya toxunur, yoxsa bir neçə nəfərə?
2. Bir rəhbər təyin olunur, biri texniki işi, biri xəbərləşməni aparır.
3. Məqsəd əvvəl zərəri dayandırmaqdır: geri qaytar, söndür, ehtiyata keç.
4. İstifadəçilərə 30 dəqiqədən bir qısa yeniləmə verilir.

```mermaid
flowchart LR
A[Xəbər] --> B[Rolları böl] --> C[Təsiri dayandır] --> D[Səbəbi tap] --> E[Postmortem]
```

## Real ssenari

Sayt açılmır. Dörd nəfər eyni anda canlı sistemi dəyişir və kimin düzəlişinin kömək etdiyi bilinmir, müştərilərə isə heç kim yazmır. Növbəti dəfə bir səhifəlik qayda ilə 45 dəqiqəlik xaos 12 dəqiqəlik işə çevrilir.

## Nə vaxt lazımdır

- **Lazımdır:** canlı istifadəçiniz var, komanda 1 nəfər olsa belə
- **Hələ lazım deyil:** inkişaf mühitindəki xəta.

## AI burada nəyi səhv edir

- Əvvəl səbəbi axtarır, halbuki geri qaytarmaq 2 dəqiqədir.
- Canlı bazada yoxlanmamış SQL təklif edir.
- Logdakı ilk xətanı səbəb sayır.

## Yoxlama siyahısı

- [ ] Bir səhifəlik plan hamıya məlumdur
- [ ] Status səhifəsi ayrı xidmətdədir
- [ ] Hər dəyişiklik vaxtı ilə yazılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Production incidents" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check that there is a severity scale, a contact list, a status page and rollback steps, and what was missing last time
2. PLAN (wait for my approval): write a one-page incident guide with roles, first ten minutes and message templates
3. TEST: run a 30-minute practice with an invented outage and note where people got stuck

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Incident Management in SRE Explained (Google SRE Book)](https://www.youtube.com/watch?v=NUmOZ3nnS7I) — Tech Tutorials with Piyush, 18:58 (EN)
- ▶ [Настраиваем инцидент-менеджмент: от хаоса до автоматизации / Сергей Бухаров (Dodo Engineering)](https://www.youtube.com/watch?v=P0Abc1VyOeI) — HighLoad Channel, 33:38 (RU)

**Əlaqəli mövzular:** [Geri qaytarma](../06-deployment-and-cicd/rollbacks.md) · [Növbətçilik](on-call.md) · [Postmortem (qəza təhlili)](postmortems.md) · [Bildirişlər](alerting.md)

---

← [Müşahidə olunma](observability.md) · [Müşahidə və istismar](README.md) · [Növbətçilik](on-call.md) →
