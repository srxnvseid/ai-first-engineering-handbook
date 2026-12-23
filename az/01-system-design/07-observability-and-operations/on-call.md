**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/on-call.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/on-call.md)

# Növbətçilik (On-call)

> Müəyyən vaxtda problemə kimin cavab verəcəyini əvvəlcədən bilmək.

## Sadə izah

Aptek gecə növbəsi: hansı aptekin açıq olduğu qapıda yazılıb. Hamı hər gecə oyaq qalmır, amma həmişə biri var.

## Necə işləyir

1. Növbə cədvəli var, adətən bir həftə.
2. Növbətçi 15 dəqiqədə cavab vermirsə, bildiriş ikinci adama keçir.
3. Hər bildiriş üçün qısa təlimat (runbook) var.
4. Həftənin sonunda nə baş verdiyi növbəti adama ötürülür.

## Real ssenari

İki qurucudan yalnız biri serveri bilir. O, 5 ay heç bir axşamı rahat keçirmir və yorulur. Hər problem üçün 6 addımlıq təlimat yazılır, ikinci qurucu da növbəyə girir. Hadisələrin 80%-ni o, həmin təlimatla həll edir.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçilər iş saatından kənarda da xidmətə bel bağlayır
- **Hələ lazım deyil:** saytın gecə dayanması ziyan vurmur: səhər baxın və bunu açıq yazın.

## AI burada nəyi səhv edir

- Hər xətanı gecə zənginə çevirir.
- Runbook-da "problemi araşdırın" yazır, konkret əmr yox.
- Növbətçiyə giriş hüququ vermir.

## Yoxlama siyahısı

- [ ] Növbə ən azı iki nəfər arasındadır
- [ ] Hər bildirişin təlimatı var
- [ ] Gecə zəngindən sonra istirahət qaydası var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "On-call" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure pages per week, night pages, time to answer and pages with no action, and check whether one person carries most of them
2. PLAN (wait for my approval): propose a rotation, a second contact, a handover note and rest rules
3. TEST: send a test page at an agreed time and check that it is answered, and escalated when it is not

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [On Call in Software Engineering - Explained – Rohan Prasad](https://www.youtube.com/watch?v=Lm-ijklvD0Y) — Rohan Prasad, 9:45 (EN)
- ▶ [Дежурство / Небинарный DevOps / Высокоэффективный гуманный on-call / Ян Ашенкампф (Газпромбанк)](https://www.youtube.com/watch?v=9-y90V6xuho) — HighLoad Channel, 38:12 (RU)

**Əlaqəli mövzular:** [Bildirişlər](alerting.md) · [Canlı mühitdə qəzalar](production-incidents.md) · [Postmortem (qəza təhlili)](postmortems.md)

---

← [Canlı mühitdə qəzalar](production-incidents.md) · [Müşahidə və istismar](README.md) · [Postmortem (qəza təhlili)](postmortems.md) →
