[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/dependency-hell.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/dependency-hell.md) · **Русский**

# Ад зависимостей (Dependency hell)

> Проблемы из-за пакетов, которые конфликтуют, устарели или не нужны.

## Простыми словами

Вы собираете мебель: шкафу A нужен винт 5 мм, полке B — 6 мм. В одно отверстие оба не вкрутить. В наборе из 300 деталей такой конфликт обязательно найдётся.

## Как это работает

1. Ваш пакет приносит другие, а те — ещё другие.
2. Lockfile записывает точную версию каждого.
3. `npm ci` ставит только её, а `npm install` может изменить.
4. Обновляйте понемногу и часто (Renovate, Dependabot).

### Пример кода

```bash
npm ci                          # install exactly what the lockfile says
npm outdated                    # what is behind?
npm audit --omit=dev            # known holes in what you ship
npm view some-package time      # is it real, how old, who publishes it?
npm ls react                    # who brought a second copy?
```

## Реальный сценарий

ИИ советует пакет `react-table-helper-pro`. Его не существует, но кто-то может выложить под этим именем вредный код (slopsquatting). Перед установкой откройте страницу npm: загрузки в неделю, возраст, адрес репозитория. Проверка на 30 секунд.

## Когда это нужно

- **Нужно:** в каждом проекте
- **Пока не нужно:** в маленьком скрипте без зависимостей.

## Где здесь ошибается ИИ

- Советует несуществующие или давно заброшенные пакеты.
- Прячет ошибку за `--force` или `--legacy-peer-deps`.
- Добавляет большую библиотеку ради одной функции.

## Чек-лист

- [ ] Lockfile в репозитории, в CI работает `npm ci`
- [ ] Новый пакет сначала проверяют
- [ ] Обновления идут еженедельно, а не раз в год

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Dependency hell" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list direct packages with version, last release, license, known holes and whether they are still used, and check that each name really exists and is the intended one
2. PLAN (wait for my approval): propose removals, updates in small groups and a weekly update bot
3. TEST: install from the lockfile on a clean machine and run the build and main flows

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [npm 7 - workspaces, peer dependencies, new package-lock file (demo) - GitHub Checkout](https://www.youtube.com/watch?v=c9dB86KNuDU) — GitHub, 10:18 (EN)

**Связанные темы:** [Docker](docker.md) · [CI/CD](ci-cd.md) · [Семантическое версионирование](../09-networking-and-protocols/semantic-versioning.md)

---

← [Кэш сборки](build-caching.md) · [Развёртывание и CI/CD](README.md)
