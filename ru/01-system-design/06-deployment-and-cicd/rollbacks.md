[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/rollbacks.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/rollbacks.md) · **Русский**

# Откат (Rollbacks)

> Быстро вернуться от неудачного выпуска к последнему рабочему состоянию.

## Простыми словами

Это «Ctrl+Z» в документе. Но отправленное письмо не вернуть. С выпуском так же: вернуть код легко, удалённый столбец — нет.

## Как это работает

1. Точная версия каждого выпуска хранится.
2. При проблеме сначала откат, потом поиск причины.
3. Изменения базы только добавляют, чтобы старый код работал.
4. Если можно выключить флагом, это самый быстрый путь.

## Реальный сценарий

Пятница, 18:40, после выпуска не работает кнопка заказа. Разработчик 50 минут ищет причину, продажи теряются. Откат на Vercel или через `git revert` занимает 1–3 минуты. Причину спокойно найдут в понедельник.

## Когда это нужно

- **Нужно:** в каждом живом проекте с первого выпуска
- **Пока не нужно:** для необратимых действий (отправка писем): там нужна проверка заранее.

## Где здесь ошибается ИИ

- Во время проблемы пишет исправление за исправлением вместо отката.
- Откатывает код и забывает миграцию.
- Не учитывает, что мобильное приложение не откатить: нужен выключатель на сервере.

## Чек-лист

- [ ] Команда отката записана и занимает меньше 5 минут
- [ ] Последняя миграция не ломает старый код
- [ ] Это умеет каждый в команде

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Rollbacks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the exact steps and time needed to undo the last release, including database, config, caches and mobile clients
2. PLAN (wait for my approval): choose the default way back per kind of change and who may do it
3. TEST: undo a release in staging, time it and check that data written by the new version is still readable

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Связанные темы:** [Флаги функций](feature-flags.md) · [Миграции базы данных](../05-databases-and-data/database-migrations.md) · [Сине-зелёный выпуск](blue-green-deployments.md) · [Инциденты в рабочей среде](../07-observability-and-operations/production-incidents.md)

---

← [Постепенное обновление](rolling-deployments.md) · [Развёртывание и CI/CD](README.md) · [Инфраструктура как код](infrastructure-as-code.md) →
