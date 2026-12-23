**Azərbaycanca** · [English](../../../en/01-system-design/08-security/secrets-management.md) · [Русский](../../../ru/01-system-design/08-security/secrets-management.md)

# Açarların idarəsi (Secrets management)

> API açarı, parol və tokenləri koddan kənarda, təhlükəsiz yerdə saxlamaq və vaxtaşırı dəyişmək.

## Sadə izah

Evin açarını qapının üstünə yapışdırmırsınız. Qonşuya ehtiyat açar verirsinizsə, kimə verdiyinizi bilirsiniz və lazım olsa, kilidi dəyişirsiniz.

## Necə işləyir

1. Açarlar platformanın gizli bölməsində saxlanır (Vercel, Cloudflare, GitHub Secrets, Vault).
2. Yerli `.env` faylı `.gitignore`-dadır, repo-da yalnız `.env.example` var.
3. Hər mühit üçün ayrı açar olur.
4. Sızan açar silinmir, dəyişdirilir: git tarixçəsində qalır.

### Kod nümunəsi

```bash
# Is a key already in the history? (run in your own repo)
gitleaks git .
# Anything here is public: it is built into the browser code
grep -rn "NEXT_PUBLIC_" .env* src/
```

## Real ssenari

AI brauzer kodunda OpenAI açarını yazır ki, "işləsin". Botlar GitHub-ı daim gəzir və açar dəqiqələr içində tapılır. Səhər 900 dollarlıq hesab. Açar yalnız serverdə olmalı, xərc limiti isə hesabda qoyulmalıdır.

## Nə vaxt lazımdır

- **Lazımdır:** bir dənə də olsa açarınız var
- **Hələ lazım deyil:** açar istifadə etməyən layihə.

## AI burada nəyi səhv edir

- `NEXT_PUBLIC_` ilə gizli açarı brauzerə çıxarır.
- Supabase `service_role` açarını ön tərəfdə istifadə edir: o, bütün RLS qaydalarını keçir.
- Açarı çata və ya loga yazır.

## Yoxlama siyahısı

- [ ] Repo və tarixçədə açar yoxdur
- [ ] Hər açarın xərc və icazə limiti var
- [ ] Dəyişdirmə addımları yazılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Secrets management" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): search code, history, build output, logs and AI tool settings for keys, and list each secret with owner, rights and age, without printing values
2. PLAN (wait for my approval): propose where each one lives, narrower rights and a rotation order
3. TEST: rotate one key in staging and check that nothing breaks and the old key is refused

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Secrets Management?](https://www.youtube.com/watch?v=iETENR5MEB8) — IBM Technology, 9:11 (EN)
- ▶ [Управление секретами при помощи HashiCorp Vault](https://www.youtube.com/watch?v=vNj2rgAQKiE) — vtb, 56:18 (RU)

**Əlaqəli mövzular:** [İcazələrin idarəsi (IAM)](iam.md) · [Saxlanan məlumatın şifrələnməsi](encryption-at-rest.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md) · [Prompt injection](../../03-ai-systems/prompt-injection.md)

---

← [CSRF (sizin adınızdan sorğu)](csrf.md) · [Təhlükəsizlik](README.md) · [İcazələrin idarəsi (IAM)](iam.md) →
