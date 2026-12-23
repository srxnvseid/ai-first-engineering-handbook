[Azərbaycanca](../../az/02-architecture/multi-tenancy.md) · [English](../../en/02-architecture/multi-tenancy.md) · **Русский**

# Мультиарендность (Multi-tenancy)

> Одна программа обслуживает много компаний и никогда не смешивает их данные.

## Простыми словами

Жилой дом: общий вход, лифт и водопровод, но у каждой квартиры свой ключ. И нужны счётчики, чтобы один сосед не забрал всю воду.

## Как это работает

1. **Общие таблицы + `tenant_id`:** дёшево, верно для большинства SaaS.
2. **Отдельная схема на клиента:** средний путь.
3. **Отдельная база на клиента:** самая сильная изоляция, дорого и трудно обновлять.
4. Правило должно жить в базе (RLS): не надейтесь вспоминать о нём в каждом запросе.

### Пример кода

```sql
-- every row belongs to a company, and the database enforces it
create table invoices (
  id         uuid primary key default gen_random_uuid(),
  tenant_id  uuid not null references tenants(id),
  amount     bigint not null
);
create index on invoices (tenant_id, id);
alter table invoices enable row level security;
create policy "members only" on invoices for all to authenticated
using ( tenant_id in (select tenant_id from memberships where user_id = (select auth.uid())) );
```

## Реальный сценарий

ИИ-помощник ищет документы всех клиентов в одном векторном индексе, а фильтр по `tenant_id` забыли. Сотрудник компании A видит фразу из договора компании B. Фильтр должен применяться до поиска, внутри базы.

## Когда это нужно

- **Нужно:** продукт для компаний (B2B SaaS)
- **Пока не нужно:** простое приложение, где у каждого только свои данные: хватит `user_id`.

## Где здесь ошибается ИИ

- Берёт `tenant_id` из тела запроса, а не из сессии.
- Не добавляет компанию в ключ кэша.
- Не учитывает, что один крупный клиент может замедлить всех.

## Чек-лист

- [ ] На каждой таблице есть `tenant_id` и RLS
- [ ] Кэш, файлы и векторный поиск тоже разделены
- [ ] Есть лимит на компанию

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Multi-tenancy" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list tables, cache keys, storage paths, search indexes, logs and background jobs and mark every one with no tenant on it
2. PLAN (wait for my approval): propose the isolation model, database rules, per-tenant limits and how one tenant's data is exported and deleted
3. TEST: create two test companies and try to reach B's data as a user of A through every API, file link and AI answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Связанные темы:** [Управление доступом (IAM)](../01-system-design/08-security/iam.md) · [Шардирование](../01-system-design/05-databases-and-data/sharding.md) · [Ограничение запросов](../01-system-design/01-traffic-and-scalability/rate-limiting.md) · [Кэширование](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Записи решений (ADR)](architecture-decisions.md) · [Архитектура и системное мышление](README.md) · [Схемы архитектуры](architecture-diagrams.md) →
