**Azərbaycanca** · [English](../../en/03-ai-systems/vector-search.md) · [Русский](../../ru/03-ai-systems/vector-search.md)

# Vektor axtarışı (Vector search)

> Milyonlarla embedding arasından suala ən yaxın olanları tez tapmaq.

## Sadə izah

Böyük şəhərdə "mənə ən yaxın aptek" axtarırsınız. Bütün aptekləri bir-bir ölçmürsünüz, əvvəl öz rayonunuza baxırsınız. HNSW indeksi də belə rayon xəritəsidir.

## Necə işləyir

1. Sual eyni modellə vektora çevrilir.
2. İndeks (HNSW) təxmini ən yaxın qonşuları tapır: sürətlidir, amma nadir hallarda birini buraxır.
3. **Hibrid axtarış:** məna və dəqiq söz birlikdə. Əksər layihələrdə ən böyük qazanc budur.
4. Süzgəc (şirkət, dil, tarix) sorğunun içində olmalıdır.

### Kod nümunəsi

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

## Real ssenari

Hüquq şirkəti müqavilələrdə "14.2-ci bənd" axtarır. Yalnız vektor axtarışı oxşar, amma başqa bəndləri gətirir. Dəqiq söz axtarışı əlavə olunanda düzgün bənd birinci çıxır. Əlavə baza lazım olmur: hər ikisi Postgres-dədir.

## Nə vaxt lazımdır

- **Lazımdır:** mindən çox sənəd və ya məhsulda mənaya görə axtarış
- **Hələ lazım deyil:** 50 sənəd: hamısını kontekstə vermək olar.

## AI burada nəyi səhv edir

- Dərhal ayrıca vektor bazası (Pinecone, Qdrant) quraşdırır, halbuki Postgres kifayətdir.
- Süzgəci axtarışdan sonra kodda tətbiq edir: nəticə boşalır və ya başqasının məlumatı oxunur.
- İndeksdə bir, sorğuda başqa məsafə funksiyası yazır.

## Yoxlama siyahısı

- [ ] Hibrid axtarış var
- [ ] Şirkət süzgəci sorğunun içindədir
- [ ] İlk 5 nəticənin dəqiqliyi ölçülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Vector search" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check index type, distance function, filters, result count and whether exact words are searched too
2. PLAN (wait for my approval): propose hybrid search, filters inside the query, a reranking step only if measured, and the point where a separate vector database is worth it
3. TEST: measure recall in the top five and p95 time on 30 real questions before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is a Vector Database? Powering Semantic Search & AI Applications](https://www.youtube.com/watch?v=gl1r1XV0SLw) — IBM Technology, 9:49 (EN)
- ▶ [Что такое RAG в LLM и причём тут векторные базы данных](https://www.youtube.com/watch?v=sr2iWz133eg) — Rustam Kamalov | Python LLM и автоматизация, 31:37 (RU)

**Əlaqəli mövzular:** [Embedding (mənanın rəqəmi)](embeddings.md) · [RAG (sənədə əsaslanan cavab)](rag.md) · [Çoxmüştərili sistem](../02-architecture/multi-tenancy.md) · [İndekslər](../01-system-design/05-databases-and-data/database-indexing.md)

---

← [Embedding (mənanın rəqəmi)](embeddings.md) · [AI sistemləri](README.md) · [RAG (sənədə əsaslanan cavab)](rag.md) →
