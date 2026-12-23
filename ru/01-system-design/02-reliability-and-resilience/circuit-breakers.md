[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/circuit-breakers.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/circuit-breakers.md) · **Русский**

# Предохранитель (Circuit breakers)

> Временно не обращаться к упавшему сервису и сразу отдавать запасной ответ.

## Простыми словами

Как автомат в электрощитке: при замыкании он размыкает цепь, чтобы дом не сгорел. Позже вы проверяете, и если проблемы нет, включаете обратно.

## Как это работает

1. **Замкнут:** всё нормально, запросы проходят.
2. **Разомкнут:** ошибок подряд больше предела. Запрос не отправляется, сразу возвращается запасной ответ.
3. **Полуоткрыт:** через время пропускается один пробный запрос. Успех — цепь замыкается.

```mermaid
stateDiagram-v2
Closed --> Open: 5 ошибок подряд
Open --> HalfOpen: через 30 с
HalfOpen --> Closed: проба успешна
HalfOpen --> Open: проба неудачна
```

## Реальный сценарий

ИИ-помощник зависит от одного провайдера моделей. Тот падает, и каждый запрос ждёт 60 секунд. 200 пользователей держат 200 соединений, зависает и остальной сайт. Предохранитель размыкается после 5 ошибок: запросы сразу идут к другой модели, а основная проверяется раз в минуту.

## Когда это нужно

- **Нужно:** вы часто обращаетесь к внешним сервисам: оплата, ИИ, SMS
- **Пока не нужно:** внешних вызовов несколько в день: хватит таймаута и одного повтора.

## Где здесь ошибается ИИ

- Не пишет запасной ответ, и пользователь видит просто «500».
- Считает ошибки 400 (вина пользователя) и отключает рабочий сервис.
- Не говорит, что состояние у каждого сервера своё.

## Чек-лист

- [ ] Для каждого внешнего сервиса есть запасной ответ
- [ ] Считаются только таймауты и 5xx
- [ ] При размыкании приходит оповещение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Circuit breakers" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every outside dependency (payments, AI, SMS, email) and what the user sees when each one fails or hangs
2. PLAN (wait for my approval): choose the error threshold, open time and fallback per dependency
3. TEST: block one dependency on purpose and expect a fast fallback, then restore it and expect automatic recovery

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Микросервисы падают? Нужен Circuit Breaker](https://www.youtube.com/watch?v=r0bTFRZS6n8) — balun.courses, 28:48 (RU)
- ▶ [11 Understanding the circuit breaker pattern - Spring Boot Microservices Level 2](https://www.youtube.com/watch?v=mJ8JSach2P4) — Java Brains, 7:12 (EN)

**Связанные темы:** [Таймауты](timeouts.md) · [Повторные попытки](retries.md) · [Переключение на резерв](failover.md) · [Выбор и маршрутизация моделей](../../03-ai-systems/model-routing.md)

---

[Надёжность и устойчивость](README.md) · [Таймауты](timeouts.md) →
