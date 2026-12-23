[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/semantic-versioning.md) · [English](../../../en/01-system-design/09-networking-and-protocols/semantic-versioning.md) · **Русский**

# Семантическое версионирование (Semantic versioning)

> Номер версии, который говорит, насколько рискованно обновление.

## Простыми словами

Издания книги: исправили опечатку (patch), добавили главу (minor), переписали (major). По номеру видно, кому стоит волноваться.

## Как это работает

1. `MAJOR.MINOR.PATCH`, например 2.7.3.
2. Patch — исправление. Minor — добавление, старый код работает. Major — старый код может сломаться.
3. `^` пропускает minor и patch, `~` — только patch.
4. В версиях `0.x` ломать может и minor.

### Пример кода

```text
  2 . 7 . 3
  |   |   +-- PATCH: bug fixed, nothing else changed
  |   +------ MINOR: something added, old code still works
  +---------- MAJOR: old code may break, read the notes

"^2.7.3"  -> 2.7.3 up to, not including, 3.0.0   (npm default)
"~2.7.3"  -> 2.7.3 up to, not including, 2.8.0
"2.7.3"   -> exactly this
```

## Реальный сценарий

В проекте `"ai-sdk": "^0.8.0"`. ИИ-библиотеки меняются быстро. Без lockfile ставится другая версия, функцию переименовали, сборка упала. Рискованным пакетам — точная версия и обновление отдельным pull request.

## Когда это нужно

- **Нужно:** вы делитесь пакетом, API или навыком
- **Пока не нужно:** внутренний сайт: хватит даты и номера коммита.

## Где здесь ошибается ИИ

- Пишет синтаксис другой мажорной версии по старым данным обучения.
- Выпускает ломающее изменение как patch.
- Поднимает все пакеты до последних разом.

## Чек-лист

- [ ] ИИ знает точную версию, которой вы пользуетесь
- [ ] Мажорные обновления делаются по одному
- [ ] Есть `CHANGELOG`

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Semantic versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compare recent releases with their version numbers and find breaking changes published as minor or patch, and loose ranges on risky packages
2. PLAN (wait for my approval): propose release rules, an automatic changelog and pinning for critical packages
3. TEST: install the newest allowed versions in a clean folder and run the build and tests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Версии, SemVer, обновления! Как в этом ориентироваться разработчику и пользователю?](https://www.youtube.com/watch?v=ZsSUBdNj48U) — Куда войти?, 21:38 (RU)
- ▶ [Version and Automate ⚡️ Releases like a Pro - Walkthrough and Demo](https://www.youtube.com/watch?v=q3qE2nJRuYM) — Julie Ng, 14:47 (EN)

**Связанные темы:** [Ад зависимостей](../06-deployment-and-cicd/dependency-hell.md) · [Версионирование API](api-versioning.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md)

---

← [Версионирование API](api-versioning.md) · [Сети и протоколы](README.md)
