[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/postmortems.md) · [English](../../../en/01-system-design/07-observability-and-operations/postmortems.md) · **Русский**

# Постмортемы (разбор инцидента) (Postmortems)

> Записать, чему научил инцидент, не ища виноватого.

## Простыми словами

Когда расследуют авиакатастрофу, спрашивают не «кто ошибся?», а «почему система это допустила?». Поэтому летать безопасно.

## Как это работает

1. Хронология пишется по фактам.
2. Влияние — в цифрах: сколько людей, времени, денег.
3. Вопрос «почему это стало возможно?» задают несколько раз.
4. Не больше 5 задач, у каждой владелец и срок.

### Пример кода

```markdown
## 12 March: checkout down for 38 minutes
**Impact:** 214 failed payments, about 9,600 AZN delayed
**Timeline:** 14:02 release → 14:09 first complaint → 14:31 rollback → 14:40 normal
**Why it was possible:** the migration renamed a column still used by the old version
**What helped / what slowed us:** quick rollback / no alert on failed payments
**Actions:** alert on payment errors (Leyla, 15 March) · expand-contract rule in CI (Rauf, 20 March)
```

## Реальный сценарий

Разработчик по ошибке удалил таблицу в боевой базе. Если сказать «будь внимательнее», через 3 месяца это сделает другой. Разбор показывает: адреса тестовой и боевой базы отличаются одной буквой, а право удалять есть у всех. Два изменения закрывают это навсегда.

## Когда это нужно

- **Нужно:** после каждого случая, который задел или почти задел пользователей
- **Пока не нужно:** мелкая ошибка без последствий.

## Где здесь ошибается ИИ

- Пишет причиной «человеческий фактор» и останавливается.
- Выдумывает хронологию без ссылок на логи.
- Пишет 20 задач, и ни одна не сделана.

## Чек-лист

- [ ] В тексте никого не обвиняют по имени
- [ ] У каждой задачи есть владелец и срок
- [ ] Через месяц проверяют

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Postmortems" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the last incident and rebuild the timeline from logs, releases and messages, separating facts from guesses
2. PLAN (wait for my approval): write a blameless report with impact, contributing causes and at most five actions with owner and date
3. TEST: after a month check which actions are done and whether the same problem could happen again

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Blameless Postmortem Culture In Software Engineering](https://www.youtube.com/watch?v=Fv0nwb1Qn6A) — Clément Mihailescu, 9:23 (EN)

**Связанные темы:** [Инциденты в рабочей среде](production-incidents.md) · [Бюджет ошибок](error-budgets.md) · [Дежурство](on-call.md)

---

← [Дежурство](on-call.md) · [Наблюдаемость и эксплуатация](README.md)
