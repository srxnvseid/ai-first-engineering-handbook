[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/rolling-deployments.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/rolling-deployments.md) · **Русский**

# Постепенное обновление (Rolling deployments)

> Обновлять серверы по одному, пока остальные работают.

## Простыми словами

Двигатели самолёта проверяют по одному, а не все сразу. В любой момент работающих хватает для полёта.

## Как это работает

1. Запускается одна копия новой версии, ждём её готовности.
2. Одну старую выводят из трафика, она заканчивает работу и гаснет.
3. Так до полного обновления.
4. Всё это время работают две версии.

### Пример кода

```ts
// Finish current work before the server stops
process.on("SIGTERM", async () => {
  isReady = false;                                   // /readyz now returns 503
  await new Promise((r) => setTimeout(r, 5_000));    // time for the balancer to notice
  server.close(async () => {                         // no new requests, finish old ones
    await pool.end();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 25_000).unref(); // last resort
});
```

## Реальный сценарий

При каждом выпуске 20–30 человек видят ошибку. Причина: по сигналу остановки (`SIGTERM`) сервер рвёт открытые запросы. Если он сначала сообщит «не готов», закончит текущее и только потом погаснет, ошибок станет ноль.

## Когда это нужно

- **Нужно:** есть минимум 2 копии, и версии уживаются вместе
- **Пока не нужно:** версии несовместимы: сине-зелёный выпуск.

## Где здесь ошибается ИИ

- Не обрабатывает `SIGTERM`.
- Сразу даёт трафик новой копии без проверки готовности.
- Забывает, что новый фронтенд может обратиться к старому API.

## Чек-лист

- [ ] Во время выпуска ноль ошибок
- [ ] Текущие запросы завершаются
- [ ] Две версии могут работать вместе час

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Rolling deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the update settings and shutdown code, and find requests, jobs and sockets cut during a release
2. PLAN (wait for my approval): choose how many instances change at once, readiness rules and shutdown time
3. TEST: release under constant load and expect zero failed requests

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Стратегия Деплоя для Эффективной Разработки // Демо-занятие курса «DevOps практики и инструменты»](https://www.youtube.com/watch?v=-9AQUiC3ktQ) — OTUS IT Онлайн - образование, 1:04:59 (RU)
- ▶ [Top 5 Most-Used Deployment Strategies](https://www.youtube.com/watch?v=AWVTKBUnoIg) — ByteByteGo, 10:00 (EN)

**Связанные темы:** [Пробы liveness и readiness](../02-reliability-and-resilience/liveness-and-readiness-probes.md) · [Сине-зелёный выпуск](blue-green-deployments.md) · [Балансировка нагрузки](../01-traffic-and-scalability/load-balancing.md)

---

← [Канареечный выпуск](canary-releases.md) · [Развёртывание и CI/CD](README.md) · [Откат](rollbacks.md) →
