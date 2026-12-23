**Azərbaycanca** · [English](../../en/03-ai-systems/agent-memory.md) · [Русский](../../ru/03-ai-systems/agent-memory.md)

# Agent yaddaşı (Agent memory)

> Sessiyalar arasında qalmalı olan bilikləri faylda və ya bazada saxlamaq.

![Agent yaddaşı (Agent memory)](../../assets/vault-flow.az.svg)

## Sadə izah

Yaddaşını hər axşam itirən işçi. Ağıllıdır, amma səhər heç nə xatırlamır. Ona dəftər verirsiniz: qərarlar, vərdişlər, yarımçıq iş. Dəftər köhnəlsə, səhv yola aparar.

## Necə işləyir

1. **İş yaddaşı:** indiki söhbət.
2. **Hadisələr:** nə edildi, harada dayandıq (`Progress.md`).
3. **Biliklər:** layihə, qərarlar, üstünlüklər.
4. **Bacarıqlar:** addım-addım işlər (skill).
5. Başda yalnız qısa siyahı (indeks) yüklənir, qalanı lazım olanda oxunur.

## Real ssenari

Bir həftə Claude Code, sonra Codex işlədirsiniz. Hər dəfə layihəni yenidən izah edirsiniz. Ortaq qovluqda "son sessiya" və "qalan iş" faylları olanda ikinci agent 30 saniyəyə davam edir. Bunun üçün baza yox, 4 ədəd Markdown faylı kifayət edir. Tam təlimat [AI yaddaşı](../08-ai-vault/README.md) bölməsindədir.

## Nə vaxt lazımdır

- **Lazımdır:** layihə bir gündən uzun çəkir və ya bir neçə AI alətiniz var
- **Hələ lazım deyil:** birdəfəlik iş.

## AI burada nəyi səhv edir

- Hər şeyi yazır, heç nəyi silmir: köhnə fakt yeni fakt kimi oxunur.
- Yaddaşa parol və müştəri məlumatı yazır.
- İlk gündən vektor bazası qurur.

## Yoxlama siyahısı

- [ ] Hər qeydin tarixi var
- [ ] Köhnəlmiş qeyd düzəldilir, üstünə yazılmır
- [ ] Sirr və şəxsi məlumat yoxdur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Agent memory" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what the agent should remember between sessions and where it is kept now, and mark secrets, personal data, stale facts and things the code already says
2. PLAN (wait for my approval): propose a small file-based memory with an index, a format, rules for writing, updating and deleting
3. TEST: start three fresh sessions with real tasks and count how often I repeat myself and how often old facts mislead the agent

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) — IBM Technology, 10:41 (EN)

**Əlaqəli mövzular:** [Kontekst mühəndisliyi](context-engineering.md) · [Çoxagentli sistem](multi-agent.md) · [RAG (sənədə əsaslanan cavab)](rag.md)

---

← [Çoxagentli sistem](multi-agent.md) · [AI sistemləri](README.md) · [Evals (AI yoxlaması)](evals.md) →
