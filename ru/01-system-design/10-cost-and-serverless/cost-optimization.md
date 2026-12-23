[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/cost-optimization.md) · [English](../../../en/01-system-design/10-cost-and-serverless/cost-optimization.md) · **Русский**

# Оптимизация расходов (Cost optimization)

> Делать ту же работу за меньшие деньги без потери качества.

## Простыми словами

Вырос счёт за воду. Сначала находят капающий кран, потом сокращают душ. Экономить без измерений — значит не заметить кран.

## Как это работает

1. **Посмотреть:** найти 5 самых больших строк счёта.
2. **Выключить:** ненужные базы, старые тестовые среды, диски.
3. **Уменьшить:** сервер с загрузкой 10%, большие картинки, длинный промпт в каждом запросе.
4. **Сменить:** годовой план для постоянной нагрузки; хранилище с бесплатной отдачей (R2) при большом трафике.

## Реальный сценарий

Небольшое ИИ-приложение стоит 640 $ в месяц. Счёт показывает: 410 $ — модель, потому что к каждому вопросу идёт инструкция на 12 страниц. Кэш промпта и маленькая модель для простых вопросов снижают 640 до 190. Разницы никто не замечает.

## Когда это нужно

- **Нужно:** счёт больше 50 $ в месяц или быстро растёт
- **Пока не нужно:** вы ещё на бесплатных планах: поставьте оповещение о лимите.

## Где здесь ошибается ИИ

- Предлагает двухнедельный переезд ради 5 $.
- Смотрит только на серверы и не видит трафик, логи и токены ИИ.
- Пишет старые цены по памяти: пусть проверит официальную страницу.

## Чек-лист

- [ ] У каждого платного сервиса есть предел или оповещение
- [ ] Известна месячная стоимость одного пользователя
- [ ] Счёт читают раз в месяц

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Cost optimization" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the last three invoices and list the five largest lines, what drives each one, unused resources and services with no spending cap
2. PLAN (wait for my approval): propose savings ordered by money saved per hour of work, and the risk of each
3. TEST: apply one saving, then compare cost and speed for a week before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как на практике оптимизировать расходы на облако с помощью FinOps / Вячеслав Бессонов (Hilbert Team)](https://www.youtube.com/watch?v=Amfy0nWsTf0) — HighLoad Channel, 45:08 (RU)
- ▶ [Cloud Cost Optimization Strategy Explained – FinOps](https://www.youtube.com/watch?v=B3kC9gBqO88) — Abhishek.Veeramalla, 17:29 (EN)

**Связанные темы:** [Кэш промпта и цена ИИ](../../03-ai-systems/prompt-caching-and-cost.md) · [Ограничения serverless](serverless-limits.md) · [Кэширование](../01-traffic-and-scalability/caching.md) · [Расчёт мощности](../../02-architecture/capacity-planning.md)

---

[Расходы и serverless](README.md) · [Холодный старт](cold-starts.md) →
