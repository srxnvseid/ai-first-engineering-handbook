[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/error-budgets.md) · [English](../../../en/01-system-design/07-observability-and-operations/error-budgets.md) · **Русский**

# Бюджет ошибок (Error budgets)

> Доля сбоев, которую допускает SLO, и правило, как её тратить.

## Простыми словами

Карманные деньги на месяц: 100 манатов. Если к 5-му числу потрачено 90, до конца месяца вы осторожны. Если деньги есть, можно рискнуть.

## Как это работает

1. При SLO 99,9% бюджет — 0,1%: около 43 минут в месяц.
2. Каждая ошибка и простой вычитаются из него.
3. Пока бюджет есть, вы быстро выпускаете новое.
4. Кончился — какое-то время только работа над надёжностью.

## Реальный сценарий

Продажи хотят новых функций, инженеры говорят «стоп», спор каждую неделю. С правилом бюджета решает цифра: к 12-му числу истрачено 80%, значит, на этой неделе чинят медленные запросы.

## Когда это нужно

- **Нужно:** есть SLO и споры о скорости выпусков
- **Пока не нужно:** в команде 1–2 человека.

## Где здесь ошибается ИИ

- Считает бюджет, но не пишет, что делать, когда он кончится.
- Считает неистраченный бюджет успехом: возможно, вы слишком осторожны.
- Смотрит только в конце месяца.

## Чек-лист

- [ ] Правило на одну страницу, руководство согласно
- [ ] Есть оповещение о быстром расходе
- [ ] За два месяца оно повлияло хотя бы на одно решение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Error budgets" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compute the budget for each SLO, what used it in the last 30 days, and what the team does today when it runs out
2. PLAN (wait for my approval): write a one-page policy with burn-rate alerts and what is paused at which level
3. TEST: replay the last two months and check that the policy would have changed the right decisions

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Error Budget: зачем продукту бюджет ошибок? – «В SREду на кухне» – AvitoTech](https://www.youtube.com/watch?v=pz0QkReLxMY) — AvitoTech, 44:15 (RU)
- ▶ [SLO vs SLI vs SLA vs Error Budget – Google SRE in Plain English](https://www.youtube.com/watch?v=Akri1BlGp10) — Tech Tutorials with Piyush, 19:15 (EN)

**Связанные темы:** [SLO (целевой уровень)](slos.md) · [Канареечный выпуск](../06-deployment-and-cicd/canary-releases.md) · [Постмортемы (разбор инцидента)](postmortems.md)

---

← [SLI (измеряемый показатель)](slis.md) · [Наблюдаемость и эксплуатация](README.md) · [Наблюдаемость](observability.md) →
