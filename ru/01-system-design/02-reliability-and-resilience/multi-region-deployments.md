[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/multi-region-deployments.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/multi-region-deployments.md) · **Русский**

# Развёртывание в нескольких регионах (Multi-region deployments)

> Работа системы в нескольких точках мира: ради скорости, устойчивости или закона.

## Простыми словами

У вас филиал в Баку, и клиент из Гянджи едет 4 часа. Вы открываете филиал там. Дорога короче, но теперь остатки двух складов должны совпадать.

## Как это работает

1. **Активный-пассивный:** один регион работает, второй ждёт.
2. **Активный-активный:** работают оба, и согласовать записи трудно.
3. DNS или anycast направляет пользователя в ближайший регион.
4. Между континентами данные идут десятки и сотни миллисекунд.

```mermaid
flowchart LR
U1[Баку] --> EU[EU region]
U2[Нью-Йорк] --> US[US region]
EU <-->|replication, 90 ms| US
```

## Реальный сценарий

Стартап «выходит на мир» и ставит приложение в 3 региона, а база остаётся во Франкфурте. Сервер в США делает 6 запросов во Франкфурт на страницу, и сайт стал медленнее. Статика на CDN и один регион были бы быстрее и втрое дешевле.

## Когда это нужно

- **Нужно:** пользователи на разных континентах или потеря региона недопустима
- **Пока не нужно:** большинство пользователей в одном регионе: один регион и CDN.

## Где здесь ошибается ИИ

- Размножает приложение и не думает, где база.
- Предлагает active-active, но не говорит, что будет при изменении одной строки в двух регионах.
- Не считает цену межрегионального трафика.

## Чек-лист

- [ ] Ясно, где база и кто в неё пишет
- [ ] Межрегиональный трафик посчитан
- [ ] Потеря одного региона проверена

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Multi-region deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure where users are, latency per region, and which data must stay in a given country
2. PLAN (wait for my approval): compare one region plus CDN, read replicas abroad, and full multi-region by cost and complexity
3. TEST: simulate losing one region and record what still works and which writes are lost or in conflict

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Архитектура распределенных систем](https://www.youtube.com/watch?v=VoDGD_-d-Sg) — Yandex for Developers, 2:34:36 (RU)
- ▶ [This is why you need multi region deployments](https://www.youtube.com/watch?v=A4qFcKt0Fgo) — Web Dev Cody, 6:42 (EN)

**Связанные темы:** [Репликация](../05-databases-and-data/replication.md) · [Теорема CAP](../05-databases-and-data/cap-theorem.md) · [Задержка](../09-networking-and-protocols/latency.md) · [Переключение на резерв](failover.md)

---

← [Хаос-инжиниринг](chaos-engineering.md) · [Надёжность и устойчивость](README.md)
