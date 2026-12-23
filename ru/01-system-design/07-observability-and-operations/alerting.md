[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/alerting.md) · [English](../../../en/01-system-design/07-observability-and-operations/alerting.md) · **Русский**

# Оповещения (Alerting)

> Сообщить нужному человеку в нужное время, что что-то не так.

## Простыми словами

Если датчик дыма звенит при каждом тосте, вы его выключите, и в настоящем пожаре он промолчит. Ценность оповещения в том, что оно редкое и верное.

## Как это работает

1. Оповещайте о том, что чувствует пользователь: доля ошибок, медлительность, остановка оплат.
2. **Срочное:** будит ночью и требует действий. **Обычное:** смотрят утром.
3. В тексте — что случилось, насколько серьёзно и первый шаг.
4. Оповещение, по которому никто не действует, удаляют.

## Реальный сценарий

В канал приходит 120 оповещений в день, все его заглушили. Настоящая остановка оплат — 121-е, и 5 часов её не видят. Команда сокращает 34 правила до 5. Теперь каждый звук замечают.

## Когда это нужно

- **Нужно:** в живой системе, начните с 1–3 важных
- **Пока не нужно:** некому отвечать: сначала назначьте дежурство.

## Где здесь ошибается ИИ

- Ставит оповещения на CPU и память, а не на влияние на людей.
- Звонит из-за минутного скачка.
- В тексте только «Error threshold exceeded».

## Чек-лист

- [ ] У каждого оповещения есть понятный первый шаг
- [ ] Срочных за неделю мало
- [ ] Сам канал оповещений проверяется

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Alerting" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every alert with how often it fired in 30 days and what was done, and mark those with no action
2. PLAN (wait for my approval): keep, change or delete each one, and define severity, channel and a short runbook link
3. TEST: trigger each remaining alert on purpose and check that it reaches the right person with enough detail

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [11. Метрики бэкенда, мониторинг и алертинг – Иван Цыбулин](https://www.youtube.com/watch?v=MJuIpcN7eWI) — Yandex for Developers, 1:34:55 (RU)
- ▶ [SRE Golden Signals Explained](https://www.youtube.com/watch?v=-U9E1PhrM3o) — IBM Technology, 5:43 (EN)

**Связанные темы:** [SLO (целевой уровень)](slos.md) · [Дежурство](on-call.md) · [Мониторинг](monitoring.md) · [Бюджет ошибок](error-budgets.md)

---

← [Метрики](metrics.md) · [Наблюдаемость и эксплуатация](README.md) · [SLO (целевой уровень)](slos.md) →
