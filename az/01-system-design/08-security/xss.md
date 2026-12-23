**Azərbaycanca** · [English](../../../en/01-system-design/08-security/xss.md) · [Русский](../../../ru/01-system-design/08-security/xss.md)

# XSS (saytda yad skript)

> Hücumçunun yazdığı skriptin başqa istifadəçinin brauzerində işləməsi.

## Sadə izah

Elan lövhəsinə hamı vərəq asa bilir. Biri vərəq əvəzinə gizli mikrofon asır və lövhəyə yaxınlaşan hər kəsi dinləyir.

## Necə işləyir

1. Hücumçu şərhə mətn əvəzinə skript yazır.
2. Sayt onu olduğu kimi göstərir.
3. Skript digər istifadəçinin adından işləyir: məlumat oxuyur, düymə basır.
4. Qorunma: mətni mətn kimi göstərmək, HTML-i təmizləmək, CSP başlığı və `HttpOnly` kuki.

### Kod nümunəsi

```tsx
import DOMPurify from "isomorphic-dompurify";

// React escapes text by default: safe
<p>{comment.text}</p>

// Needed for rich text or AI output in HTML: clean it first
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.html) }} />
```

## Real ssenari

Mağazada rəy sahəsi HTML qəbul edir. Kimsə rəyə skript yazır, admin rəyləri açır və skript adminin sessiyası ilə yeni admin yaradır. Rəyi adi mətn kimi göstərmək bütün hücumu bağlayır.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçi və ya AI mətni ekranda göstərilir
- **Hələ lazım deyil:** yalnız özünüzün yazdığı sabit mətn.

## AI burada nəyi səhv edir

- Markdown və AI cavabını təmizləmədən HTML edir.
- Tokeni `localStorage`-də saxlayır: skript onu oxuya bilir.
- CSP-ni `unsafe-inline` ilə yazır və qoruma demək olar itir.

## Yoxlama siyahısı

- [ ] HTML göstərilən hər yerdə təmizləmə var
- [ ] Sessiya kukisi `HttpOnly`-dir
- [ ] CSP başlığı var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "XSS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find dangerouslySetInnerHTML, innerHTML, markdown and AI output shown as HTML, and links that accept javascript: addresses
2. PLAN (wait for my approval): propose plain text or cleaning for each, a Content-Security-Policy and HttpOnly cookies
3. TEST: save a harmless test script in every text field and check that it is shown as text everywhere

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Cross-Site Scripting: A 25-Year Threat That Is Still Going Strong](https://www.youtube.com/watch?v=z4LhLJnmoZ0) — IBM Technology, 9:33 (EN)
- ▶ [Как взламывают сайты? XSS уязвимость, SQL-injection, CSRF, Code Injection](https://www.youtube.com/watch?v=jJXnjzQmAkQ) — Иван Гончаров, 33:04 (RU)

**Əlaqəli mövzular:** [CSRF (sizin adınızdan sorğu)](csrf.md) · [CORS](cors.md) · [Prompt injection](../../03-ai-systems/prompt-injection.md)

---

← [SQL inyeksiyası](sql-injection.md) · [Təhlükəsizlik](README.md) · [SSRF (serverin aldadılması)](ssrf.md) →
