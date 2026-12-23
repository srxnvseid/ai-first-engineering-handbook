**Azərbaycanca** · [English](../../../en/01-system-design/08-security/iam.md) · [Русский](../../../ru/01-system-design/08-security/iam.md)

# İcazələrin idarəsi (IAM)

> Kimin (insan, xidmət, agent) nəyi edə biləcəyini müəyyən etmək.

## Sadə izah

Oteldə kart yalnız sizin otağı açır. Təmizlikçinin kartı bir mərtəbəni, müdirinki hamısını. Kart itəndə yalnız o kart söndürülür.

## Necə işləyir

1. **Autentifikasiya:** kimsən? **Avtorizasiya:** nəyə icazən var?
2. Hər rola yalnız işi üçün lazım olan icazə verilir.
3. Yoxlama serverdə və ya bazadadır (RLS), yalnız ekranda yox.
4. Agentlər və CI üçün ayrıca, qısamüddətli hesablar olur.

### Kod nümunəsi

```sql
-- Supabase / Postgres: the database itself checks who may see a row
alter table orders enable row level security;

create policy "read own orders" on orders for select
to authenticated using ( user_id = (select auth.uid()) );

create policy "create own orders" on orders for insert
to authenticated with check ( user_id = (select auth.uid()) );
```

## Real ssenari

Sifariş səhifəsi `/api/orders/1041` ünvanını açır. İstifadəçi 1042 yazır və başqasının ünvanını, telefonunu görür. Giriş yoxlanılıb, sahiblik isə yox. Bu, ən çox yayılmış boşluqdur (IDOR).

## Nə vaxt lazımdır

- **Lazımdır:** birdən çox istifadəçi və ya rol var
- **Hələ lazım deyil:** giriş tələb etməyən statik sayt.

## AI burada nəyi səhv edir

- Düyməni gizlədir, API-ni isə açıq qoyur.
- RLS-i "problem çıxardı" deyə söndürür və ya `using (true)` yazır.
- Agentə admin açarı verir.

## Yoxlama siyahısı

- [ ] Hər API sahibliyi yoxlayır
- [ ] Bütün cədvəllərdə RLS aktivdir
- [ ] İşdən çıxanın girişi həmin gün bağlanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "IAM" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list roles, service accounts, database rules, dashboard members and AI agent permissions, and mark anything wider than its job
2. PLAN (wait for my approval): propose the smallest rights per role and server-side checks for each action
3. TEST: with two ordinary test users try to read and change each other's records through the API and expect refusal

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Identity & Access Management (IAM)](https://www.youtube.com/watch?v=aNj36g7fSsU) — IBM Technology, 3:37 (EN)
- ▶ [16. RBAC – Аудио](https://www.youtube.com/watch?v=CER9kaAtHlA) — Тысяча Фичей, 13:12 (RU)

**Əlaqəli mövzular:** [OAuth](oauth.md) · [Açarların idarəsi](secrets-management.md) · [SQL inyeksiyası](sql-injection.md) · [AI agentlər](../../03-ai-systems/agents.md)

---

← [Açarların idarəsi](secrets-management.md) · [Təhlükəsizlik](README.md) · [OAuth](oauth.md) →
