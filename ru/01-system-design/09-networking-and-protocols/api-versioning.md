[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/api-versioning.md) · [English](../../../en/01-system-design/09-networking-and-protocols/api-versioning.md) · **Русский**

# Версионирование API (API versioning)

> Менять API так, чтобы старые клиенты продолжали работать.

## Простыми словами

Строят новый мост, а старый открыт, пока все не перейдут. Снесёте его за ночь — утром машины окажутся в реке.

## Как это работает

1. Добавить поле безопасно.
2. Удалить, сменить имя или тип — ломает клиентов, для этого открывают `/v2`.
3. Дату закрытия старой версии объявляют заранее.
4. По логам видно, кто какой версией пользуется.

## Реальный сценарий

Бэкенд переименовал `phone` в `phone_number` и обновил сайт. Но 40% людей не обновили мобильное приложение, и профиль у них не открывается. Заставить обновиться нельзя, поэтому оба поля нужно было держать несколько месяцев.

## Когда это нужно

- **Нужно:** есть мобильное приложение, партнёры или открытый API
- **Пока не нужно:** сайт и API выходят вместе.

## Где здесь ошибается ИИ

- Переименовывает поле и чинит только сайт.
- В первый день строит 3 версии.
- Удаляет старую версию, не проверив, сколько людей ею пользуются.

## Чек-лист

- [ ] Ломающие изменения ловит CI
- [ ] Для мобильных есть правило минимальной версии
- [ ] Дата закрытия объявлена

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "API versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list API consumers (web, mobile versions, partners, agents) and recent changes that could break them
2. PLAN (wait for my approval): choose a versioning style, what counts as breaking, how long old versions live and how users are warned
3. TEST: replay recorded requests of the oldest supported client against the new version and compare answers

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [API Versioning Explained - Stop Breaking Your Clients](https://www.youtube.com/watch?v=a4KIBU9UgZ4) — LearnThatStack, 6:44 (EN)

**Связанные темы:** [Семантическое версионирование](semantic-versioning.md) · [Версионирование схемы](../05-databases-and-data/schema-versioning.md) · [API-шлюз](../01-traffic-and-scalability/api-gateways.md)

---

← [Хвостовая задержка](tail-latency.md) · [Сети и протоколы](README.md) · [Семантическое версионирование](semantic-versioning.md) →
