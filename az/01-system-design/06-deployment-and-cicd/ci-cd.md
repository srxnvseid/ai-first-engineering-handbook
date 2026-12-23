**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/ci-cd.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/ci-cd.md)

# CI/CD

> Hər kod dəyişikliyinin avtomatik yoxlanması və canlıya avtomatik çatdırılması.

## Sadə izah

Zavodda konveyer: hər məhsul eyni yoxlamalardan keçir. Yoxlama yorulmur, unutmur və cümə axşamı da eyni işləyir.

## Necə işləyir

1. **CI:** pull request açılanda lint, tip yoxlaması, testlər və build işləyir.
2. Biri uğursuzdursa, birləşdirmək olmur.
3. **CD:** `main`-ə düşən kod avtomatik yayımlanır.
4. Vercel, Netlify və Cloudflare hər pull request üçün önizləmə ünvanı da verir.

### Kod nümunəsi

```yaml
# .github/workflows/ci.yml
name: ci
on: [pull_request]
permissions: { contents: read }
jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test
```

## Real ssenari

AI bir funksiyanın adını dəyişir, 3 fayldan birini unudur. Əl ilə yayımda bunu müştəri görür. CI-da tip yoxlaması 40 saniyəyə pull request-i qırmızı edir.

## Nə vaxt lazımdır

- **Lazımdır:** kod canlı istifadəçiyə gedir
- **Hələ lazım deyil:** bir günlük təcrübə.

## AI burada nəyi səhv edir

- Testi keçirmək üçün testi silir və ya `skip` edir.
- Açarı workflow faylına açıq yazır.
- Kənar action-ları versiyasız qoşur: müəllif onu dəyişəndə sizin CI-da başqa kod işləyir.

## Yoxlama siyahısı

- [ ] `main` budağına yoxlamasız kod düşmür
- [ ] Açarlar CI-ın gizli bölməsindədir
- [ ] Bütün proses 10 dəqiqədən azdır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "CI/CD" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the pipeline and list missing checks, slow steps, unpinned third-party actions, broad permissions and secrets visible to pull requests
2. PLAN (wait for my approval): propose the shortest pipeline that blocks broken code, with preview deploys and protected main
3. TEST: open a pull request with a type error and expect it to be blocked, then time a normal run

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker](https://www.youtube.com/watch?v=R8_veQiYBjI) — TechWorld with Nana, 32:31 (EN)
- ▶ [Про CI/CD за 5 минут](https://www.youtube.com/watch?v=Y-hYifHkjMs) — Merion Academy, 5:20 (RU)

**Əlaqəli mövzular:** [Geri qaytarma](rollbacks.md) · [Build keşi](build-caching.md) · [Açarların idarəsi](../08-security/secrets-management.md) · [Funksiya açarları](feature-flags.md)

---

[Yerləşdirmə və CI/CD](README.md) · [Docker](docker.md) →
