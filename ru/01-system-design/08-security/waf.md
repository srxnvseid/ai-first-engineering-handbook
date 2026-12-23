[Azərbaycanca](../../../az/01-system-design/08-security/waf.md) · [English](../../../en/01-system-design/08-security/waf.md) · **Русский**

# WAF (экран веб-приложений)

> Фильтр перед сайтом, который не пропускает подозрительные запросы.

## Простыми словами

Сканер в аэропорту: увидел нож — вы не проходите. Он ловит не всё, поэтому дверь кабины защищена отдельно.

## Как это работает

1. Каждый запрос сверяют с правилами: известные атаки, плохие боты, страна.
2. Совпал — блокируют или проверяют.
3. При новой уязвимости готовые правила обновляются за часы.
4. Это дают Cloudflare, AWS WAF, Vercel Firewall.

## Реальный сценарий

Объявлена уязвимость в плагине WordPress. Обновление займёт два дня, а боты начинают искать через час. Готовое правило WAF выигрывает эти два дня. Это время, а не решение.

## Когда это нужно

- **Нужно:** есть публичный вход, оплата или админка
- **Пока не нужно:** инструмент только во внутренней сети.

## Где здесь ошибается ИИ

- Считает WAF заменой исправлению кода.
- Оставляет открытым настоящий IP сервера, и атакующий обходит WAF.
- Сразу включает блокировку и отрезает настоящих клиентов.

## Чек-лист

- [ ] Сервер принимает трафик только от CDN
- [ ] Новые правила сначала в режиме наблюдения
- [ ] Ошибочные блокировки проверяются

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "WAF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list public routes, current rules and what they blocked in 30 days, including wrongly blocked users
2. PLAN (wait for my approval): propose managed rules in log mode first, stricter rules for login, admin and AI routes, and hiding the origin server address
3. TEST: send harmless test patterns to your own site and check blocking, logging and that normal checkout still works

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как устроен один из крупнейших российских WAF  / Денис Кораблев (Positive Technologies)](https://www.youtube.com/watch?v=gWOH2GYI4EE) — HighLoad Channel, 37:20 (RU)
- ▶ [What is a Web Application Firewall (WAF)?](https://www.youtube.com/watch?v=p8CQcF_9280) — F5 DevCentral Community, 10:04 (EN)

**Связанные темы:** [Защита от DDoS](ddos-protection.md) · [Ограничение запросов](../01-traffic-and-scalability/rate-limiting.md) · [SQL-инъекция](sql-injection.md)

---

← [Шифрование при передаче](encryption-in-transit.md) · [Безопасность](README.md) · [Защита от DDoS](ddos-protection.md) →
