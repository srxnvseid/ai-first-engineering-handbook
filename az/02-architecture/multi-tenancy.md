**Azərbaycanca** · [English](../../en/02-architecture/multi-tenancy.md) · [Русский](../../ru/02-architecture/multi-tenancy.md)

# Çoxmüştərili sistem (Multi-tenancy)

> Bir proqramın çox şirkətə xidmət etməsi və onların məlumatının heç vaxt qarışmaması.

## Sadə izah

Yaşayış binası: ortaq giriş, lift və su xətti, amma hər mənzilin öz açarı var. Bir qonşu bütün suyu işlətməsin deyə sayğac da lazımdır.

## Necə işləyir

1. **Ortaq cədvəl + `tenant_id`:** ucuz, əksər SaaS üçün düzgün.
2. **Hər müştəriyə ayrı sxem:** orta yol.
3. **Hər müştəriyə ayrı baza:** ən güclü ayrılıq, baha və çətin yenilənmə.
4. Qayda bazada olmalıdır (RLS), hər sorğuda yazmağı xatırlamağa güvənməyin.

### Kod nümunəsi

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

## Real ssenari

AI köməkçi bütün müştərilərin sənədlərini bir vektor indeksində axtarır, `tenant_id` süzgəci isə unudulub. A şirkətinin əməkdaşı B şirkətinin müqaviləsindən cümlə görür. Süzgəc axtarışdan əvvəl, bazanın özündə tətbiq olunmalıdır.

## Nə vaxt lazımdır

- **Lazımdır:** şirkətlərə satılan məhsul (B2B SaaS)
- **Hələ lazım deyil:** hər kəsin yalnız öz məlumatı olan sadə tətbiq: `user_id` kifayətdir.

## AI burada nəyi səhv edir

- `tenant_id`-ni sorğunun gövdəsindən götürür, sessiyadan yox.
- Keş açarına şirkəti əlavə etmir.
- Bir böyük müştərinin hamını yavaşlatmasını nəzərə almır.

## Yoxlama siyahısı

- [ ] Hər cədvəldə `tenant_id` və RLS var
- [ ] Keş, fayl və vektor axtarışı da ayrılıb
- [ ] Şirkət başına limit var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Multi-tenancy" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list tables, cache keys, storage paths, search indexes, logs and background jobs and mark every one with no tenant on it
2. PLAN (wait for my approval): propose the isolation model, database rules, per-tenant limits and how one tenant's data is exported and deleted
3. TEST: create two test companies and try to reach B's data as a user of A through every API, file link and AI answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Əlaqəli mövzular:** [İcazələrin idarəsi (IAM)](../01-system-design/08-security/iam.md) · [Şardinq](../01-system-design/05-databases-and-data/sharding.md) · [Sorğu limiti](../01-system-design/01-traffic-and-scalability/rate-limiting.md) · [Keşləmə](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Qərar qeydləri (ADR)](architecture-decisions.md) · [Arxitektura və sistemli düşüncə](README.md) · [Sxem çəkmək](architecture-diagrams.md) →
