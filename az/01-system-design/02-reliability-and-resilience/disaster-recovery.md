**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/disaster-recovery.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/disaster-recovery.md)

# Fəlakətdən bərpa (Disaster recovery)

> Ən pis gündən sonra sistemi necə və nə qədər vaxta geri qaytaracağınızın yazılı planı.

## Sadə izah

Evdə yanğın olarsa, sənədlər haradadır, kimə zəng edirsiniz, harada qalırsınız? Bunu yanğın vaxtı yox, əvvəlcədən düşünürsünüz.

## Necə işləyir

1. **RTO:** neçə saata bərpa olmalıyıq?
2. **RPO:** neçə saatlıq məlumat itkisinə razıyıq?
3. Plan addım-addım yazılır: domen, kod, baza, fayllar, açarlar.
4. Plan ildə bir-iki dəfə boş hesabda məşq edilir.

## Real ssenari

Bir AI agent səhvən canlı bazanı silir. Backup gecə 03:00-dandır, saat isə 17:00-dır: 14 saatlıq sifariş itir (RPO pozulur). Bərpa addımları yazılmayıb, iş 9 saat çəkir. Dəqiqəlik bərpa (PITR) və bir səhifəlik plan olsaydı, itki bir neçə dəqiqə, bərpa 1 saat olardı.

## Nə vaxt lazımdır

- **Lazımdır:** məlumat itəndə biznes dayanır
- **Hələ lazım deyil:** prototipdə: gündəlik backup bəs edir.

## AI burada nəyi səhv edir

- Yalnız bazanı düşünür, faylları, açarları, DNS və domen hesabını unudur.
- Backup-ı elə həmin bulud hesabında saxlayır: hesab bağlansa, o da itir.
- Bərpa vaxtını heç ölçmədən rəqəm yazır.

## Yoxlama siyahısı

- [ ] RTO və RPO rəqəmlə yazılıb
- [ ] Backup ayrı hesabdadır
- [ ] Bərpa məşqi olub və vaxtı ölçülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Disaster recovery" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what would be lost if the database, storage, code host, domain or main account disappeared today
2. PLAN (wait for my approval): write a recovery plan with RTO and RPO per system, the order of steps and the owners
3. TEST: rebuild the project in an empty account from backups only, and record the time and every missing piece

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [🔥 The Ultimate Guide to Disaster Recovery: RTO, RPO, & Failover!](https://www.youtube.com/watch?v=OmASCUJEVy8) — ByteMonk, 10:53 (EN)
- ▶ [RPO и RTO – Что это такое и в чём разница – За 5 Минут – Backup Strategy](https://www.youtube.com/watch?v=1M5zT27YqKI) — ADV-IT, 4:57 (RU)

**Əlaqəli mövzular:** [Ehtiyat nüsxələr](backups.md) · [Ehtiyata keçid](failover.md) · [Çoxregionlu yerləşdirmə](multi-region-deployments.md) · [Postmortem (qəza təhlili)](../07-observability-and-operations/postmortems.md)

---

← [Ehtiyata keçid](failover.md) · [Etibarlılıq və dözümlülük](README.md) · [Ehtiyat nüsxələr](backups.md) →
