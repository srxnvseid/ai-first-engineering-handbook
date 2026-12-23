[Azərbaycanca](../../../az/01-system-design/08-security/cors.md) · [English](../../../en/01-system-design/08-security/cors.md) · **Русский**

# CORS

> Сказать браузеру, каким другим сайтам можно читать ответы этого API.

## Простыми словами

На ресепшн лежит список: «Документы можно выдавать этим трём компаниям». Кого нет в списке, может прийти и спросить, но ответа не получит.

## Как это работает

1. Браузер добавляет к запросу `Origin`.
2. Сервер называет разрешённый адрес в `Access-Control-Allow-Origin`.
3. Перед некоторыми запросами браузер спрашивает разрешение через `OPTIONS` (preflight).
4. Нет разрешения — браузер скрывает ответ от кода сайта. На скрипты и Postman это не действует.

### Пример кода

```ts
const allowed = new Set(["https://example.az", "https://admin.example.az"]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowed.has(origin)) {          // exact match, never "contains"
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    return res.status(204).end();
  }
  next();
});
```

## Реальный сценарий

Видна «CORS error», ИИ советует `*`, потом не работают куки, и ИИ возвращает любой пришедший `Origin`. Всё заработало, но теперь любой сайт читает API от имени пользователя. Правильный ответ — точный список в три строки.

## Когда это нужно

- **Нужно:** фронтенд и API на разных доменах
- **Пока не нужно:** на одном домене: CORS не нужен, это самый простой путь.

## Где здесь ошибается ИИ

- Возвращает пришедший `Origin` без проверки.
- Проверяет через `endsWith("example.az")`, и `evilexample.az` тоже проходит.
- Считает CORS проверкой входа.

## Чек-лист

- [ ] Есть точный список для каждой среды
- [ ] Есть `Vary: Origin`
- [ ] API отдельно проверяет вход и права

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "CORS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list CORS settings per route and mark reflected origins, wildcards, loose matching and missing Vary
2. PLAN (wait for my approval): propose an exact list per environment and which routes need credentials
3. TEST: send requests with an allowed, an unknown and a look-alike origin and check the headers of each answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое CORS за 10 минут](https://www.youtube.com/watch?v=meBaGIcOE2A) — Listen IT, 10:41 (RU)
- ▶ [CORS in 100 Seconds](https://www.youtube.com/watch?v=4KHiSt0oLJ0) — Fireship, 2:31 (EN)

**Связанные темы:** [CSRF (запрос от вашего имени)](csrf.md) · [XSS (чужой скрипт на сайте)](xss.md) · [Управление доступом (IAM)](iam.md)

---

← [Защита от DDoS](ddos-protection.md) · [Безопасность](README.md)
