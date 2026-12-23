**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/dependency-hell.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/dependency-hell.md)

# Asılılıq xaosu (Dependency hell)

> Bir-biri ilə uyğun gəlməyən, köhnəlmiş və ya lazımsız paketlərin yaratdığı problemlər.

## Sadə izah

Mebel yığırsınız: A şkafı 5 mm vint istəyir, B rəfi 6 mm. İkisini bir deşiyə bağlamaq olmur. 300 hissəlik dəstdə belə uyğunsuzluq mütləq çıxır.

## Necə işləyir

1. Sizin paketiniz başqa paketləri, onlar da başqalarını gətirir.
2. Lockfile hamısının dəqiq versiyasını yazır.
3. `npm ci` yalnız onu quraşdırır, `npm install` isə dəyişə bilər.
4. Yeniləmə az-az və müntəzəm edilir (Renovate, Dependabot).

### Kod nümunəsi

```bash
npm ci                          # install exactly what the lockfile says
npm outdated                    # what is behind?
npm audit --omit=dev            # known holes in what you ship
npm view some-package time      # is it real, how old, who publishes it?
npm ls react                    # who brought a second copy?
```

## Real ssenari

AI `react-table-helper-pro` paketini təklif edir. Belə paket yoxdur, amma kimsə bu adla zərərli kod yerləşdirə bilər (slopsquatting). Quraşdırmadan əvvəl npm səhifəsinə baxmaq: həftəlik yükləmə, yaş, repo ünvanı. 30 saniyəlik yoxlamadır.

## Nə vaxt lazımdır

- **Lazımdır:** hər layihədə
- **Hələ lazım deyil:** asılılığı olmayan kiçik skript.

## AI burada nəyi səhv edir

- Mövcud olmayan və ya çoxdan tərk edilmiş paket təklif edir.
- Xətanı `--force` və ya `--legacy-peer-deps` ilə gizlədir.
- Bir funksiya üçün böyük kitabxana əlavə edir.

## Yoxlama siyahısı

- [ ] Lockfile repo-dadır, CI-da `npm ci` işləyir
- [ ] Yeni paket əvvəlcə yoxlanır
- [ ] Yeniləmələr aylıq deyil, həftəlik edilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Dependency hell" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list direct packages with version, last release, license, known holes and whether they are still used, and check that each name really exists and is the intended one
2. PLAN (wait for my approval): propose removals, updates in small groups and a weekly update bot
3. TEST: install from the lockfile on a clean machine and run the build and main flows

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [npm 7 - workspaces, peer dependencies, new package-lock file (demo) - GitHub Checkout](https://www.youtube.com/watch?v=c9dB86KNuDU) — GitHub, 10:18 (EN)

**Əlaqəli mövzular:** [Docker](docker.md) · [CI/CD](ci-cd.md) · [Semantik versiyalama](../09-networking-and-protocols/semantic-versioning.md)

---

← [Build keşi](build-caching.md) · [Yerləşdirmə və CI/CD](README.md)
