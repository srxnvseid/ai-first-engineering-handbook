**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/slis.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/slis.md)

# SLI (ölçülən göstərici) (SLIs)

> İstifadəçinin yaxşı xidmət alıb-almadığını göstərən konkret ölçü.

## Sadə izah

Kafedə "xidmət yaxşıdır" demək olmaz. "Qəhvələrin neçə faizi 5 dəqiqədən tez verildi?" sualı isə bir rəqəm verir.

## Necə işləyir

1. Düstur sadədir: yaxşı hadisələr ÷ bütün hadisələr.
2. "Yaxşı" dəqiq yazılır: xəta yoxdur və 2 saniyədən tezdir.
3. İstifadəçiyə yaxın yerdə ölçülür, server daxilində yox.
4. AI məhsulda keyfiyyət də ölçülür: düzgün cavabların faizi.

### Kod nümunəsi

```sql
-- share of good checkout requests in the last 30 days
select round(100.0 * count(*) filter (where status < 500 and duration_ms < 2000)
             / count(*), 2) as good_percent
from http_requests
where route = '/checkout' and created_at > now() - interval '30 days';
```

## Real ssenari

Server "99,99% işləyir" göstərir, müştərilər isə şikayətlənir. Səbəb: ölçü yalnız serverə çatan sorğuları sayır, CDN xətası isə serverə çatmır. Ölçü brauzerə köçürüləndə həqiqi rəqəm 97,8% çıxır.

## Nə vaxt lazımdır

- **Lazımdır:** SLO qoymaq istəyirsiniz
- **Hələ lazım deyil:** hələ sadə uptime yoxlaması da yoxdur.

## AI burada nəyi səhv edir

- CPU-nu SLI sayır.
- Botların və sağlamlıq yoxlamalarının sorğularını da sayır, faiz yaxşı görünür.
- `200` cavabı içində xəta mətni qaytaran API-ni uğurlu hesab edir.

## Yoxlama siyahısı

- [ ] Yaxşı hadisənin tərifi bir cümlədir
- [ ] İstifadəçi tərəfindən ölçülür
- [ ] Real şikayətlərlə tutuşdurulub

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "SLIs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): choose the 2 or 3 most important user actions and check what is measured now, where, and which failures are invisible
2. PLAN (wait for my approval): define each SLI as good events divided by all valid events, with exact rules for what is excluded
3. TEST: compare the number with real complaints from the same period

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Getting started with SLOs](https://www.youtube.com/watch?v=U53wC2A75Is) — Google Cloud Tech, 8:13 (EN)
- ▶ [SLO, инциденты и прод: где заканчивается DevOps и начинается SRE – «В SREду на кухне» – AvitoTech](https://www.youtube.com/watch?v=OOWxI_dKTWI) — AvitoTech, 1:09:54 (RU)

**Əlaqəli mövzular:** [SLO (hədəf səviyyə)](slos.md) · [Göstəricilər](metrics.md) · [p99 gecikmə](../09-networking-and-protocols/p99-latency.md)

---

← [SLO (hədəf səviyyə)](slos.md) · [Müşahidə və istismar](README.md) · [Xəta büdcəsi](error-budgets.md) →
