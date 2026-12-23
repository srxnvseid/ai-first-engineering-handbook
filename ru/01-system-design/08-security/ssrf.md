[Azərbaycanca](../../../az/01-system-design/08-security/ssrf.md) · [English](../../../en/01-system-design/08-security/ssrf.md) · **Русский**

# SSRF (обман сервера)

> Заставить ваш сервер обратиться по адресу пользователя, в том числе во внутреннюю сеть.

## Простыми словами

Ваш помощник приносит конверты с любого адреса. Кто-то пишет адресом «сейф директора». Помощник уже внутри здания, и двери для него открыты.

## Как это работает

1. Сайт позволяет «загрузить картинку по ссылке».
2. Злоумышленник даёт внутренний адрес: `localhost` или адрес метаданных облака.
3. Сервер внутри сети, получает ответ и возвращает его.
4. Защита: список разрешённых адресов, запрет внутренних IP, проверка перенаправлений.

```mermaid
flowchart LR
A[Злоумышленник] -->|url=http://169.254.169.254| S[Ваш сервер]
S --> M[Внутренние метаданные, ключи]
```

## Реальный сценарий

ИИ-агент открывает любую ссылку и делает пересказ. Пользователь даёт `http://localhost:5432` и адрес внутренней админки. Агент читает панель и показывает её. Поэтому браузер агента должен работать в отдельной сети без ключей.

## Когда это нужно

- **Нужно:** сервер открывает адреса от пользователей или агентов
- **Пока не нужно:** сервер ходит только по адресам из кода.

## Где здесь ошибается ИИ

- Проверяет только слово `localhost`, хотя домен может указывать на внутренний IP.
- Идёт по перенаправлению, не проверив конечный адрес.
- Не ограничивает размер и время ответа.

## Чек-лист

- [ ] Внутренние диапазоны IP закрыты
- [ ] Проверка идёт и после перенаправления
- [ ] Метаданные облака в режиме v2

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "SSRF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every place where the server fetches an address given by a user, a webhook setting or an AI agent
2. PLAN (wait for my approval): propose allowed hosts, DNS and redirect checks, blocked private ranges, time and size limits, and a separate network for fetching
3. TEST: on your own test system request localhost, private IPs and a redirect to them, and expect refusal every time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Почему SSRF становится такой популярной уязвимостью](https://www.youtube.com/watch?v=CTR2wnnxSEo) — Полосатый ИНФОБЕЗ, 14:43 (RU)
- ▶ [Server-Side Request Forgery (SSRF) Explained And Demonstrated](https://www.youtube.com/watch?v=Zyt7lUO3mY8) — Loi Liang Yang, 6:13 (EN)

**Связанные темы:** [Управление доступом (IAM)](iam.md) · [Управление секретами](secrets-management.md) · [ИИ-агенты](../../03-ai-systems/agents.md) · [Вебхуки](../03-messaging-and-async/webhooks.md)

---

← [XSS (чужой скрипт на сайте)](xss.md) · [Безопасность](README.md) · [CSRF (запрос от вашего имени)](csrf.md) →
