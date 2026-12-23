**Azərbaycanca** · [English](../../en/02-architecture/architecture-diagrams.md) · [Русский](../../ru/02-architecture/architecture-diagrams.md)

# Sxem çəkmək (Architecture diagrams)

> Sistemi bir baxışda göstərən və kodla birlikdə yaşayan sadə şəkil.

## Sadə izah

Metro xəritəsi küçələri, ağacları göstərmir, yalnız stansiyaları və xətləri. Məhz buna görə faydalıdır. Yaxşı sxem də artıq olanı atır.

## Necə işləyir

1. **Səviyyə 1, kontekst:** istifadəçilər, sizin sistem, xarici xidmətlər.
2. **Səviyyə 2, konteynerlər:** sayt, baza, növbə, yaddaş. Çoxlarına bu ikisi kifayətdir.
3. Hər oxun üstündə nə getdiyi yazılır.
4. Mermaid mətndir: git-də saxlanır, GitHub onu şəkil kimi göstərir, AI isə oxuyub yeniləyir.

### Kod nümunəsi

```text
flowchart LR
  user[Client phone] -->|HTTPS| web[Next.js on Vercel]
  web -->|SQL, RLS| db[(Supabase Postgres)]
  web -->|signed link| files[Cloudflare R2]
  web -->|job| queue[Inngest]
  queue -->|prompt| llm[Claude API]
  queue -->|SMS| sms[1sms.az]
```

## Real ssenari

Yeni proqramçı işə başlayır. Sənəd yoxdur, sistemi anlamaq 2 həftə çəkir. Repo-da bir Mermaid sxemi olanda həmin iş bir günə enir. AI agentə də eyni sxem verilir və o, artıq mövcud növbənin yanında ikincisini qurmur.

## Nə vaxt lazımdır

- **Lazımdır:** sistemdə 3-dən çox hissə var
- **Hələ lazım deyil:** bir səhifəlik sayt.

## AI burada nəyi səhv edir

- Kodda olmayan hissəni də çəkir, çünki "adətən belə olur".
- Hər sinfi və funksiyanı göstərir, şəkil oxunmur.
- Oxları yazısız qoyur.

## Yoxlama siyahısı

- [ ] Sxem `README` və ya `docs`-dadır
- [ ] Hər oxun üstündə yazı var
- [ ] Böyük dəyişiklikdə sxem də yenilənir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Architecture diagrams" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the code and list real parts, outside services, data stores and the protocol on every connection, and note anything you could not confirm
2. PLAN (wait for my approval): draw one context diagram and one container diagram in Mermaid with a sentence for each arrow
3. TEST: pick three arrows at random and show the exact code line that proves each one

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Əlaqəli mövzular:** [Sistemli düşüncə](systems-thinking.md) · [Qərar qeydləri (ADR)](architecture-decisions.md) · [Kontekst mühəndisliyi](../03-ai-systems/context-engineering.md)

---

← [Çoxmüştərili sistem](multi-tenancy.md) · [Arxitektura və sistemli düşüncə](README.md)
