[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/canary-releases.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/canary-releases.md) · **Русский**

# Канареечный выпуск (Canary releases)

> Дать новую версию сначала малой доле пользователей и расширять по цифрам.

## Простыми словами

Повар не раздаёт новый соус всему залу, а сначала двум столам. Понравился — в меню. Название от шахтёров: канарейка чувствовала опасный газ раньше людей.

## Как это работает

1. 5% трафика идёт на новую версию.
2. Доля ошибок, время ответа и продажи сравниваются со старой.
3. Хорошо — 25%, потом 100%.
4. Плохо — автоматически обратно к 0%.

```mermaid
flowchart LR
V[v2] --> A[5%] -->|30 мин хорошо| B[25%] --> C[100%]
A -. больше ошибок .-> R[0%]
```

## Реальный сценарий

Новая страница оплаты прячет кнопку на старых Android. При выпуске на 100% продажи час на 30% ниже. С канарейкой 5% ту же проблему находят за 20 минут, и она задевает меньше 1% людей.

## Когда это нужно

- **Нужно:** трафика и метрик достаточно
- **Пока не нужно:** 200 пользователей в день: 5% — это десять человек, разницы не увидеть.

## Где здесь ошибается ИИ

- Смотрит только на ошибки сервера, не на продажи.
- Перекидывает одного пользователя между версиями при каждом запросе.
- Делает выводы по малому трафику.

## Чек-лист

- [ ] Условие остановки записано числом
- [ ] Пользователь остаётся на одной версии
- [ ] Есть и бизнес-показатель

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Canary releases" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check how a bad release is noticed today and how many users it reaches
2. PLAN (wait for my approval): choose rollout steps, the comparison metrics, minimum traffic per step and automatic stop rules
3. TEST: release a version with a 5% error rate in staging and check that the rollout stops by itself

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Связанные темы:** [Флаги функций](feature-flags.md) · [Сине-зелёный выпуск](blue-green-deployments.md) · [SLI (измеряемый показатель)](../07-observability-and-operations/slis.md) · [Откат](rollbacks.md)

---

← [Сине-зелёный выпуск](blue-green-deployments.md) · [Развёртывание и CI/CD](README.md) · [Постепенное обновление](rolling-deployments.md) →
