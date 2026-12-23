[Azərbaycanca](../../../az/01-system-design/08-security/secrets-management.md) · [English](../../../en/01-system-design/08-security/secrets-management.md) · **Русский**

# Управление секретами (Secrets management)

> Хранить API-ключи, пароли и токены вне кода, в надёжном месте, и регулярно менять.

## Простыми словами

Вы не приклеиваете ключ к двери. Если запасной есть у соседа, вы знаете, у кого он, и при нужде меняете замок.

## Как это работает

1. Ключи лежат в хранилище секретов платформы (Vercel, Cloudflare, GitHub Secrets, Vault).
2. Локальный `.env` в `.gitignore`, в репозитории только `.env.example`.
3. У каждой среды свои ключи.
4. Утёкший ключ не удаляют, а меняют: он остаётся в истории git.

### Пример кода

```bash
# Is a key already in the history? (run in your own repo)
gitleaks git .
# Anything here is public: it is built into the browser code
grep -rn "NEXT_PUBLIC_" .env* src/
```

## Реальный сценарий

ИИ пишет ключ OpenAI в коде браузера, «чтобы работало». Боты постоянно обходят GitHub и находят его за минуты. Утром счёт на 900 $. Ключ должен быть только на сервере, а в аккаунте — предел расходов.

## Когда это нужно

- **Нужно:** у вас есть хотя бы один ключ
- **Пока не нужно:** проект без ключей.

## Где здесь ошибается ИИ

- Выносит секрет в браузер через `NEXT_PUBLIC_`.
- Использует ключ Supabase `service_role` во фронтенде: он обходит все правила RLS.
- Пишет ключ в чат или лог.

## Чек-лист

- [ ] В репозитории и истории нет ключей
- [ ] У каждого ключа есть предел расходов и прав
- [ ] Шаги замены записаны

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Secrets management" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): search code, history, build output, logs and AI tool settings for keys, and list each secret with owner, rights and age, without printing values
2. PLAN (wait for my approval): propose where each one lives, narrower rights and a rotation order
3. TEST: rotate one key in staging and check that nothing breaks and the old key is refused

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Управление секретами при помощи HashiCorp Vault](https://www.youtube.com/watch?v=vNj2rgAQKiE) — vtb, 56:18 (RU)
- ▶ [What is Secrets Management?](https://www.youtube.com/watch?v=iETENR5MEB8) — IBM Technology, 9:11 (EN)

**Связанные темы:** [Управление доступом (IAM)](iam.md) · [Шифрование хранимых данных](encryption-at-rest.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md) · [Prompt injection](../../03-ai-systems/prompt-injection.md)

---

← [CSRF (запрос от вашего имени)](csrf.md) · [Безопасность](README.md) · [Управление доступом (IAM)](iam.md) →
