[Azərbaycanca](../../az/03-ai-systems/vector-search.md) · [English](../../en/03-ai-systems/vector-search.md) · **Русский**

# Векторный поиск (Vector search)

> Быстро найти среди миллионов эмбеддингов самые близкие к вопросу.

## Простыми словами

В большом городе вы ищете «ближайшую аптеку». Вы не измеряете все аптеки, а сначала смотрите свой район. Индекс HNSW — такая карта районов.

## Как это работает

1. Вопрос превращают в вектор той же моделью.
2. Индекс (HNSW) находит примерных ближайших соседей: быстро, но изредка кого-то пропускает.
3. **Гибридный поиск:** смысл и точные слова вместе. В большинстве проектов это главный выигрыш.
4. Фильтры (компания, язык, дата) должны быть внутри запроса.

### Пример кода

```sql
create extension if not exists vector;
create table chunks (
  id         bigint generated always as identity primary key,
  tenant_id  uuid not null,
  source_url text not null,
  body       text not null,
  embedding  vector(768) not null,
  search     tsvector generated always as (to_tsvector('simple', body)) stored
);
create index on chunks using hnsw (embedding vector_cosine_ops);
create index on chunks using gin (search);

-- meaning + exact words, merged by rank (reciprocal rank fusion)
with v as (select id, row_number() over (order by embedding <=> $1) r from chunks where tenant_id = $3 order by embedding <=> $1 limit 40),
     k as (select id, row_number() over (order by ts_rank(search, websearch_to_tsquery('simple', $2)) desc) r
           from chunks where tenant_id = $3 and search @@ websearch_to_tsquery('simple', $2) limit 40)
select c.id, c.body, c.source_url
from chunks c join (select id, sum(1.0 / (60 + r)) s from (select * from v union all select * from k) u group by id) f using (id)
order by f.s desc limit 8;
```

## Реальный сценарий

Юридическая фирма ищет в договорах «пункт 14.2». Только векторный поиск приносит похожие, но другие пункты. С поиском по точным словам нужный пункт выходит первым. Отдельная база не нужна: всё в Postgres.

## Когда это нужно

- **Нужно:** поиск по смыслу среди более чем тысячи документов
- **Пока не нужно:** 50 документов: можно дать все в контекст.

## Где здесь ошибается ИИ

- Сразу ставит отдельную векторную базу (Pinecone, Qdrant), хотя хватает Postgres.
- Фильтрует в коде после поиска: пустая выдача или чужие данные.
- В индексе одна функция расстояния, в запросе другая.

## Чек-лист

- [ ] Поиск гибридный
- [ ] Фильтр по компании внутри запроса
- [ ] Измерена точность первых 5 результатов

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Vector search" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check index type, distance function, filters, result count and whether exact words are searched too
2. PLAN (wait for my approval): propose hybrid search, filters inside the query, a reranking step only if measured, and the point where a separate vector database is worth it
3. TEST: measure recall in the top five and p95 time on 30 real questions before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое RAG в LLM и причём тут векторные базы данных](https://www.youtube.com/watch?v=sr2iWz133eg) — Rustam Kamalov | Python LLM и автоматизация, 31:37 (RU)
- ▶ [What is a Vector Database? Powering Semantic Search & AI Applications](https://www.youtube.com/watch?v=gl1r1XV0SLw) — IBM Technology, 9:49 (EN)

**Связанные темы:** [Эмбеддинги](embeddings.md) · [RAG (ответы по документам)](rag.md) · [Мультиарендность](../02-architecture/multi-tenancy.md) · [Индексы](../01-system-design/05-databases-and-data/database-indexing.md)

---

← [Эмбеддинги](embeddings.md) · [ИИ-системы](README.md) · [RAG (ответы по документам)](rag.md) →
