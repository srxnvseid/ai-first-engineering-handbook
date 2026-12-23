**Azərbaycanca** · [English](../../../en/01-system-design/08-security/ssrf.md) · [Русский](../../../ru/01-system-design/08-security/ssrf.md)

# SSRF (serverin aldadılması)

> Serverinizi istifadəçinin verdiyi ünvana, o cümlədən daxili şəbəkəyə sorğu göndərməyə vadar etmək.

## Sadə izah

Köməkçiniz istənilən ünvandan zərf gətirir. Kimsə ünvan yerinə "müdirin seyfi" yazır. Köməkçi binanın içində olduğu üçün qapılar onun üzünə açıqdır.

## Necə işləyir

1. Sayt "linkdən şəkil yüklə" imkanı verir.
2. Hücumçu daxili ünvan yazır: `localhost` və ya buludun metadata ünvanı.
3. Server içəridə olduğu üçün cavab alır və geri qaytarır.
4. Qorunma: icazəli siyahı, daxili IP-lərin bağlanması, yönləndirmənin yoxlanması.

```mermaid
flowchart LR
A[Hücumçu] -->|url=http://169.254.169.254| S[Serveriniz]
S --> M[Daxili metadata, açarlar]
```

## Real ssenari

AI agent istənilən linki açıb xülasə edir. İstifadəçi `http://localhost:5432` və daxili admin ünvanını verir. Agent daxili paneli oxuyub cavabda göstərir. Ona görə agentin brauzeri ayrı şəbəkədə, heç bir açar olmadan işləməlidir.

## Nə vaxt lazımdır

- **Lazımdır:** server istifadəçi və ya agent verən ünvanı açır
- **Hələ lazım deyil:** server yalnız kodda yazılmış ünvanlara gedir.

## AI burada nəyi səhv edir

- Yalnız mətndə `localhost` sözünü yoxlayır, halbuki domen daxili IP-yə yönələ bilər.
- Yönləndirməni izləyir, son ünvanı yoxlamır.
- Cavabın ölçüsünə və vaxtına hədd qoymur.

## Yoxlama siyahısı

- [ ] Daxili IP aralıqları bağlıdır
- [ ] Yönləndirmədən sonra da yoxlanır
- [ ] Bulud metadata v2 rejimindədir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "SSRF" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every place where the server fetches an address given by a user, a webhook setting or an AI agent
2. PLAN (wait for my approval): propose allowed hosts, DNS and redirect checks, blocked private ranges, time and size limits, and a separate network for fetching
3. TEST: on your own test system request localhost, private IPs and a redirect to them, and expect refusal every time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Server-Side Request Forgery (SSRF) Explained And Demonstrated](https://www.youtube.com/watch?v=Zyt7lUO3mY8) — Loi Liang Yang, 6:13 (EN)
- ▶ [Почему SSRF становится такой популярной уязвимостью](https://www.youtube.com/watch?v=CTR2wnnxSEo) — Полосатый ИНФОБЕЗ, 14:43 (RU)

**Əlaqəli mövzular:** [İcazələrin idarəsi (IAM)](iam.md) · [Açarların idarəsi](secrets-management.md) · [AI agentlər](../../03-ai-systems/agents.md) · [Webhook-lar](../03-messaging-and-async/webhooks.md)

---

← [XSS (saytda yad skript)](xss.md) · [Təhlükəsizlik](README.md) · [CSRF (sizin adınızdan sorğu)](csrf.md) →
