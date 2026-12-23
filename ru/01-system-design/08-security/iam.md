[Azərbaycanca](../../../az/01-system-design/08-security/iam.md) · [English](../../../en/01-system-design/08-security/iam.md) · **Русский**

# Управление доступом (IAM)

> Определить, что может делать каждый: человек, сервис, агент.

## Простыми словами

В отеле ваша карта открывает только ваш номер. Карта уборщика — один этаж, управляющего — все. Потеряли карту — отключают только её.

## Как это работает

1. **Аутентификация:** кто вы? **Авторизация:** что вам можно?
2. Роль получает только права, нужные для работы.
3. Проверка на сервере или в базе (RLS), а не только на экране.
4. У агентов и CI отдельные, краткосрочные аккаунты.

### Пример кода

```sql
-- Supabase / Postgres: the database itself checks who may see a row
alter table orders enable row level security;

create policy "read own orders" on orders for select
to authenticated using ( user_id = (select auth.uid()) );

create policy "create own orders" on orders for insert
to authenticated with check ( user_id = (select auth.uid()) );
```

## Реальный сценарий

Страница заказа открывает `/api/orders/1041`. Пользователь пишет 1042 и видит чужой адрес и телефон. Вход проверили, владельца — нет. Это одна из самых частых дыр (IDOR).

## Когда это нужно

- **Нужно:** пользователей или ролей больше одной
- **Пока не нужно:** статический сайт без входа.

## Где здесь ошибается ИИ

- Прячет кнопку, а API оставляет открытым.
- Выключает RLS, потому что «мешал», или пишет `using (true)`.
- Даёт агенту админский ключ.

## Чек-лист

- [ ] Каждый API проверяет владельца
- [ ] RLS включён на всех таблицах
- [ ] Доступ уволенного закрывают в тот же день

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "IAM" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list roles, service accounts, database rules, dashboard members and AI agent permissions, and mark anything wider than its job
2. PLAN (wait for my approval): propose the smallest rights per role and server-side checks for each action
3. TEST: with two ordinary test users try to read and change each other's records through the API and expect refusal

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [16. RBAC – Аудио](https://www.youtube.com/watch?v=CER9kaAtHlA) — Тысяча Фичей, 13:12 (RU)
- ▶ [Identity & Access Management (IAM)](https://www.youtube.com/watch?v=aNj36g7fSsU) — IBM Technology, 3:37 (EN)

**Связанные темы:** [OAuth](oauth.md) · [Управление секретами](secrets-management.md) · [SQL-инъекция](sql-injection.md) · [ИИ-агенты](../../03-ai-systems/agents.md)

---

← [Управление секретами](secrets-management.md) · [Безопасность](README.md) · [OAuth](oauth.md) →
