[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/observability.md) · [English](../../../en/01-system-design/07-observability-and-operations/observability.md) · **Русский**

# Наблюдаемость (Observability)

> Возможность понять, что происходит внутри системы, снаружи и без нового кода.

## Простыми словами

Мониторинг говорит «температура». Наблюдаемость даёт врачу анализ крови, рентген и историю, чтобы найти причину, даже если болезнь новая.

## Как это работает

1. Соединяются три источника: метрики, логи, трассы.
2. Их связывает общий номер (`trace_id`, `request_id`).
3. Можно задавать новые вопросы: «только iOS 18, только из Гянджи, только с большой корзиной?»
4. Маленькой команде хватит Sentry + PostHog + логов.

## Реальный сценарий

Жалоба: «Иногда сайт не работает». В мониторинге всё зелёное. Делим события по браузеру, стране и размеру корзины и видим: ошибка только при 40+ товарах, URL слишком длинный.

## Когда это нужно

- **Нужно:** ошибки сложные, причина неясна
- **Пока не нужно:** простой сайт: хватит отслеживания ошибок и доступности.

## Где здесь ошибается ИИ

- Считает покупку инструмента наблюдаемостью, а поля пустые.
- Ставит три инструмента без общего номера.
- Собирает всё, и счёт выше, чем за сервер.

## Чек-лист

- [ ] От оповещения к трассе и от трассы к логу — один клик
- [ ] В каждом событии есть версия, страна, устройство
- [ ] Задан месячный предел расходов

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Observability" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the last three hard-to-explain problems and list which question could not be answered from existing data
2. PLAN (wait for my approval): propose the smallest additions (fields, IDs, traces) that would answer them and what to stop collecting
3. TEST: let someone who did not write the code find a planted fault using only the tools, and time it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Наблюдаемость на максималках: говорим про главные тренды Observability](https://www.youtube.com/watch?v=zG_Wis09RjU) — 404 seconds, 6:50 (RU)
- ▶ [Observability vs. APM vs. Monitoring](https://www.youtube.com/watch?v=CAQ_a2-9UOI) — IBM Technology, 9:41 (EN)

**Связанные темы:** [Мониторинг](monitoring.md) · [Логирование](logging.md) · [Метрики](metrics.md) · [Распределённая трассировка](distributed-tracing.md)

---

← [Бюджет ошибок](error-budgets.md) · [Наблюдаемость и эксплуатация](README.md) · [Инциденты в рабочей среде](production-incidents.md) →
