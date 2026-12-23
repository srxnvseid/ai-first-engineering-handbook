[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/ci-cd.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/ci-cd.md) · **Русский**

# CI/CD

> Каждое изменение кода автоматически проверяется и автоматически доставляется.

## Простыми словами

Конвейер на заводе: каждое изделие проходит одни и те же проверки. Они не устают, не забывают и в пятницу вечером работают так же.

## Как это работает

1. **CI:** при открытии pull request запускаются линтер, проверка типов, тесты и сборка.
2. Если что-то упало, слить нельзя.
3. **CD:** код из `main` выпускается автоматически.
4. Vercel, Netlify и Cloudflare дают каждому pull request адрес предпросмотра.

### Пример кода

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

## Реальный сценарий

ИИ переименовал функцию и забыл один файл из трёх. При ручном выпуске это увидит клиент. В CI проверка типов за 40 секунд делает pull request красным.

## Когда это нужно

- **Нужно:** код идёт живым пользователям
- **Пока не нужно:** эксперимент на один день.

## Где здесь ошибается ИИ

- Удаляет или пропускает тест, чтобы он «прошёл».
- Пишет ключ открытым текстом в файле workflow.
- Подключает чужие actions без версии: автор их изменит, и в вашем CI выполнится другой код.

## Чек-лист

- [ ] В `main` ничего не попадает без проверок
- [ ] Ключи лежат в секретах CI
- [ ] Весь процесс короче 10 минут

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "CI/CD" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the pipeline and list missing checks, slow steps, unpinned third-party actions, broad permissions and secrets visible to pull requests
2. PLAN (wait for my approval): propose the shortest pipeline that blocks broken code, with preview deploys and protected main
3. TEST: open a pull request with a type error and expect it to be blocked, then time a normal run

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Про CI/CD за 5 минут](https://www.youtube.com/watch?v=Y-hYifHkjMs) — Merion Academy, 5:20 (RU)
- ▶ [GitHub Actions Tutorial - Basic Concepts and CI/CD Pipeline with Docker](https://www.youtube.com/watch?v=R8_veQiYBjI) — TechWorld with Nana, 32:31 (EN)

**Связанные темы:** [Откат](rollbacks.md) · [Кэш сборки](build-caching.md) · [Управление секретами](../08-security/secrets-management.md) · [Флаги функций](feature-flags.md)

---

[Развёртывание и CI/CD](README.md) · [Docker](docker.md) →
