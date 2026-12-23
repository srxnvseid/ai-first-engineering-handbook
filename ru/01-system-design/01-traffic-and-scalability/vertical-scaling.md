[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/vertical-scaling.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/vertical-scaling.md) · **Русский**

# Вертикальное масштабирование (Vertical scaling)

> Дать тому же серверу больше CPU, памяти или диска, не меняя архитектуру.

## Простыми словами

Груз не помещается в маленькую машину. Вместо второго водителя вы покупаете машину побольше. Просто, но и у самой большой машины есть предел, а если она сломается, работа встанет.

## Как это работает

1. Сначала измерьте, какой ресурс кончается: CPU, RAM, диск, соединения.
2. Выберите в панели размер на ступень больше.
3. Сервер обычно перезапускается несколько минут.
4. Код не меняется, поэтому это хороший первый шаг.

## Реальный сценарий

Проект Supabase работает на Micro (1 ГБ RAM, 10 $ в месяц), и вечером запросы идут 2 секунды. Small (2 ГБ, 15 $) держит почти все таблицы в памяти, и время падает до 200 мс. Это намного дешевле двух недель работы над архитектурой.

## Когда это нужно

- **Нужно:** база замедляется, а до самого большого размера ещё далеко
- **Пока не нужно:** проблема в отсутствии индекса: большой сервер её только спрячет.

## Где здесь ошибается ИИ

- Сразу предлагает микросервисы и Kubernetes, хотя хватило бы одной ступени.
- Не учитывает перезапуск и меняет размер в час пик.
- Не говорит, что настройки Postgres или Node остались старыми после увеличения RAM.

## Чек-лист

- [ ] Вы в цифрах знаете, какой ресурс кончается
- [ ] Изменение делается в тихий час
- [ ] Вы знаете цену следующего размера

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Vertical scaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): collect CPU, memory, disk and connection use at peak and find the resource that runs out first
2. PLAN (wait for my approval): compare the next server size with fixing the slowest three queries, including price
3. TEST: repeat the same load before and after the change and compare p95 latency

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [1 000 000 пользователей: 8 шагов масштабирования](https://www.youtube.com/watch?v=bLzFRbeKqpI) — ArnurOps, 11:53 (RU)
- ▶ [Scalability Simply Explained in 10 Minutes](https://www.youtube.com/watch?v=EWS_CIxttVw) — ByteByteGo, 9:20 (EN)

**Связанные темы:** [Горизонтальное масштабирование](horizontal-scaling.md) · [Оптимизация запросов](../05-databases-and-data/query-optimization.md) · [Оптимизация расходов](../10-cost-and-serverless/cost-optimization.md) · [Расчёт мощности](../../02-architecture/capacity-planning.md)

---

← [Горизонтальное масштабирование](horizontal-scaling.md) · [Трафик и масштабирование](README.md) · [Обратное давление](backpressure.md) →
