[Azərbaycanca](../../../az/01-system-design/08-security/jwt-rotation.md) · [English](../../../en/01-system-design/08-security/jwt-rotation.md) · **Русский**

# JWT и ротация токенов (JWT rotation)

> Короткий пропуск и безопасный способ его обновлять.

## Простыми словами

Браслет на фестивале действует один день. Завтра на стойке дадут новый. Украденный браслет работает до вечера, а не весь сезон.

## Как это работает

1. В JWT есть личность, срок и подпись. Прочитать можно, изменить нельзя.
2. Токен доступа живёт 5–15 минут.
3. Токен обновления живёт дольше и меняется при каждом использовании.
4. Если пришёл старый токен обновления, это кража: закрываются все сессии.

### Пример кода

```ts
import { jwtVerify, createRemoteJWKSet } from "jose";
const keys = createRemoteJWKSet(new URL("https://auth.example.az/.well-known/jwks.json"));

const { payload } = await jwtVerify(token, keys, {
  algorithms: ["ES256"],            // never trust the algorithm named inside the token
  issuer: "https://auth.example.az",
  audience: "api",
});
```

## Реальный сценарий

Токен живёт 1 год. На телефоне уволенного сотрудника он ещё работает и открывает список клиентов. Отозвать JWT трудно. С токеном на 15 минут и отзывом обновления доступ закроется максимум через 15 минут.

## Когда это нужно

- **Нужно:** мобильное приложение, несколько сервисов или API
- **Пока не нужно:** один сайт: проще серверная сессия в куки.

## Где здесь ошибается ИИ

- Выдаёт токены с долгим сроком.
- Кладёт в JWT секреты: он подписан, но не зашифрован.
- Только декодирует токен и не проверяет подпись.

## Чек-лист

- [ ] Токен доступа живёт не больше 15 минут
- [ ] Алгоритм задан на сервере
- [ ] При выходе токен обновления отзывается

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "JWT rotation" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check algorithm, issuer, audience, lifetime, storage and what happens on logout, password change and key change
2. PLAN (wait for my approval): propose short access tokens, rotating refresh tokens with reuse detection and a key rotation plan
3. TEST: try an expired, altered and unsigned token and an already used refresh token, and expect refusal each time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое JWT, Access и Refresh токены. Разница между JWT и Сессиями. Bearer и виды авторизации.](https://www.youtube.com/watch?v=BlhDDaa4Cck) — QA Studio | Тестирование, 37:02 (RU)
- ▶ [Refresh Token Rotation and Reuse Detection in Node.js JWT Authentication](https://www.youtube.com/watch?v=s-4k5TcGKHg) — Dave Gray, 35:08 (EN)

**Связанные темы:** [OAuth](oauth.md) · [Управление доступом (IAM)](iam.md) · [Управление секретами](secrets-management.md)

---

← [OAuth](oauth.md) · [Безопасность](README.md) · [TLS и HTTPS](tls.md) →
