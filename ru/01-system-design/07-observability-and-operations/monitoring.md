[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/monitoring.md) · [English](../../../en/01-system-design/07-observability-and-operations/monitoring.md) · **Русский**

# Мониторинг (Monitoring)

> Постоянно следить за важными показателями и замечать, когда они выходят из нормы.

## Простыми словами

Приборная панель машины: скорость, топливо, температура. Она не показывает каждый винт, но вовремя говорит остановиться.

## Как это работает

1. Четыре главных сигнала: задержка, трафик, доля ошибок, заполненность.
2. Пятый — бизнес: заказы, регистрации, платежи в час.
3. На экране не больше 8 графиков.
4. Проверка снаружи (uptime) и измерения изнутри дополняют друг друга.

## Реальный сценарий

Серверы зелёные, ошибок нет, но заказы упали с 60 в час до 0: блокировщик рекламы прячет кнопку оплаты. Это видно только по бизнес-показателю.

## Когда это нужно

- **Нужно:** у сайта есть реальные пользователи
- **Пока не нужно:** личный эксперимент.

## Где здесь ошибается ИИ

- Строит панель из 40 графиков, на которую никто не смотрит.
- Следит за сервером, но не за продажами.
- Ставит мониторинг на тот же сервер: упадут вместе.

## Чек-лист

- [ ] Есть четыре сигнала и один бизнес-показатель
- [ ] Панель понятна с первого взгляда
- [ ] Мониторинг живёт отдельно

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Monitoring" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what is watched today (uptime, errors, latency, traffic, saturation, money flows) and the last three problems nobody noticed
2. PLAN (wait for my approval): propose one dashboard with at most eight charts and the free tools to feed it
3. TEST: cause a small failure and check that it shows within five minutes

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Prometheus - Все Основы Мониторинга, как всё это работает и зачем он вообще нужен?](https://www.youtube.com/watch?v=oThZ_BEp-6o) — ADV-IT, 19:06 (RU)
- ▶ [How Prometheus Monitoring works – Prometheus Architecture explained](https://www.youtube.com/watch?v=h4Sl21AKiDg) — TechWorld with Nana, 21:31 (EN)

**Связанные темы:** [Метрики](metrics.md) · [Оповещения](alerting.md) · [Проверки здоровья](../02-reliability-and-resilience/health-checks.md) · [Наблюдаемость](observability.md)

---

[Наблюдаемость и эксплуатация](README.md) · [Логирование](logging.md) →
