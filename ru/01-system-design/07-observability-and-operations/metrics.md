[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/metrics.md) · [English](../../../en/01-system-design/07-observability-and-operations/metrics.md) · **Русский**

# Метрики (Metrics)

> Числа, собранные во времени: количество, скорость, размер.

## Простыми словами

Врач каждый день измеряет давление и записывает. Одно измерение говорит мало, график за месяц — много.

## Как это работает

1. **Счётчик:** только растёт (число заказов).
2. **Датчик (gauge):** растёт и падает (длина очереди).
3. **Гистограмма:** распределение (время ответа), из неё считают p95 и p99.
4. Метки позволяют делить: маршрут, статус. Значений у метки должно быть мало.

### Пример кода

```ts
import { Counter, Histogram } from "prom-client";

const orders = new Counter({ name: "orders_total", help: "Orders", labelNames: ["status"] });
const duration = new Histogram({
  name: "http_duration_seconds", help: "Response time",
  labelNames: ["route", "status"],            // few possible values: good
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],    // userId as a label: never
});
```

## Реальный сценарий

Команда не понимает, почему выросли расходы на ИИ. Счётчик `llm_tokens_total` с меткой `feature` показывает: 70% уходит на автоконспект, которым никто не пользуется. Его выключают.

## Когда это нужно

- **Нужно:** ваш вопрос — «сколько?» и «с какого момента?»
- **Пока не нужно:** «что было у этого пользователя?» — это к логам.

## Где здесь ошибается ИИ

- Делает меткой ID пользователя и создаёт миллионы рядов.
- Показывает среднее время, а не p95.
- Собирает 200 метрик, на которые никто не смотрит.

## Чек-лист

- [ ] У каждой метки мало значений
- [ ] Время измеряется гистограммой
- [ ] Каждая метрика отвечает на вопрос

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Metrics" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list metrics with their type and labels, and mark labels with many values, averages used instead of percentiles, and metrics nobody uses
2. PLAN (wait for my approval): propose a small set per service (rate, errors, duration) and allowed labels
3. TEST: send known traffic and check that counts and percentiles match what was sent

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Prometheus - Все Основы Мониторинга, как всё это работает и зачем он вообще нужен?](https://www.youtube.com/watch?v=oThZ_BEp-6o) — ADV-IT, 19:06 (RU)
- ▶ [How Prometheus Monitoring works – Prometheus Architecture explained](https://www.youtube.com/watch?v=h4Sl21AKiDg) — TechWorld with Nana, 21:31 (EN)

**Связанные темы:** [Мониторинг](monitoring.md) · [SLI (измеряемый показатель)](slis.md) · [Задержка p99](../09-networking-and-protocols/p99-latency.md)

---

← [Распределённая трассировка](distributed-tracing.md) · [Наблюдаемость и эксплуатация](README.md) · [Оповещения](alerting.md) →
