**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/thread-safety.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/thread-safety.md)

# Axın təhlükəsizliyi (Thread safety)

> Kodun bir neçə sorğu və ya axın tərəfindən eyni anda işlədiləndə düzgün qalması.

## Sadə izah

Bir lövhə var, iki müəllim eyni anda fərqli dərs yazır. Şagirdlər qarışıq yazı görür. Ya hər müəllimə ayrıca lövhə lazımdır, ya da növbə.

## Necə işləyir

1. Bir server prosesi yüzlərlə sorğuya eyni anda xidmət edir.
2. Modul səviyyəsindəki dəyişən hamı üçün ortaqdır.
3. Təhlükəsiz yollar: hər sorğunun öz məlumatı, dəyişməyən dəyərlər, lazım olanda kilid.
4. Python və Java-da əsl axınlar da var: ortaq siyahını dəyişmək kilid tələb edir.

### Kod nümunəsi

```ts
// Wrong: one variable shared by every request on this server
let currentUser: User;                       // user A can be replaced by user B

// Right: each request carries its own data
import { AsyncLocalStorage } from "node:async_hooks";
const ctx = new AsyncLocalStorage<{ user: User }>();

app.use((req, _res, next) => ctx.run({ user: req.user }, next));
const me = () => ctx.getStore()!.user;       // always the right user
```

## Real ssenari

AI yazdığı kodda `currentUser` faylın yuxarısındadır. Tək istifadəçi ilə hər şey əladır. İki nəfər eyni anda girəndə biri digərinin profilini görür. Bu, həm də məxfilik pozuntusudur.

## Nə vaxt lazımdır

- **Lazımdır:** serverdə istənilən ortaq dəyişən varsa
- **Hələ lazım deyil:** qısa, tək işləyən skript.

## AI burada nəyi səhv edir

- İstifadəçi məlumatını qlobal dəyişəndə saxlayır.
- Server komponentində və ya Worker-də keşi bütün istifadəçilər üçün ortaq edir.
- Python-da GIL-in hər şeyi qoruduğunu düşünür.

## Yoxlama siyahısı

- [ ] Qlobal dəyişəndə istifadəçi məlumatı yoxdur
- [ ] Ortaq keş açarında istifadəçi ID-si var
- [ ] İki istifadəçi ilə paralel test var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Thread safety" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find global or module-level variables, singletons and caches that hold request or user data, and libraries used from many threads that are not safe for it
2. PLAN (wait for my approval): propose request-scoped data, immutable values or a lock for each
3. TEST: send mixed requests from two users in parallel and check that no answer contains the other user's data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Thread Safety in Java](https://www.youtube.com/watch?v=px4W-HXRWKk) — Telusko, 9:13 (EN)

**Əlaqəli mövzular:** [Yarış vəziyyəti](race-conditions.md) · [Yaddaş sızması](memory-leaks.md) · [Üfüqi miqyaslama](../01-traffic-and-scalability/horizontal-scaling.md)

---

← [Qarşılıqlı kilidlənmə](deadlocks.md) · [Paralellik və yaddaş](README.md) · [Yaddaş sızması](memory-leaks.md) →
