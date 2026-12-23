[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/logging.md) · [English](../../../en/01-system-design/07-observability-and-operations/logging.md) · **Русский**

# Логирование (Logging)

> Записывать происходящее так, чтобы по записям можно было искать.

## Простыми словами

Судовой журнал: время, место, событие. После шторма вы узнаёте о случившемся из журнала, а не по памяти.

## Как это работает

1. Каждая запись — JSON: время, уровень, сообщение, поля.
2. Каждому запросу даётся `requestId`, он есть во всех его записях.
3. Уровни: `error` — чинить, `warn` — обратить внимание, `info` — важное событие, `debug` — только для разработки.
4. Пароли, токены и данные карт не пишутся никогда.

### Пример кода

```ts
import pino from "pino";
export const log = pino({
  redact: ["password", "token", "*.authorization", "card"],  // never written
});

log.info({ requestId, userId: user.id, orderId, ms: 142 }, "order created");
log.error({ requestId, err }, "payment provider failed");
```

## Реальный сценарий

Клиент пишет: «Вчера вечером не прошла оплата». В логе только слово «error», поиск идёт 2 часа. В JSON-логах вы ищете по `userId` и за 20 секунд видите ответ банка «лимит превышен».

## Когда это нужно

- **Нужно:** на любом живом сервере
- **Пока не нужно:** в локальном скрипте, где хватает `console.log`.

## Где здесь ошибается ИИ

- Пишет `catch {}`, и ошибка исчезает.
- Логирует весь объект пользователя вместе с хэшем пароля.
- Каждый шаг пишет как `info`, и логи дороже сервера.

## Чек-лист

- [ ] Логи в JSON, есть `requestId`
- [ ] Чувствительные поля скрываются автоматически
- [ ] Задан срок хранения

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Logging" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find free-text logs, errors swallowed by empty catch blocks, missing request IDs and personal data or keys in logs
2. PLAN (wait for my approval): propose JSON logs with a fixed set of fields, levels, redaction and retention
3. TEST: follow one failing request by its ID from the browser to the database and check that no secret is visible

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Мониторинг и Логи ПРОДАКШЕН уровня — Grafana + Loki + Prometheus + Promtail](https://www.youtube.com/watch?v=2JIyHNskK-c) — Артём Шумейко, 40:14 (RU)
- ▶ [12 Logging BEST Practices in 12 minutes](https://www.youtube.com/watch?v=I2mWnh66Bkg) — Better Stack, 12:00 (EN)

**Связанные темы:** [Распределённая трассировка](distributed-tracing.md) · [Наблюдаемость](observability.md) · [Управление секретами](../08-security/secrets-management.md)

---

← [Мониторинг](monitoring.md) · [Наблюдаемость и эксплуатация](README.md) · [Распределённая трассировка](distributed-tracing.md) →
