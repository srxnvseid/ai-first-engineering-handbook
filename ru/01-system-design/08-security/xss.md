[Azərbaycanca](../../../az/01-system-design/08-security/xss.md) · [English](../../../en/01-system-design/08-security/xss.md) · **Русский**

# XSS (чужой скрипт на сайте)

> Скрипт злоумышленника выполняется в браузере другого пользователя.

## Простыми словами

На доску объявлений листок может повесить каждый. Кто-то вешает скрытый микрофон и слушает всех, кто подходит.

## Как это работает

1. Злоумышленник пишет в комментарий скрипт вместо текста.
2. Сайт показывает его как есть.
3. Скрипт действует от имени другого пользователя: читает данные, нажимает кнопки.
4. Защита: показывать текст как текст, чистить HTML, заголовок CSP и куки `HttpOnly`.

### Пример кода

```tsx
import DOMPurify from "isomorphic-dompurify";

// React escapes text by default: safe
<p>{comment.text}</p>

// Needed for rich text or AI output in HTML: clean it first
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.html) }} />
```

## Реальный сценарий

Поле отзывов в магазине принимает HTML. Кто-то пишет в отзыв скрипт, админ открывает отзывы, и скрипт с его сессией создаёт нового админа. Показ отзыва обычным текстом закрывает атаку.

## Когда это нужно

- **Нужно:** на экране показывают текст пользователя или ИИ
- **Пока не нужно:** только ваш собственный постоянный текст.

## Где здесь ошибается ИИ

- Превращает Markdown и ответы ИИ в HTML без очистки.
- Хранит токен в `localStorage`, где его прочитает скрипт.
- Пишет CSP с `unsafe-inline`, и защита почти исчезает.

## Чек-лист

- [ ] Везде, где показан HTML, есть очистка
- [ ] Куки сессии — `HttpOnly`
- [ ] Есть заголовок CSP

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "XSS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find dangerouslySetInnerHTML, innerHTML, markdown and AI output shown as HTML, and links that accept javascript: addresses
2. PLAN (wait for my approval): propose plain text or cleaning for each, a Content-Security-Policy and HttpOnly cookies
3. TEST: save a harmless test script in every text field and check that it is shown as text everywhere

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как взламывают сайты? XSS уязвимость, SQL-injection, CSRF, Code Injection](https://www.youtube.com/watch?v=jJXnjzQmAkQ) — Иван Гончаров, 33:04 (RU)
- ▶ [Cross-Site Scripting: A 25-Year Threat That Is Still Going Strong](https://www.youtube.com/watch?v=z4LhLJnmoZ0) — IBM Technology, 9:33 (EN)

**Связанные темы:** [CSRF (запрос от вашего имени)](csrf.md) · [CORS](cors.md) · [Prompt injection](../../03-ai-systems/prompt-injection.md)

---

← [SQL-инъекция](sql-injection.md) · [Безопасность](README.md) · [SSRF (обман сервера)](ssrf.md) →
