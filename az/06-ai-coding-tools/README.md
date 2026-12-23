**Azərbaycanca** · [English](../../en/06-ai-coding-tools/README.md) · [Русский](../../ru/06-ai-coding-tools/README.md)

# AI ilə kod yazma alətləri

> Hansı aləti seçmək, necə qurmaq və peşəkarların gündəlik işi necə təşkil etdiyi.

**Bu bölmədə:** [Peşəkar iş qaydası](pro-practices.md) · [Layihəni agentə hazırlamaq](project-setup.md) · [Faydalı MCP serverləri](mcp-servers.md)

## Seçim

| Siz | Başlayın |
| --- | --- |
| Heç vaxt kod yazmamısınız, ideyanı görmək istəyirsiniz | [Lovable](https://lovable.dev) və ya [Google AI Studio](https://aistudio.google.com) |
| Redaktorda işləməyi sevirsiniz | Cursor, GitHub Copilot, Antigravity |
| Böyük işləri agentə həvalə etmək istəyirsiniz | Claude Code, Codex |
| Öz model açarınızı işlətmək istəyirsiniz | opencode, Cline |
| Pulsuz başlamaq istəyirsiniz | Antigravity, Copilot Free, Gemini CLI |

## Müqayisə

Yoxlanılıb: 23 dekabr 2026.

| Alət | Harada işləyir | Pulsuz | Ödənişli | Son yenilənmə |
| --- | --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs) | Terminal, VS Code, JetBrains, masaüstü, veb | – | Claude planı ilə: Pro $20, Max $100 | 2026-12-23 |
| [Codex](https://developers.openai.com/codex) | Terminal, redaktor, bulud; açıq kod | – | ChatGPT planı və ya API | 2026-12-23 |
| [Cursor](https://cursor.com) ¹ | Öz redaktoru | məhdud | $8 / $30 / $100 / $200 | – |
| [GitHub Copilot](https://github.com/features/copilot) | VS Code, JetBrains, CLI, GitHub | ayda 2 000 tamamlama | Pro $10, Pro+ $39, Max $100 | – |
| [Antigravity](https://antigravity.google) | Google-un tətbiqi, CLI və redaktoru | həftəlik limit | Google AI Pro $19.99 | – |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Terminal, açıq kod | var | API üzrə | 2026-12-17 |
| [opencode](https://github.com/anomalyco/opencode) | Terminal, istənilən model | açıq kod | model xərci | 2026-11-17 |
| [Cline](https://github.com/cline/cline) | VS Code, CLI, istənilən model | açıq kod | model xərci | – |
| [Lovable](https://lovable.dev) | Brauzer, kodsuz | gündəlik kredit | saytda | – |

¹ Cursor-un qiymət səhifəsi indi Grok planlarına aparır; əvvəlki Cursor planları köhnə abunəçilərdə qalır.

## Bir alət seçin, iki deyil

Bir aylıq bir alətlə işləyin. Nəticəni alətin adı yox, bunlar müəyyən edir: aydın tapşırıq, düzgün kontekst və yoxlama. Bunları [Peşəkar iş qaydası](pro-practices.md) səhifəsində öyrənin.

## Claude Code: 5 dəqiqəyə başlanğıc

```powershell
irm https://claude.ai/install.ps1 | iex
```

```powershell
cd D:\projects\my-app
claude
```

İlk mesaj kimi bunu yazın:

```text
Read this project without changing anything. Tell me in 10 lines: what it does, how it is built, how to run it,
and the three riskiest places. Then suggest an AGENTS.md of at most 60 lines and wait for my approval.
```

- ▶ [Claude Code - Full Tutorial for Beginners](https://www.youtube.com/watch?v=ntDIxaeo3Wg) — Tech With Tim, 35:49 (EN)
- ▶ [Getting started with Codex](https://www.youtube.com/watch?v=px7XlbYgk7I) — OpenAI, 53:02 (EN)
- ▶ [Süni İntellekt Dərsləri - 1.1 Süni İntellekt nədir? – AI necə işləyir? – Microsoft 365 Copilot](https://www.youtube.com/watch?v=SVk0NsWn_J8) — Handex, 11:05 (AZ)
- ▶ [Git #12 - GitHub. GitHub nədir, nə işimizə yarayır](https://www.youtube.com/watch?v=wJusOf192Rs) — Sattar Amrahov, 5:42 (AZ)

---

[Əsas səhifə](../../README.md)
