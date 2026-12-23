[Azərbaycanca](../../az/02-architecture/systems-thinking.md) · [English](../../en/02-architecture/systems-thinking.md) · **Русский**

# Системное мышление (Systems thinking)

> Смотреть не на части, а на связи, петли и задержки между ними.

## Простыми словами

Вода в душе холодная, вы открываете горячую, эффект запаздывает, открываете ещё — и обжигаетесь. Ни кран, ни вода не виноваты. Проблема в задержке. Программы ведут себя так же.

## Как это работает

1. **Граница:** что входит в систему, а что нет?
2. **Поток:** что движется (запросы, деньги, данные) и где копится?
3. **Петля:** что усиливает само себя, а что успокаивает?
4. **Задержка:** сколько проходит от изменения до результата?
5. **Узкое место:** какая одна точка держит всех?

```mermaid
flowchart LR
A[Медленные ответы] -->|+| B[Люди жмут снова]
B -->|+| C[Нагрузка растёт]
C -->|+| A
```

## Реальный сценарий

В приложении курьеров опаздывает доставка. Команда берёт сервер мощнее — ничего не меняется. Прошли по потоку: рестораны видят заказ на 9 минут позже, потому что уведомление беззвучное. Один звуковой файл ускоряет доставку на 7 минут. Сервер проблемой не был.

## Когда это нужно

- **Нужно:** исправление не решает проблему или переносит её
- **Пока не нужно:** причина ясна и локальна, например опечатка.

## Где здесь ошибается ИИ

- Чинит часть, о которой спросили, и молчит о влиянии на соседнюю.
- Лечит симптом: увеличивает таймаут, не ищет причину.
- Улучшает одно число и не говорит, что другое ухудшилось.

## Чек-лист

- [ ] Есть схема системы на одну страницу
- [ ] Узкое место названо по имени
- [ ] Перед крупным изменением спрашивают «а что будет дальше?»

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Systems thinking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the parts of the system, what flows between them and what each one waits for, then find loops where a problem makes itself bigger
2. PLAN (wait for my approval): choose one place where a small change breaks the worst loop and name the side effects
3. TEST: measure the whole user journey for a week before and after the change, not only the changed part

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [СИСТЕМНОЕ МЫШЛЕНИЕ](https://www.youtube.com/watch?v=BhbxAdzr470) — Andrii Baumeister, 33:13 (RU)
- ▶ [Why Systems Thinking Is the Most Powerful Tech Skill](https://www.youtube.com/watch?v=hMarCPjGEuw) — Tiff In Tech, 7:22 (EN)

**Связанные темы:** [Экспоненциальная задержка](../01-system-design/02-reliability-and-resilience/exponential-backoff.md) · [Обратное давление](../01-system-design/01-traffic-and-scalability/backpressure.md) · [Расчёт мощности](capacity-planning.md)

---

[Архитектура и системное мышление](README.md) · [Сначала требования](requirements-first.md) →
