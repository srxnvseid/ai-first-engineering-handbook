[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/load-balancing.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/load-balancing.md) · **Русский**

# Балансировка нагрузки (Load balancing)

> Распределение входящих запросов между несколькими серверами.

## Простыми словами

В супермаркете пять касс. Сотрудник на входе направляет каждого покупателя в самую короткую очередь и никогда — к закрытой кассе. Балансировщик и есть этот сотрудник.

## Как это работает

1. Пользователи обращаются по одному адресу, и он принадлежит балансировщику.
2. Тот передаёт запрос серверу: по очереди (round robin), наименее занятому (least connections) или по личности пользователя (hash).
3. Каждые несколько секунд он проверяет серверы и убирает те, что не отвечают.
4. L4-балансировщик видит только адрес и порт, L7 читает ещё URL и заголовки.

```mermaid
flowchart LR
U[Пользователи] --> LB[Load balancer]
LB --> S1[Server 1 ✅]
LB --> S2[Server 2 ✅]
LB -. проверка не прошла .-> S3[Server 3 ❌]
```

## Реальный сценарий

У платформы курсов один сервер. В 20:00 начинается живой урок, приходят 3 000 студентов, и сервер зависает. Добавляют второй сервер и балансировщик перед ними. Теперь при обновлении или падении одного работает другой, и студенты ничего не замечают.

## Когда это нужно

- **Нужно:** у вас больше одного сервера или нужны обновления без простоя
- **Пока не нужно:** вы используете Vercel, Cloudflare Workers или Cloud Run: они делают это сами.

## Где здесь ошибается ИИ

- Хранит сессии в памяти сервера, и пользователь на втором сервере оказывается разлогинен.
- Пишет загруженные файлы на диск сервера, а другой сервер их не находит.
- Проверяет только открытый порт вместо настоящей проверки здоровья.

## Чек-лист

- [ ] Сайт работает при отключении любого одного сервера
- [ ] Сессии и файлы лежат в общем месте (база, Redis, R2/S3)
- [ ] Проверка здоровья вызывает реальный endpoint

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Load balancing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find state that lives on one server (sessions, uploads, in-memory queues), missing health checks and hard-coded server addresses
2. PLAN (wait for my approval): choose the balancing method, health check path, timeouts and where sessions move
3. TEST: stop one of two servers during load and expect no failed requests after the health check interval

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое балансировщик / Урок 30 / Уровни балансировки, алгоритмы балансровки](https://www.youtube.com/watch?v=tCvJW-IYZr8) — Лёша Маршал, 17:40 (RU)
- ▶ [What is a Load Balancer?](https://www.youtube.com/watch?v=sCR3SAVdyCc) — IBM Technology, 8:22 (EN)

**Связанные темы:** [Горизонтальное масштабирование](horizontal-scaling.md) · [Проверки здоровья](../02-reliability-and-resilience/health-checks.md) · [Обратный прокси](reverse-proxies.md) · [Автомасштабирование](autoscaling.md)

---

← [Кэширование](caching.md) · [Трафик и масштабирование](README.md) · [Обратный прокси](reverse-proxies.md) →
