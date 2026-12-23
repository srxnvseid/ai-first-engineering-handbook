[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/slos.md) · [English](../../../en/01-system-design/07-observability-and-operations/slos.md) · **Русский**

# SLO (целевой уровень) (SLOs)

> Записать цифрами, насколько хорошо должен работать сервис.

## Простыми словами

Пиццерия говорит не «быстро привезём», а «95% заказов приходят за 40 минут». Это обещание можно измерить. Не 100%, ведь бывают дождь и пробки.

## Как это работает

1. **SLI** — измерение: доля успешных платежей.
2. **SLO** — цель: 99,5% за 30 дней.
3. **SLA** — договор с клиентом, за нарушение штраф.
4. 99,9% — это около 43 минут простоя в месяц, 99,99% — около 4.

## Реальный сценарий

Руководитель говорит: «Не должно падать никогда». Команда показывает цены: 99,9% возможно с нынешней схемой, а 99,99% требует второго региона и ночных смен, расходы в 4 раза выше. Руководитель выбирает 99,9%.

## Когда это нужно

- **Нужно:** команда спорит «скорость или надёжность?»
- **Пока не нужно:** у продукта ещё нет пользователей.

## Где здесь ошибается ИИ

- Пишет 99,999% без причины.
- Ставит цель для сервера, а не для пути пользователя.
- Назначает цель, не измерив.

## Чек-лист

- [ ] Цель основана на реальных измерениях
- [ ] Указан период (30 дней)
- [ ] Согласовано, что делать при нарушении

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "SLOs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the user journeys that matter most and what they achieved over the last 30 days
2. PLAN (wait for my approval): propose one or two SLOs per journey with window, measuring point and owner, slightly below what is really achieved
3. TEST: replay last month's incidents against them and check that painful ones break the target and harmless ones do not

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Лекторий по SRE: SLA, SLO, SLI](https://www.youtube.com/watch?v=saPCQqejo7M) — Т-Образование, 39:44 (RU)
- ▶ [SLO vs SLI vs SLA vs Error Budget – Google SRE in Plain English](https://www.youtube.com/watch?v=Akri1BlGp10) — Tech Tutorials with Piyush, 19:15 (EN)

**Связанные темы:** [SLI (измеряемый показатель)](slis.md) · [Бюджет ошибок](error-budgets.md) · [Оповещения](alerting.md)

---

← [Оповещения](alerting.md) · [Наблюдаемость и эксплуатация](README.md) · [SLI (измеряемый показатель)](slis.md) →
