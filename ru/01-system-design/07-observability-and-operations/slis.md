[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/slis.md) · [English](../../../en/01-system-design/07-observability-and-operations/slis.md) · **Русский**

# SLI (измеряемый показатель) (SLIs)

> Точное измерение: получил ли пользователь хороший сервис.

## Простыми словами

В кафе нельзя просто сказать «обслуживание хорошее». А вопрос «какая доля кофе подана быстрее 5 минут?» даёт число.

## Как это работает

1. Формула простая: хорошие события ÷ все события.
2. «Хорошее» описано точно: без ошибки и быстрее 2 секунд.
3. Измеряют ближе к пользователю, а не внутри сервера.
4. В ИИ-продуктах измеряют и качество: долю верных ответов.

### Пример кода

```sql
-- share of good checkout requests in the last 30 days
select round(100.0 * count(*) filter (where status < 500 and duration_ms < 2000)
             / count(*), 2) as good_percent
from http_requests
where route = '/checkout' and created_at > now() - interval '30 days';
```

## Реальный сценарий

Сервер показывает «работает 99,99%», а клиенты жалуются. Причина: он считает только дошедшие запросы, а ошибки CDN до него не доходят. Измерили в браузере — настоящая цифра 97,8%.

## Когда это нужно

- **Нужно:** вы хотите поставить SLO
- **Пока не нужно:** нет даже простой проверки доступности.

## Где здесь ошибается ИИ

- Называет SLI загрузку CPU.
- Считает ботов и проверки здоровья, и процент выглядит лучше.
- Считает успехом API, который отдаёт `200` с текстом ошибки.

## Чек-лист

- [ ] «Хорошее» определено одним предложением
- [ ] Измерено со стороны пользователя
- [ ] Сверено с реальными жалобами

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "SLIs" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): choose the 2 or 3 most important user actions and check what is measured now, where, and which failures are invisible
2. PLAN (wait for my approval): define each SLI as good events divided by all valid events, with exact rules for what is excluded
3. TEST: compare the number with real complaints from the same period

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [SLO, инциденты и прод: где заканчивается DevOps и начинается SRE – «В SREду на кухне» – AvitoTech](https://www.youtube.com/watch?v=OOWxI_dKTWI) — AvitoTech, 1:09:54 (RU)
- ▶ [Getting started with SLOs](https://www.youtube.com/watch?v=U53wC2A75Is) — Google Cloud Tech, 8:13 (EN)

**Связанные темы:** [SLO (целевой уровень)](slos.md) · [Метрики](metrics.md) · [Задержка p99](../09-networking-and-protocols/p99-latency.md)

---

← [SLO (целевой уровень)](slos.md) · [Наблюдаемость и эксплуатация](README.md) · [Бюджет ошибок](error-budgets.md) →
