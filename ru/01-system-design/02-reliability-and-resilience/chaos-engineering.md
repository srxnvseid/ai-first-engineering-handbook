[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/chaos-engineering.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/chaos-engineering.md) · **Русский**

# Хаос-инжиниринг (Chaos engineering)

> Намеренно и под контролем ломать систему, чтобы найти слабые места раньше пользователей.

## Простыми словами

В школе проводят пожарную тревогу. Пожара нет, но именно учения показывают, что запасной выход заперт.

## Как это работает

1. Пишем гипотезу: «Если Redis остановится, сайт замедлится, но работает».
2. В малом масштабе вызываем один сбой: гасим сервис или добавляем задержку.
3. Условие остановки и ответственный известны заранее.
4. Если результат отличается от гипотезы, заводим задачу.

## Реальный сценарий

Команда уверена, что сайт работает и без кэша. На стенде гасят Redis, и вход не открывается: сессии тоже лежали там. Лучше узнать это в среду днём, чем в ночь акции.

## Когда это нужно

- **Нужно:** есть запасные механизмы и нужно убедиться, что они работают
- **Пока не нужно:** ещё нет мониторинга и бэкапов: начните с них.

## Где здесь ошибается ИИ

- Предлагает начать с рабочей системы.
- Не пишет условие остановки.
- Ломает несколько вещей сразу, и причина неясна.

## Чек-лист

- [ ] Записаны гипотеза и условие остановки
- [ ] Первый запуск не на рабочей системе
- [ ] Находки стали задачами

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Chaos engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the assumptions we make about failures ("if Redis is down, the site still works") and mark the ones never tested
2. PLAN (wait for my approval): design one small experiment with a hypothesis, limited scope, stop condition and owner
3. TEST: run it in staging first and compare the result with the hypothesis

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Chaos Engineering: Роняем прод, чтобы стать сильнее – «В SREду на кухне» – AvitoTech](https://www.youtube.com/watch?v=UeZtZMeonnY) — AvitoTech, 49:31 (RU)
- ▶ [What is Chaos Monkey?](https://www.youtube.com/watch?v=hubE-wqGSzU) — Reliability Engineering, 5:31 (EN)

**Связанные темы:** [Предохранитель](circuit-breakers.md) · [Переключение на резерв](failover.md) · [Наблюдаемость](../07-observability-and-operations/observability.md) · [Инциденты в рабочей среде](../07-observability-and-operations/production-incidents.md)

---

← [Резервные копии](backups.md) · [Надёжность и устойчивость](README.md) · [Развёртывание в нескольких регионах](multi-region-deployments.md) →
