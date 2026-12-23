**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/semantic-versioning.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/semantic-versioning.md)

# Semantik versiyalama (Semantic versioning)

> Versiya nömrəsi ilə yeniləmənin nə qədər riskli olduğunu bildirmək.

## Sadə izah

Kitabın nəşri: hərf səhvi düzəldilib (patch), yeni fəsil əlavə olunub (minor), kitab yenidən yazılıb (major). Nömrəyə baxıb hansı oxucunun narahat olacağını bilirsiniz.

## Necə işləyir

1. `MAJOR.MINOR.PATCH`, məsələn 2.7.3.
2. Patch: xəta düzəlişi. Minor: əlavə, köhnə kod işləyir. Major: köhnə kod sına bilər.
3. `^` minor və patch-i, `~` yalnız patch-i avtomatik buraxır.
4. `0.x` versiyalarda minor da sındıra bilər.

### Kod nümunəsi

```text
  2 . 7 . 3
  |   |   +-- PATCH: bug fixed, nothing else changed
  |   +------ MINOR: something added, old code still works
  +---------- MAJOR: old code may break, read the notes

"^2.7.3"  -> 2.7.3 up to, not including, 3.0.0   (npm default)
"~2.7.3"  -> 2.7.3 up to, not including, 2.8.0
"2.7.3"   -> exactly this
```

## Real ssenari

Layihədə `"ai-sdk": "^0.8.0"` yazılıb. AI kitabxanaları tez dəyişir. Lockfile-sız quraşdırmada başqa versiya gəlir, funksiya adı dəyişib, build sınır. Riskli paketə dəqiq versiya yazmaq və yeniləməni ayrıca pull request-də etmək kifayətdir.

## Nə vaxt lazımdır

- **Lazımdır:** paket, API və ya skill paylaşırsınız
- **Hələ lazım deyil:** daxili sayt: tarix və commit nömrəsi kifayətdir.

## AI burada nəyi səhv edir

- Köhnə təlim məlumatına görə başqa major versiyanın sintaksisini yazır.
- Sındıran dəyişikliyi patch kimi buraxır.
- Bütün paketləri bir dəfəyə son versiyaya qaldırır.

## Yoxlama siyahısı

- [ ] AI-ya işlətdiyiniz dəqiq versiya deyilir
- [ ] Major yeniləmələr tək-tək edilir
- [ ] `CHANGELOG` var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Semantic versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compare recent releases with their version numbers and find breaking changes published as minor or patch, and loose ranges on risky packages
2. PLAN (wait for my approval): propose release rules, an automatic changelog and pinning for critical packages
3. TEST: install the newest allowed versions in a clean folder and run the build and tests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Version and Automate ⚡️ Releases like a Pro - Walkthrough and Demo](https://www.youtube.com/watch?v=q3qE2nJRuYM) — Julie Ng, 14:47 (EN)
- ▶ [Версии, SemVer, обновления! Как в этом ориентироваться разработчику и пользователю?](https://www.youtube.com/watch?v=ZsSUBdNj48U) — Куда войти?, 21:38 (RU)

**Əlaqəli mövzular:** [Asılılıq xaosu](../06-deployment-and-cicd/dependency-hell.md) · [API versiyaları](api-versioning.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md)

---

← [API versiyaları](api-versioning.md) · [Şəbəkə və protokollar](README.md)
