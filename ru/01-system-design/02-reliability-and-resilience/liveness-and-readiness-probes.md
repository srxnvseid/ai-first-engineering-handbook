[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/liveness-and-readiness-probes.md) · **Русский**

# Пробы liveness и readiness (Liveness and readiness probes)

> Два вопроса Kubernetes: «Процесс жив?» и «Может ли он сейчас работать?»

## Простыми словами

Продавец на месте, сердце бьётся (liveness), но касса ещё не открыта (readiness). Покупателей к нему не отправляют, но и не увольняют.

## Как это работает

1. **Startup:** даёт приложению время на запуск.
2. **Liveness:** нет ответа — контейнер перезапускается.
3. **Readiness:** нет ответа — только приостанавливается трафик.
4. Поэтому базу может проверять readiness, но никогда liveness.

### Пример кода

```yaml
startupProbe:            # gives a slow app up to 60 s to start
  httpGet: { path: /healthz, port: 3000 }
  periodSeconds: 5
  failureThreshold: 12
livenessProbe:           # failed: restart the container
  httpGet: { path: /healthz, port: 3000 }
  periodSeconds: 10
  failureThreshold: 3
readinessProbe:          # failed: stop sending traffic, do not restart
  httpGet: { path: /readyz, port: 3000 }
  periodSeconds: 5
  failureThreshold: 2
```

## Реальный сценарий

Java-приложение стартует 40 секунд, а liveness сдаётся после 3 неудач за 30 секунд. Контейнер никогда не запускается и бесконечно рестартует (CrashLoopBackOff). `startupProbe` на 60 секунд снимает проблему.

## Когда это нужно

- **Нужно:** у вас Kubernetes или похожий оркестратор
- **Пока не нужно:** Vercel, Railway, Cloud Run: хватит одного адреса проверки.

## Где здесь ошибается ИИ

- Проверяет базу в liveness: база замедлилась — рестартуют все поды.
- Использует один адрес для обеих проб.
- Ставит пороги наугад, не измерив время запуска.

## Чек-лист

- [ ] Liveness не трогает внешние сервисы
- [ ] У медленно стартующих приложений есть startupProbe
- [ ] Пороги основаны на измеренном времени запуска

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Liveness and readiness probes" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the probe settings and the code behind each path, and list dependencies touched by liveness
2. PLAN (wait for my approval): propose separate startup, readiness and liveness paths with thresholds
3. TEST: slow the database for 60 seconds in staging and expect no restarts, only paused traffic

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [13 - Liveness и Readiness Probes в Kubernetes](https://www.youtube.com/watch?v=BgADHZ2JTUM) — BAKAVETS, 18:12 (RU)
- ▶ [Kubernetes Health Checks: Liveness vs. Readiness vs. Startup Probe](https://www.youtube.com/watch?v=fqfieWP1jY4) — Anton Putra, 2:35 (EN)

**Связанные темы:** [Проверки здоровья](health-checks.md) · [Kubernetes](../06-deployment-and-cicd/kubernetes.md) · [Постепенное обновление](../06-deployment-and-cicd/rolling-deployments.md)

---

← [Проверки здоровья](health-checks.md) · [Надёжность и устойчивость](README.md) · [Переключение на резерв](failover.md) →
