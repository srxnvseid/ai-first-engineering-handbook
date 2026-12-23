[Azərbaycanca](../../../az/01-system-design/08-security/ddos-protection.md) · [English](../../../en/01-system-design/08-security/ddos-protection.md) · **Русский**

# Защита от DDoS (DDoS protection)

> Выдержать попытки завалить сайт фальшивыми запросами.

## Простыми словами

В кафе входят 500 человек, ничего не покупают и занимают все столы. Настоящие клиенты остаются снаружи. Нужен кто-то на входе и очень большой зал.

## Как это работает

1. **Уровень сети:** огромный трафик забивает канал; его поглощает большая сеть вроде Cloudflare.
2. **Уровень приложения:** немного тяжёлых запросов изматывают сервер; помогают лимиты, кэш и проверка ботов.
3. В serverless сервер не падает, растёт счёт. Это «атака на кошелёк».
4. Поэтому предел расходов — тоже защита.

## Реальный сценарий

Конкурент шлёт на страницу поиска 300 запросов в секунду, каждый — 800 мс SQL. Трафик мал, а сайт лежит. Лимит по IP и кэш на 30 секунд возвращают сайт за 10 минут.

## Когда это нужно

- **Нужно:** для каждого публичного сайта, минимум бесплатный Cloudflare
- **Пока не нужно:** локальный проект.

## Где здесь ошибается ИИ

- Пишет защиту в коде самого сервера, когда канал уже забит.
- Оставляет IP сервера видимым в истории DNS.
- Не говорит о пределе расходов на платные API.

## Чек-лист

- [ ] DNS за Cloudflare или похожим сервисом
- [ ] У тяжёлых страниц отдельный лимит
- [ ] У всех платных сервисов есть оповещение о бюджете

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "DDoS protection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find what an attacker could make expensive (search, login, AI, image resizing, open origin address) and services billed per use with no cap
2. PLAN (wait for my approval): propose CDN in front, limits, caching, spending alerts and an "under attack" checklist
3. TEST: run an agreed load test on your own staging only and check that limits hold and costs stay below the cap

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [DDoS Attack Explained](https://www.youtube.com/watch?v=ilhGh9CEIwM) — PowerCert Animated Videos, 5:43 (EN)

**Связанные темы:** [WAF (экран веб-приложений)](waf.md) · [Ограничение запросов](../01-traffic-and-scalability/rate-limiting.md) · [CDN (сеть доставки контента)](../01-traffic-and-scalability/cdn.md) · [Оптимизация расходов](../10-cost-and-serverless/cost-optimization.md)

---

← [WAF (экран веб-приложений)](waf.md) · [Безопасность](README.md) · [CORS](cors.md) →
