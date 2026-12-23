**Azərbaycanca** · [English](../../en/03-ai-systems/multi-agent.md) · [Русский](../../ru/03-ai-systems/multi-agent.md)

# Çoxagentli sistem (Multi-agent systems)

> Böyük işi hər birinin öz konteksti olan bir neçə agent arasında bölmək.

## Sadə izah

Kitabxanada üç köməkçi eyni anda üç rəfi axtarır, siz qeydləri birləşdirirsiniz: sürətlidir. Amma üç nəfərə bir məktubu birlikdə yazdırsanız, üç üslub və ziddiyyət alarsınız.

## Necə işləyir

1. **Paralel oxuma:** araşdırma, kod axtarışı. Yaxşı işləyir.
2. **Yazan və yoxlayan:** biri qurur, təzə baxışlı ikincisi səhv axtarır. Çox faydalıdır.
3. **Paralel yazma:** eyni fayllara iki agent, risklidir; ayrı qovluq (`git worktree`) lazımdır.
4. Alt agent rəhbərin bildiklərini bilmir: tapşırıq tam yazılmalıdır.

```mermaid
flowchart TB
L[Rəhbər agent] --> A[Araşdırma 1] & B[Araşdırma 2] & C[Araşdırma 3]
A & B & C --> L
L --> R[Yoxlayan agent] --> O[Nəticə]
```

## Real ssenari

Bazar araşdırması: bir agent 12 rəqibi ardıcıl oxuyur, kontekst dolur, son 5-i səthi çıxır. Rəhbər 4 alt agentə 3 rəqib verir, hərəsi eyni formalı cədvəl qaytarır. Vaxt 4 dəfə azalır, token isə təxminən 3 dəfə artır. Araşdırma üçün dəyər, kiçik düzəliş üçün yox.

## Nə vaxt lazımdır

- **Lazımdır:** iş müstəqil hissələrə bölünür
- **Hələ lazım deyil:** addımlar bir-birindən asılıdır: bir agent.

## AI burada nəyi səhv edir

- "Memar, proqramçı, testçi, menecer" kimi rol oyunu qurur, qazancı isə ölçmür.
- Alt agentə "bunu davam et" yazır, lazımi məlumatı vermir.
- Hər alt agentə ən bahalı modeli verir.

## Yoxlama siyahısı

- [ ] Hər agentin aydın çıxış forması var
- [ ] Yekun qərarın bir sahibi var
- [ ] Tək agentlə müqayisə edilib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Multi-agent systems" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the task and show which parts are independent, which share files or decisions, and what one agent with a good context already achieves
2. PLAN (wait for my approval): if several agents are justified, define each one's goal, input, output format, budget and the single owner of the final result
3. TEST: compare one agent and the group on five tasks by quality, time and total tokens

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Multi Agent Systems Explained: How AI Agents & LLMs Work Together](https://www.youtube.com/watch?v=sWH0T4Zez6I) — IBM Technology, 7:57 (EN)
- ▶ [LLM и мультиагентные сценарии в действии: автоматизация процессов / Андрей Кузнецов](https://www.youtube.com/watch?v=KhPtJIDBROs) — Yandex for Developers, 36:23 (RU)

**Əlaqəli mövzular:** [AI agentlər](agents.md) · [Kontekst mühəndisliyi](context-engineering.md) · [Yarış vəziyyəti](../01-system-design/04-concurrency-and-memory/race-conditions.md) · [Agent yaddaşı](agent-memory.md)

---

← [AI agentlər](agents.md) · [AI sistemləri](README.md) · [Agent yaddaşı](agent-memory.md) →
