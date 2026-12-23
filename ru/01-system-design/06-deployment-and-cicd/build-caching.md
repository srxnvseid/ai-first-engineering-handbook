[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/build-caching.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/build-caching.md) · **Русский**

# Кэш сборки (Build caching)

> Хранить результаты неизменившихся шагов, чтобы сборка была короче.

## Простыми словами

Вы варите суп каждый день, а бульон делаете раз в неделю и держите в холодильнике. Если меняются только овощи, не нужно начинать с нуля.

## Как это работает

1. Сборка делится на шаги.
2. Каждому шагу даётся ключ от его входа, например hash lockfile.
3. Ключ не изменился — берётся готовый результат.
4. Поэтому редко меняющееся (пакеты) идёт раньше, часто меняющееся (код) — позже.

### Пример кода

```yaml
- uses: docker/build-push-action@v7
  with:
    push: true
    tags: ghcr.io/acme/app:${{ github.sha }}   # exact version, never "latest"
    cache-from: type=gha                         # reuse layers from earlier runs
    cache-to: type=gha,mode=max
```

## Реальный сценарий

CI идёт 11 минут, 8 из них — загрузка пакетов. 30 pull request в день — это 4 часа ожидания и минуты GitHub Actions. Кэш по lockfile сокращает 11 минут до 3.

## Когда это нужно

- **Нужно:** сборка дольше 3–4 минут
- **Пока не нужно:** она и так 40 секунд.

## Где здесь ошибается ИИ

- Не включает lockfile в ключ: пакет обновили, а работает старый.
- Ставит `COPY . .` раньше `npm ci`.
- Не проверяет, остались ли в кэше `.env` или токены.

## Чек-лист

- [ ] При изменении только кода пакеты не скачиваются заново
- [ ] В ключе кэша есть lockfile
- [ ] Время от времени запускается чистая сборка

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Build caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): time each build step and find what is redone without need: package install, unchanged layers, untouched packages
2. PLAN (wait for my approval): propose layer order, cache keys based on the lockfile and skipped steps
3. TEST: compare a clean build, a code-only change and a lockfile change, and check that a new dependency is never served from an old cache

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Docker Crash Course #8 - Layer Caching](https://www.youtube.com/watch?v=_nMpndIyaBU) — Net Ninja, 9:53 (EN)

**Связанные темы:** [Docker](docker.md) · [CI/CD](ci-cd.md) · [Оптимизация расходов](../10-cost-and-serverless/cost-optimization.md)

---

← [Helm-чарты](helm-charts.md) · [Развёртывание и CI/CD](README.md) · [Ад зависимостей](dependency-hell.md) →
