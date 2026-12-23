**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/postmortems.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/postmortems.md)

# Postmortem (qəza təhlili) (Postmortems)

> Qəzadan sonra günahkar axtarmadan nə öyrəndiyinizi yazmaq.

## Sadə izah

Təyyarə qəzası araşdırılanda sual "kim səhv etdi?" yox, "sistem bu səhvə niyə imkan verdi?" olur. Uçuşların təhlükəsiz olmasının səbəbi budur.

## Necə işləyir

1. Zaman xətti faktlarla yazılır.
2. Təsir rəqəmlə göstərilir: neçə nəfər, nə qədər vaxt, nə qədər pul.
3. "Niyə mümkün oldu?" sualı bir neçə dəfə verilir.
4. Ən çox 5 tapşırıq yazılır: sahibi və tarixi ilə.

### Kod nümunəsi

```markdown
## 12 March: checkout down for 38 minutes
**Impact:** 214 failed payments, about 9,600 AZN delayed
**Timeline:** 14:02 release → 14:09 first complaint → 14:31 rollback → 14:40 normal
**Why it was possible:** the migration renamed a column still used by the old version
**What helped / what slowed us:** quick rollback / no alert on failed payments
**Actions:** alert on payment errors (Leyla, 15 March) · expand-contract rule in CI (Rauf, 20 March)
```

## Real ssenari

Proqramçı səhvən canlı bazada cədvəl silir. "Diqqətli ol" deyilsə, 3 ay sonra başqası eynisini edir. Təhlil göstərir: test və canlı bazaların ünvanı bir hərflə fərqlənirmiş, silmə icazəsi hamıda varmış. İki dəyişiklik bunu birdəfəlik bağlayır.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçiyə təsir edən və ya az qala edəcək hər hadisə
- **Hələ lazım deyil:** təsirsiz kiçik xəta.

## AI burada nəyi səhv edir

- "İnsan səhvi"ni səbəb yazır və orada dayanır.
- Zaman xəttini uydurur, loga istinad etmir.
- 20 tapşırıq yazır, heç biri görülmür.

## Yoxlama siyahısı

- [ ] Mətndə ad çəkib ittiham yoxdur
- [ ] Hər tapşırığın sahibi və tarixi var
- [ ] Bir ay sonra yoxlanılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Postmortems" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the last incident and rebuild the timeline from logs, releases and messages, separating facts from guesses
2. PLAN (wait for my approval): write a blameless report with impact, contributing causes and at most five actions with owner and date
3. TEST: after a month check which actions are done and whether the same problem could happen again

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Blameless Postmortem Culture In Software Engineering](https://www.youtube.com/watch?v=Fv0nwb1Qn6A) — Clément Mihailescu, 9:23 (EN)

**Əlaqəli mövzular:** [Canlı mühitdə qəzalar](production-incidents.md) · [Xəta büdcəsi](error-budgets.md) · [Növbətçilik](on-call.md)

---

← [Növbətçilik](on-call.md) · [Müşahidə və istismar](README.md)
