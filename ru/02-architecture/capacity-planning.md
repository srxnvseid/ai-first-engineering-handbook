[Azərbaycanca](../../az/02-architecture/capacity-planning.md) · [English](../../en/02-architecture/capacity-planning.md) · **Русский**

# Расчёт мощности (Capacity planning)

> Прикинуть на бумаге, сколько нагрузки, места и денег потребует система.

## Простыми словами

На свадьбу придут 200 гостей. Сколько они съедят, точно неизвестно, но расчёт «200 человек по 2 куска» спасает от ошибки между 10 и 100 тортами.

## Как это работает

1. Переведите пользователей в день в запросы в день.
2. Разделите на 86 400 — это среднее в секунду.
3. Для пика умножьте на 3–10.
4. Так же посчитайте место, трафик и токены ИИ.
5. Сравните с лимитами планов: что заполнится первым?

### Пример кода

```text
Daily users            20,000
Requests per user      30            -> 600,000 a day
Average                600,000 / 86,400 s       = 7 per second
Peak (x5)                                       = 35 per second
Database size          2 KB x 50,000 new rows   = 100 MB a day, 36 GB a year
Traffic                600,000 x 50 KB          = 30 GB a day, 900 GB a month
AI                     5,000 chats x 6,000 tokens in, 500 out a day
                       = 30M in + 2.5M out      -> at $2 / $10 per 1M: $85 a day
```

## Реальный сценарий

Расчёт выше показывает: сервер не проблема (35 запросов в секунду выдержит самый маленький), а ИИ стоит 85 $ в день, 2 550 $ в месяц. Значит, время нужно тратить на кэш промпта и модель поменьше, а не на серверы. Вывод получен за 5 минут.

## Когда это нужно

- **Нужно:** в начале, перед рекламой, при выборе плана
- **Пока не нужно:** тест на 10 человек.

## Где здесь ошибается ИИ

- Проектирует «на миллионы», хотя вы сказали 200.
- Путает байты и биты, КБ и МБ: просите показать расчёт по шагам.
- Совсем забывает цену токенов ИИ.

## Чек-лист

- [ ] Записаны средняя и пиковая нагрузка
- [ ] Известно, какой лимит заполнится первым
- [ ] Посчитана месячная стоимость одного пользователя

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Capacity planning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the user numbers and calculate average and peak requests, database growth, traffic and AI tokens per day and month, showing every step
2. PLAN (wait for my approval): compare each result with the current limits and prices of my services and mark what breaks first at 2x and 10x
3. TEST: load test the part that breaks first and compare the real limit with the estimate

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [System Design на собеседовании: ошибки, которые тебя топят](https://www.youtube.com/watch?v=MKNg7gwnUX0) — AvitoTech, 31:59 (RU)
- ▶ [Back-Of-The-Envelope Estimation / Capacity Planning](https://www.youtube.com/watch?v=UC5xf8FbdJc) — ByteByteGo, 8:32 (EN)

**Связанные темы:** [Пропускная способность](../01-system-design/09-networking-and-protocols/throughput.md) · [Оптимизация расходов](../01-system-design/10-cost-and-serverless/cost-optimization.md) · [Сначала требования](requirements-first.md) · [Вертикальное масштабирование](../01-system-design/01-traffic-and-scalability/vertical-scaling.md)

---

← [Сначала требования](requirements-first.md) · [Архитектура и системное мышление](README.md) · [Выбор стека](choose-a-stack.md) →
