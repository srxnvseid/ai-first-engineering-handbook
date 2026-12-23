[Azərbaycanca](../../../az/01-system-design/08-security/oauth.md) · [English](../../../en/01-system-design/08-security/oauth.md) · **Русский**

# OAuth

> Вход или ограниченный доступ через другой сервис, без знания пароля пользователя.

## Простыми словами

Вы отдаёте машину парковщику отеля с особым ключом: ехать можно, багажник не открыть. А ключ от дома он вообще не видит.

## Как это работает

1. Приложение отправляет пользователя в Google.
2. Тот подтверждает там, пароль вы не видите.
3. Google возвращает одноразовый код, сервер меняет его на токены.
4. `state` и PKCE защищают от кражи кода, `scope` — от лишних прав.

```mermaid
sequenceDiagram
participant U as Пользователь
participant A as Ваше приложение
participant G as Google
U->>A: Войти через Google
A->>G: перенаправление (state, PKCE)
U->>G: подтверждает
G->>A: code
A->>G: code + verifier
G->>A: токены (имя, почта)
```

## Реальный сценарий

ИИ-помощник для календаря просит у Google календарь, почту и файлы сразу. Половина людей отказывается на этом экране. Если просить только чтение календаря, соглашаются 85%, и риск утечки меньше.

## Когда это нужно

- **Нужно:** вход через Google, Apple, GitHub или доступ к данным пользователя
- **Пока не нужно:** хватает простого кода на почту.

## Где здесь ошибается ИИ

- Пишет весь поток сам вместо готовой библиотеки (Supabase Auth, Better Auth, Clerk).
- Не проверяет `state`.
- Ставит звёздочку (`*`) в адресе возврата.

## Чек-лист

- [ ] Адреса возврата точные
- [ ] Запрашивается только нужный `scope`
- [ ] Токены на сервере или в куки `HttpOnly`

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "OAuth" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the login flow and check state, PKCE, exact redirect addresses, scopes, token storage and how accounts with the same email are linked
2. PLAN (wait for my approval): propose fixes using a maintained library instead of own code
3. TEST: try a changed state, a reused code and a foreign redirect address, and expect refusal each time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое OAuth 2.0 и OpenID Connect за 15 минут](https://www.youtube.com/watch?v=W_ffwyefi8A) — Listen IT, 14:27 (RU)
- ▶ [OAuth 2 Explained In Simple Terms](https://www.youtube.com/watch?v=ZV5yTm4pT8g) — ByteByteGo, 4:32 (EN)

**Связанные темы:** [JWT и ротация токенов](jwt-rotation.md) · [Управление доступом (IAM)](iam.md) · [CSRF (запрос от вашего имени)](csrf.md)

---

← [Управление доступом (IAM)](iam.md) · [Безопасность](README.md) · [JWT и ротация токенов](jwt-rotation.md) →
