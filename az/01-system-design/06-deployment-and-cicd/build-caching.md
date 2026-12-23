**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/build-caching.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/build-caching.md)

# Build keşi (Build caching)

> Dəyişməyən addımların nəticəsini saxlayıb build-i qısaltmaq.

## Sadə izah

Hər gün şorba bişirirsiniz, bulyonu isə həftədə bir dəfə hazırlayıb soyuducuda saxlayırsınız. Yalnız tərəvəz dəyişəndə hər şeyi əvvəldən bişirmirsiniz.

## Necə işləyir

1. Build addımlara bölünür.
2. Hər addımın girişindən açar düzəldilir, məsələn lockfile-ın hash-i.
3. Açar dəyişməyibsə, hazır nəticə götürülür.
4. Ona görə az dəyişən (paketlər) əvvəl, çox dəyişən (kod) sonra gəlir.

### Kod nümunəsi

```yaml
- uses: docker/build-push-action@v7
  with:
    push: true
    tags: ghcr.io/acme/app:${{ github.sha }}   # exact version, never "latest"
    cache-from: type=gha                         # reuse layers from earlier runs
    cache-to: type=gha,mode=max
```

## Real ssenari

CI hər dəfə 11 dəqiqə çəkir, 8-i paket yükləməkdir. Gündə 30 pull request 4 saat gözləmə və GitHub Actions dəqiqələri deməkdir. Lockfile-a görə keş 11 dəqiqəni 3-ə endirir.

## Nə vaxt lazımdır

- **Lazımdır:** build 3–4 dəqiqədən uzundur
- **Hələ lazım deyil:** build onsuz da 40 saniyədir.

## AI burada nəyi səhv edir

- Keş açarına lockfile-ı salmır: paket yenilənir, köhnəsi işləyir.
- Dockerfile-da `COPY . .` sətrini `npm ci`-dan əvvəl yazır.
- Keşin içində `.env` və ya tokenlərin qaldığını yoxlamır.

## Yoxlama siyahısı

- [ ] Yalnız kod dəyişəndə paketlər yenidən yüklənmir
- [ ] Keş açarında lockfile var
- [ ] Təmiz build vaxtaşırı işlədilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Build caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): time each build step and find what is redone without need: package install, unchanged layers, untouched packages
2. PLAN (wait for my approval): propose layer order, cache keys based on the lockfile and skipped steps
3. TEST: compare a clean build, a code-only change and a lockfile change, and check that a new dependency is never served from an old cache

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Docker Crash Course #8 - Layer Caching](https://www.youtube.com/watch?v=_nMpndIyaBU) — Net Ninja, 9:53 (EN)

**Əlaqəli mövzular:** [Docker](docker.md) · [CI/CD](ci-cd.md) · [Xərcin azaldılması](../10-cost-and-serverless/cost-optimization.md)

---

← [Helm paketləri](helm-charts.md) · [Yerləşdirmə və CI/CD](README.md) · [Asılılıq xaosu](dependency-hell.md) →
