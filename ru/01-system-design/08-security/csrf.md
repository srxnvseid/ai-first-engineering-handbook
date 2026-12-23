[Azərbaycanca](../../../az/01-system-design/08-security/csrf.md) · [English](../../../en/01-system-design/08-security/csrf.md) · **Русский**

# CSRF (запрос от вашего имени)

> Другой сайт отправляет действие от вашего имени, пользуясь вашей открытой сессией.

## Простыми словами

В банке вас знают. Кто-то даёт подписать листок: «это опрос». Под ним — поручение на перевод денег, а банк верит вашей подписи.

## Как это работает

1. Вы вошли на `bank.az`, браузер хранит куки.
2. Другой сайт скрытой формой шлёт запрос на `bank.az`.
3. Браузер может сам приложить куки.
4. Защита: куки `SameSite`, проверка `Origin`, токен формы.

### Пример кода

```ts
// 1. Browsers do not send this cookie from other sites' forms
res.cookie("session", id, { httpOnly: true, secure: true, sameSite: "lax" });

// 2. State-changing requests must come from our own site
if (req.method !== "GET" && req.headers.origin !== "https://example.az") {
  return res.status(403).end();
}
```

## Реальный сценарий

В приложении удаление аккаунта — `GET /account/delete`. Кто-то вставляет этот адрес на форуме вместо картинки. У всех вошедших, кто открыл страницу, аккаунт удаляется. Меняющее действие никогда не должно быть `GET`.

## Когда это нужно

- **Нужно:** сессия хранится в куки
- **Пока не нужно:** API работает только с заголовком `Authorization`.

## Где здесь ошибается ИИ

- Пишет меняющее действие через `GET`.
- Ставит `SameSite=None`, «чтобы работало», и не добавляет защиты.
- Думает, что CORS полностью защищает от CSRF.

## Чек-лист

- [ ] Куки `SameSite=Lax` или `Strict`
- [ ] Ни один `GET` не меняет данные
- [ ] Для важных действий снова спрашивают пароль или код

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "CSRF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list cookie-authenticated actions that change data and mark those done with GET or with no origin check
2. PLAN (wait for my approval): propose SameSite, an origin check or token, and re-entering the password for critical actions
3. TEST: from another local address submit a hidden form and expect 403, then check that the normal form still works

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [ВСЁ Что нужно знать о БЕЗОПАСНОСТИ Фронтенд разработчику (XSS, CSRF)](https://www.youtube.com/watch?v=ZFzn2AQPwRA) — Владилен Минин, 17:23 (RU)
- ▶ [Cross Site Request Forgery - Computerphile](https://www.youtube.com/watch?v=vRBihr41JTo) — Computerphile, 9:20 (EN)

**Связанные темы:** [XSS (чужой скрипт на сайте)](xss.md) · [CORS](cors.md) · [OAuth](oauth.md)

---

← [SSRF (обман сервера)](ssrf.md) · [Безопасность](README.md) · [Управление секретами](secrets-management.md) →
