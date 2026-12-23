**Azərbaycanca** · [English](../../en/03-ai-systems/agents.md) · [Русский](../../ru/03-ai-systems/agents.md)

# AI agentlər (AI agents)

> Məqsədi alıb növbəti addımı özü seçən, alət işlədən və nəticəni yoxlayan proqram.

![AI agentlər (AI agents)](../../assets/agent-loop.az.svg)

## Sadə izah

Skript yemək reseptidir: addım 1, 2, 3. Agent aşpazdır: soyuducuya baxır, nə varsa, ona görə qərar verir, dadına baxıb düzəldir. Resept bəs edirsə, aşpaz tutmaq bahadır.

## Necə işləyir

1. Dövrə: bax → düşün → alət işlət → nəticəyə bax → davam et və ya dayan.
2. **Workflow:** addımları siz yazırsınız, ucuz və proqnozlaşdırıla bilən.
3. **Agent:** addımları model seçir, çevik, amma bahalı.
4. Mütləq hədlər: addım sayı, pul, vaxt, icazələr və "dayan" şərti.

## Real ssenari

E-poçtları çeşidləmək üçün agent qurulur: bir məktub 40 saniyə və 0,20 dollar. Eyni iş sabit axınla (təsnif et → sahələri çıxar → bazaya yaz) 3 saniyə və 0,004 dollardır. Agent yalnız "bu müştərinin problemini araşdır" işində qalır, çünki orada addımlar əvvəlcədən bilinmir.

## Nə vaxt lazımdır

- **Lazımdır:** yol əvvəlcədən bilinmir və nəticəni yoxlamaq mümkündür (kod, araşdırma)
- **Hələ lazım deyil:** addımları yaza bilirsiniz: workflow qurun.

## AI burada nəyi səhv edir

- Hər problemə agent təklif edir.
- Dayanma şərti və xərc həddi qoymur.
- Agentin "hazırdır" sözünü yoxlamadan qəbul edir.

## Yoxlama siyahısı

- [ ] Addım, vaxt və pul həddi var
- [ ] Geri qaytarılmayan iş təsdiq istəyir
- [ ] Hər addım loglanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "AI agents" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): write what the agent decides alone, its tools, step and money limits, stop conditions and what it can break
2. PLAN (wait for my approval): show whether a fixed workflow would do the same job, and if an agent is needed propose the smallest one with limits, approvals and a log of each step
3. TEST: run 20 real tasks including impossible ones and report success, cost, steps and the worst thing it tried

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk) — AI Engineer, 15:09 (EN)
- ▶ [Что Такое ИИ Агенты — Полный Гайд Для Новичка](https://www.youtube.com/watch?v=do5h6kUi7IA) — ИИшенка | AI Automation, 12:57 (RU)

**Əlaqəli mövzular:** [Alət çağırışı](tool-calling.md) · [Çoxagentli sistem](multi-agent.md) · [Evals (AI yoxlaması)](evals.md) · [Kontekst mühəndisliyi](context-engineering.md)

**Əlavə oxu:** [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

---

← [MCP](mcp.md) · [AI sistemləri](README.md) · [Çoxagentli sistem](multi-agent.md) →
