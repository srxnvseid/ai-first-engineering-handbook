**Azərbaycanca** · [English](../../en/02-architecture/architecture-decisions.md) · [Русский](../../ru/02-architecture/architecture-decisions.md)

# Qərar qeydləri (ADR) (Architecture decision records)

> Vacib texniki qərarı və səbəbini bir səhifədə yazıb saxlamaq.

## Sadə izah

Köhnə evdə qəribə bir divar var. Sökmək istəyirsiniz, amma kimsə demir ki, o, damı saxlayır. ADR divarın üstündəki yazıdır: "Dam bunun üstündədir".

## Necə işləyir

1. Hər qərara bir fayl: `docs/decisions/007-files-in-r2.md`.
2. Dörd hissə: vəziyyət, qərar, niyə başqası yox, nəticələr.
3. Köhnə qeyd silinmir, "əvəz olundu" yazılır.
4. AI agenti bu qovluğu oxuyur və hər sessiyada eyni müzakirəni yenidən açmır.

### Kod nümunəsi

```markdown
# 007. Store files in Cloudflare R2
Date: 2026-12-23   Status: accepted   Replaces: 003

## Context
Users download 2 TB a month. Egress on the old storage costs more than the storage.
## Decision
Move user files to R2. The database keeps only the key and the owner.
## Why not the others
S3: egress price. Supabase Storage: egress limit on our plan.
## Consequences
Good: no egress fee. Bad: one more account and one more key to rotate.
Look again if: storage passes 5 TB or we need on-the-fly video.
```

## Real ssenari

AI agent üçüncü dəfə Redis əlavə etməyi təklif edir. Komanda bunu iki dəfə müzakirə edib və imtina edib, amma heç yerdə yazmayıb. Bir səhifəlik ADR və `AGENTS.md`-də ona keçid bu təklifi dayandırır.

## Nə vaxt lazımdır

- **Lazımdır:** geri dönməsi çətin olan seçim (baza, ödəniş, autentifikasiya)
- **Hələ lazım deyil:** düymənin rəngi, kiçik kitabxana.

## AI burada nəyi səhv edir

- Qeydi 6 səhifəlik esseyə çevirir.
- Bilmədiyi səbəbi uydurur: "məlum deyil" yazmağı tapşırın.
- Yalnız üstünlükləri yazır, çatışmazlığı demir.

## Yoxlama siyahısı

- [ ] Son 5 böyük qərarın qeydi var
- [ ] Qeydlər kodla eyni repo-dadır
- [ ] `AGENTS.md` onlara keçid verir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Architecture decision records" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find big decisions visible in the code (database, hosting, auth, payments, queues) that have no written reason
2. PLAN (wait for my approval): write a one-page record for the five most important ones from what the code and history show, and mark guesses as guesses
3. TEST: give the records to a fresh AI session, ask why each choice was made and check that it answers correctly

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Architecture Decision Records (ADR) as a LOG that answers "WHY?"](https://www.youtube.com/watch?v=6H6zfCNeqek) — CodeOpinion, 10:18 (EN)
- ▶ [Евгений Асламов. Зачем нужны и как помогают Architecture Decision Records](https://www.youtube.com/watch?v=MJgOU_xFK-o) — школа Бескова и Богачёвой Systems Education, 57:32 (RU)

**Əlaqəli mövzular:** [Texnologiya seçimi](choose-a-stack.md) · [Əvvəl tələblər](requirements-first.md)

---

← [Monolit və mikroservislər](monolith-and-microservices.md) · [Arxitektura və sistemli düşüncə](README.md) · [Çoxmüştərili sistem](multi-tenancy.md) →
