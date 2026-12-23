[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/service-discovery.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/service-discovery.md) · **Русский**

# Обнаружение сервисов (Service discovery)

> Сервисы автоматически находят текущие адреса друг друга.

## Простыми словами

Друг часто переезжает. Вместо того чтобы помнить адрес, вы ищете имя в телефоне, а номер обновляется сам.

## Как это работает

1. Контейнеры появляются и исчезают, IP меняются.
2. У каждого сервиса есть постоянное имя: `http://orders`.
3. DNS платформы превращает имя в адрес живой копии.
4. Kubernetes, Docker Compose, Railway и Fly.io дают это внутри сразу.

## Реальный сценарий

В коде написано `http://10.0.3.17:4000`. После перезапуска адрес стал 10.0.3.22, и сервис оплаты сообщает «заказы не работают». Замена на `http://orders:4000` закрывает этот тип ошибок навсегда.

## Когда это нужно

- **Нужно:** два и более внутренних сервиса вызывают друг друга
- **Пока не нужно:** одно приложение и управляемая база.

## Где здесь ошибается ИИ

- Пишет в код IP или `localhost`.
- Забывает, что внутри контейнера `localhost` — это сам контейнер.
- Предлагает Consul для 3 сервисов.

## Чек-лист

- [ ] В коде имена, а не IP
- [ ] Внутренние адреса не открываются снаружи
- [ ] На мёртвые копии запросы не идут

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Service discovery" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find hard-coded addresses and ports, long DNS caching in clients and calls that keep using dead instances
2. PLAN (wait for my approval): choose platform DNS, a registry or fixed internal names, with cache times and health checks
3. TEST: replace an instance during load and check how long calls still go to the old address

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is Service Discovery?](https://www.youtube.com/watch?v=v4u7m2Im7ng) — A Dev' Story, 8:40 (EN)

**Связанные темы:** [DNS](../09-networking-and-protocols/dns.md) · [Балансировка нагрузки](../01-traffic-and-scalability/load-balancing.md) · [Kubernetes](kubernetes.md) · [Проверки здоровья](../02-reliability-and-resilience/health-checks.md)

---

← [Kubernetes](kubernetes.md) · [Развёртывание и CI/CD](README.md) · [Флаги функций](feature-flags.md) →
