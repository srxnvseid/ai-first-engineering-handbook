**Azərbaycanca** · [English](../../en/07-skills-and-workflows/README.md) · [Русский](../../ru/07-skills-and-workflows/README.md)

# Skill-lər və iş axınları

> AI agent üçün ən faydalı 30 skill və 10 hazır iş axını.

**Bu bölmədə:** [10 iş axını](workflows.md) · [Öz skill-inizi yazın](write-a-skill.md)

## Skill nədir?

Skill bir qovluqdur, içində `SKILL.md` faylı var: müəyyən işi necə görməyin təlimatı. Agent əvvəl yalnız adını və bir cümləlik izahını görür. İş uyğun gələndə tam mətni oxuyur. Ona görə 30 skill quraşdırmaq 30 uzun prompt yazmaq deyil. Eyni format Claude Code, Codex, Cursor, Gemini CLI və başqalarında işləyir: [agentskills.io](https://agentskills.io).

## Ən faydalı 30 skill

Sıra populyarlığa yox, gündəlik işdə faydaya görədir. Bu, redaktə seçimidir. Quraşdırma əmrləri layihələrin öz səhifəsindən götürülüb.

### Düşünmə və plan

| # | Skill | Nə edir | Mənbə |
| --- | --- | --- | --- |
| 1 | brainstorming | Kod yazmazdan əvvəl suallarla ideyanı dəqiqləşdirir | superpowers |
| 2 | writing-plans | İşi yoxlana bilən kiçik addımlara bölür | superpowers |
| 3 | executing-plans | Planı addım-addım, dayanacaqlarla icra edir | superpowers |
| 4 | spec-kit | Tələb → plan → tapşırıqlar → kod | [github/spec-kit](https://github.com/github/spec-kit) |
| 5 | ponytail | Ən kiçik düzgün həlli seçdirir, artıq kodu kəsir | [ponytail](https://github.com/DietrichGebert/ponytail) |

### Keyfiyyət

| # | Skill | Nə edir | Mənbə |
| --- | --- | --- | --- |
| 6 | systematic-debugging | Təxmin etmədən səbəbi tapdırır | superpowers |
| 7 | test-driven-development | Əvvəl uğursuz test, sonra kod | superpowers |
| 8 | verification-before-completion | "Hazırdır" deməzdən əvvəl sübut istəyir | superpowers |
| 9 | requesting-code-review | Diff-i təzə agentə yoxladır | superpowers |
| 10 | webapp-testing | Yerli saytı brauzerdə sınayır | anthropics/skills |

### Kod və stack

| # | Skill | Nə edir | Mənbə |
| --- | --- | --- | --- |
| 11 | graphify | Bütün layihəni sual verilə bilən qrafa çevirir | [graphify](https://github.com/Graphify-Labs/graphify) |
| 12 | react-best-practices | React və Next.js sürət qaydaları | vercel-labs/agent-skills |
| 13 | supabase-postgres-best-practices | Sorğu, indeks, RLS qaydaları | supabase/agent-skills |
| 14 | cloudflare | Workers, R2, D1 düzgün qurulması | cloudflare/skills |
| 15 | claude-api | Claude API-nin cari yazılışı | anthropics/skills |
| 16 | mcp-builder | Öz MCP serverinizi qurmaq | anthropics/skills |
| 17 | using-git-worktrees | Paralel işlər üçün ayrı qovluqlar | superpowers |

### Dizayn və media

| # | Skill | Nə edir | Mənbə |
| --- | --- | --- | --- |
| 18 | impeccable | Dizaynı tənqid edir, "AI görünüşünü" təmizləyir | [impeccable](https://github.com/pbakaus/impeccable) |
| 19 | frontend-design | Xarakterli, şablon olmayan interfeys | anthropics/skills |
| 20 | web-design-guidelines | Əlçatanlıq və UX yoxlaması | vercel-labs/agent-skills |
| 21 | diagram-design | Jurnal səviyyəsində sxemlər | [diagram-design](https://github.com/cathrynlavery/diagram-design) |
| 22 | hyperframes | HTML-dən video | [hyperframes](https://github.com/heygen-com/hyperframes) |
| 23 | motion-design-skill | Animasiyada vaxt və ritm qaydaları | [LottieFiles](https://github.com/LottieFiles/motion-design-skill) |

### Bilik və gündəlik iş

| # | Skill | Nə edir | Mənbə |
| --- | --- | --- | --- |
| 24 | obsidian-skills | Obsidian qeydləri və bazaları ilə iş | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) |
| 25 | claude-mem | Sessiyalar arası yaddaş | [claude-mem](https://github.com/thedotmack/claude-mem) |
| 26 | docx, pdf, pptx, xlsx | Ofis faylları yaratmaq və oxumaq | anthropics/skills |
| 27 | firecrawl | Saytları oxuyub araşdırma aparmaq | [firecrawl/skills](https://github.com/firecrawl/skills) |
| 28 | i-have-adhd | Cavabı əvvələ çıxarır, addımları nömrələyir | [i-have-adhd](https://github.com/ayghri/i-have-adhd) |
| 29 | caveman | Qısa cavab, az token | [caveman](https://github.com/JuliusBrussee/caveman) |
| 30 | skill-creator | Yeni skill yazmaq və ölçmək | anthropics/skills |

## Quraşdırma

Claude Code daxilində (söhbət pəncərəsinə yazılır):

```text
/plugin install superpowers@claude-plugins-official
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
/plugin install document-skills@anthropic-agent-skills
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Terminalda, istənilən agent üçün (hansına quraşdırılacağını soruşur):

```powershell
npx skills add vercel-labs/agent-skills
npx skills add supabase/agent-skills
npx skills add https://github.com/cloudflare/skills
npx skills add heygen-com/hyperframes
npx skills add cathrynlavery/diagram-design
npx skills add https://github.com/obsidianmd/obsidian-skills
npx impeccable install
```

```powershell
uv tool install graphifyy
graphify install
```

## Neçəsini quraşdırmalı?

**5 ilə başlayın:** brainstorming, systematic-debugging, verification-before-completion, ponytail və öz stack-iniz üçün bir ədəd. Qalanını yalnız ehtiyac yarananda əlavə edin. Skill-in yalnız adı və izahı daim yüklü olsa da, 200 ədəd olanda agent səhvini seçir.

> **Təhlükəsizlik.** Skill kod işlədə bilər. Quraşdırmazdan əvvəl `SKILL.md` və `scripts/` qovluğunu oxuyun, yalnız tanıdığınız mənbədən götürün, naməlum "3 000 skill" toplularını bütöv quraşdırmayın.

Daha çox: [anthropics/skills](https://github.com/anthropics/skills) · [obra/superpowers](https://github.com/obra/superpowers) · [affaan-m/ECC](https://github.com/affaan-m/ECC) · [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) · [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) · [skills.sh](https://skills.sh)

- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [7 Скиллов для Claude — настолько мощных, что кажутся «НЕЧЕСТНЫМИ» (Они Взорвут Вашу Продуктивность)](https://www.youtube.com/watch?v=3pOIOcYMt6o) — Артём Воронков, 8:43 (RU)
- ▶ [Full Course: Spec-Driven Development with Coding Agents](https://www.youtube.com/watch?v=hy8UstR2NEg) — DeepLearningAI, 1:01:34 (EN)

---

[Əsas səhifə](../../README.md)
