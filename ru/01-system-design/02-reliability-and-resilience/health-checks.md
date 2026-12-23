[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/health-checks.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/health-checks.md) · **Русский**

# Проверки здоровья (Health checks)

> Небольшой адрес, который говорит «сервис работает», и система, которая его регулярно вызывает.

## Простыми словами

Врач проверяет пульс: пара секунд, но это говорит о главном. Полное обследование — другое дело, его не делают каждую минуту.

## Как это работает

1. `/healthz` показывает, что процесс отвечает.
2. `/readyz` показывает, что он подключён к базе и может принимать трафик.
3. Балансировщик или мониторинг вызывает его раз в 10–60 секунд.
4. После нескольких неудач подряд сервер исключают или шлют оповещение.

### Пример кода

```ts
// /healthz: is this process able to answer at all?
app.get("/healthz", (_req, res) => res.send("ok"));

// /readyz: may it receive traffic right now?
app.get("/readyz", async (_req, res) => {
  const db = await ping(pool, { timeoutMs: 1000 }).catch(() => false);
  res.status(db ? 200 : 503).json({ db });
});
```

## Реальный сценарий

Сайт падает в 02:00, а вы узнаёте от клиента в 09:00: семь часов без продаж. Бесплатный план Better Stack или UptimeRobot проверяет адрес каждые несколько минут, и в 02:05 приходит сообщение на телефон.

## Когда это нужно

- **Нужно:** в каждом проекте в интернете с первого дня
- **Пока не нужно:** в скрипте, который работает только у вас.

## Где здесь ошибается ИИ

- Всегда возвращает `200`, ничего не проверяя.
- Внутри проверки вызывает API оплаты и ИИ: они замедлились — и ваш сервер считается больным.
- Показывает в ответе версии, адреса или ключи.

## Чек-лист

- [ ] Есть внешний монитор доступности
- [ ] Проверка отвечает быстрее 1 секунды
- [ ] В ответе нет внутренних данных

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Health checks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find health endpoints that always return 200, call slow outside services, or leak versions and settings
2. PLAN (wait for my approval): propose one light check and one readiness check with short timeouts, plus an outside uptime monitor
3. TEST: stop the database and check which endpoint changes and how soon you are alerted

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как защитить свой сервис от падений? Health Check в Kubernetes и не только!](https://www.youtube.com/watch?v=ak_KBf74jb0) — Слёрм, 14:45 (RU)
- ▶ [Kubernetes Health Checks: Liveness vs. Readiness vs. Startup Probe](https://www.youtube.com/watch?v=fqfieWP1jY4) — Anton Putra, 2:35 (EN)

**Связанные темы:** [Пробы liveness и readiness](liveness-and-readiness-probes.md) · [Балансировка нагрузки](../01-traffic-and-scalability/load-balancing.md) · [Мониторинг](../07-observability-and-operations/monitoring.md) · [Оповещения](../07-observability-and-operations/alerting.md)

---

← [Идемпотентность](idempotency.md) · [Надёжность и устойчивость](README.md) · [Пробы liveness и readiness](liveness-and-readiness-probes.md) →
