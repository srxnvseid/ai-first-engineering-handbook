**Azərbaycanca** · [English](../../en/03-ai-systems/context-engineering.md) · [Русский](../../ru/03-ai-systems/context-engineering.md)

# Kontekst mühəndisliyi (Context engineering)

> Modelin hər addımda məhz lazım olan məlumatı görməsini təmin etmək.

![Kontekst mühəndisliyi (Context engineering)](../../assets/context-window.az.svg)

## Sadə izah

Cərraha bütün xəstəxananın arxivini vermirsiniz. Masada bu xəstənin analizi, bir şəkil və lazım olan alətlər var. Artıq kağız da, çatışmayan kağız da təhlükəlidir.

## Necə işləyir

1. **Həmişə yüklü:** qısa qaydalar (`AGENTS.md`), layihənin xəritəsi.
2. **Lazım olanda:** sənədlər, skill-lər, fayllar. Agent onları özü axtarır.
3. **Kənarda saxlanan:** plan və qeydlər faylda.
4. **Təmizlənən:** uzun alət nəticələri, bitmiş iş.
5. Dörd xəta növü var: səhv fakt, artıq fakt, ziddiyyət, köhnə məlumat.

## Real ssenari

`AGENTS.md` 900 sətirdir, yarısı köhnəlib. Agent silinmiş qovluqdan danışır və test qaydasını unudur. Fayl 80 sətrə endirilir, qalanı mövzu üzrə ayrı fayllara keçir və lazım olanda oxunur. Düzəlişlərin sayı yarıya enir.

## Nə vaxt lazımdır

- **Lazımdır:** AI agentlə hər gün işləyirsiniz və ya agent qurursunuz
- **Hələ lazım deyil:** tək sual-cavab.

## AI burada nəyi səhv edir

- Hər səhvdən sonra yeni qayda əlavə edir, köhnəsini silmir.
- 40 aləti birdən qoşur: seçim çətinləşir, token gedir.
- Uzun söhbətdə yanlış fərziyyə qalır və hər cavaba təsir edir: təzə sessiya açın.

## Yoxlama siyahısı

- [ ] Daimi təlimat 150 sətirdən azdır
- [ ] Hər qayda hələ də doğrudur
- [ ] Yeni iş üçün yeni sessiya açılır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Context engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list everything my agent sees at the start and during work (rules, files, tools, results, history) with its token size, and mark what is stale, repeated, contradictory or unused
2. PLAN (wait for my approval): propose what stays always loaded, what loads on demand, what goes to notes and when to start fresh
3. TEST: repeat three real tasks and compare success, tokens and the number of my corrections

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

**Əlaqəli mövzular:** [Tokenlər və kontekst](tokens-and-context.md) · [Agent yaddaşı](agent-memory.md) · [RAG (sənədə əsaslanan cavab)](rag.md) · [Sxem çəkmək](../02-architecture/architecture-diagrams.md)

---

← [Prompt yazmaq](prompt-engineering.md) · [AI sistemləri](README.md) · [Strukturlu cavab](structured-output.md) →
