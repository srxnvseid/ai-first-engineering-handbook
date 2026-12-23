[Azərbaycanca](../../az/06-ai-coding-tools/README.md) · **English** · [Русский](../../ru/06-ai-coding-tools/README.md)

# AI coding tools

> Which tool to choose, how to set it up and how professionals organise their day.

**In this section:** [How professionals work](pro-practices.md) · [Prepare a project for an agent](project-setup.md) · [Useful MCP servers](mcp-servers.md)

## Choosing

| You | Start with |
| --- | --- |
| Have never written code and want to see an idea | [Lovable](https://lovable.dev) or [Google AI Studio](https://aistudio.google.com) |
| Like to work in an editor | Cursor, GitHub Copilot, Antigravity |
| Want to hand large tasks to an agent | Claude Code, Codex |
| Want to use your own model key | opencode, Cline |
| Want to start for free | Antigravity, Copilot Free, Gemini CLI |

## Comparison

Checked: 23 December 2026.

| Tool | Where it runs | Free | Paid | Last update |
| --- | --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs) | Terminal, VS Code, JetBrains, desktop, web | – | With a Claude plan: Pro $20, Max $100 | 2026-12-23 |
| [Codex](https://developers.openai.com/codex) | Terminal, editor, cloud; open source | – | A ChatGPT plan or API | 2026-12-23 |
| [Cursor](https://cursor.com) ¹ | Its own editor | limited | $8 / $30 / $100 / $200 | – |
| [GitHub Copilot](https://github.com/features/copilot) | VS Code, JetBrains, CLI, GitHub | 2,000 completions a month | Pro $10, Pro+ $39, Max $100 | – |
| [Antigravity](https://antigravity.google) | Google's app, CLI and editor | weekly quota | Google AI Pro $19.99 | – |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Terminal, open source | yes | by API use | 2026-12-17 |
| [opencode](https://github.com/anomalyco/opencode) | Terminal, any model | open source | model cost | 2026-11-17 |
| [Cline](https://github.com/cline/cline) | VS Code, CLI, any model | open source | model cost | – |
| [Lovable](https://lovable.dev) | Browser, no code | daily credits | see site | – |

¹ Cursor's pricing page now leads to the Grok plans; earlier Cursor plans stay with existing subscribers.

## Choose one tool, not two

Work with one tool for a month. The result depends less on its name than on a clear task, the right context and checking. Learn these in [How professionals work](pro-practices.md).

## Claude Code: start in 5 minutes

```powershell
irm https://claude.ai/install.ps1 | iex
```

```powershell
cd D:\projects\my-app
claude
```

Write this as the first message:

```text
Read this project without changing anything. Tell me in 10 lines: what it does, how it is built, how to run it,
and the three riskiest places. Then suggest an AGENTS.md of at most 60 lines and wait for my approval.
```

- ▶ [Claude Code - Full Tutorial for Beginners](https://www.youtube.com/watch?v=ntDIxaeo3Wg) — Tech With Tim, 35:49 (EN)
- ▶ [Getting started with Codex](https://www.youtube.com/watch?v=px7XlbYgk7I) — OpenAI, 53:02 (EN)

---

[Home](../../README.en.md)
