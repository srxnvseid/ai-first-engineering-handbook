**Azərbaycanca** · [English](../../../en/01-system-design/08-security/oauth.md) · [Русский](../../../ru/01-system-design/08-security/oauth.md)

# OAuth

> İstifadəçinin parolunu bilmədən, başqa xidmətin təsdiqi ilə giriş və ya məhdud icazə almaq.

## Sadə izah

Oteldə maşını parkçıya verirsiniz. Ona xüsusi açar verilir: maşını sürə bilir, amma yük yerini aça bilmir. Evinizin açarını isə ümumiyyətlə görmür.

## Necə işləyir

1. Tətbiq istifadəçini Google-a yönəldir.
2. İstifadəçi orada təsdiqləyir, parolu siz görmürsünüz.
3. Google birdəfəlik kod qaytarır, server onu tokenə dəyişir.
4. `state` və PKCE kodun oğurlanmasının, `scope` isə artıq icazənin qarşısını alır.

```mermaid
sequenceDiagram
participant U as İstifadəçi
participant A as Tətbiqiniz
participant G as Google
U->>A: Google ilə daxil ol
A->>G: yönləndir (state, PKCE)
U->>G: təsdiqləyir
G->>A: code
A->>G: code + verifier
G->>A: token (ad, e-poçt)
```

## Real ssenari

AI təqvim köməkçisi Google-dan təqvimi, poçtu və faylları birdən istəyir. İstifadəçilərin yarısı bu ekranda imtina edir. Yalnız təqvimi oxuma icazəsi istəyəndə razılıq 85%-ə qalxır və sızma riski azalır.

## Nə vaxt lazımdır

- **Lazımdır:** Google, Apple, GitHub ilə giriş və ya istifadəçinin məlumatına qoşulma
- **Hələ lazım deyil:** sadə e-poçt kodu ilə giriş kifayət edir.

## AI burada nəyi səhv edir

- Bütün axını özü yazır, hazır kitabxana (Supabase Auth, Better Auth, Clerk) əvəzinə.
- `state` yoxlamır.
- Qaytarma ünvanında ulduz (`*`) qoyur.

## Yoxlama siyahısı

- [ ] Qaytarma ünvanları dəqiq yazılıb
- [ ] Yalnız lazımi `scope` istənilir
- [ ] Tokenlər serverdə və ya `HttpOnly` kukidədir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "OAuth" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the login flow and check state, PKCE, exact redirect addresses, scopes, token storage and how accounts with the same email are linked
2. PLAN (wait for my approval): propose fixes using a maintained library instead of own code
3. TEST: try a changed state, a reused code and a foreign redirect address, and expect refusal each time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [OAuth 2 Explained In Simple Terms](https://www.youtube.com/watch?v=ZV5yTm4pT8g) — ByteByteGo, 4:32 (EN)
- ▶ [Что такое OAuth 2.0 и OpenID Connect за 15 минут](https://www.youtube.com/watch?v=W_ffwyefi8A) — Listen IT, 14:27 (RU)

**Əlaqəli mövzular:** [JWT və token yenilənməsi](jwt-rotation.md) · [İcazələrin idarəsi (IAM)](iam.md) · [CSRF (sizin adınızdan sorğu)](csrf.md)

---

← [İcazələrin idarəsi (IAM)](iam.md) · [Təhlükəsizlik](README.md) · [JWT və token yenilənməsi](jwt-rotation.md) →
