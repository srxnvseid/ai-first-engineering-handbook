[Azərbaycanca](../../az/08-ai-vault/connect-tools.md) · **English** · [Русский](../../ru/08-ai-vault/connect-tools.md)

# Connect tools to the vault

> One source, many tools. Do not write the rules in each tool; point them all to one file.

| Tool | Reads from | How to connect |
| --- | --- | --- |
| Claude Code | `~/.claude/CLAUDE.md` | One line: `@C:/my-vault/AGENTS.md` |
| Codex | `~/.codex/AGENTS.md` | A copy of the file (script below) |
| Gemini CLI | `~/.gemini/GEMINI.md` | A copy of the file |
| Cursor | Settings → Rules | Paste the text; `AGENTS.md` in the project |
| ChatGPT, Claude, Gemini (web) | Custom instructions, Projects | Paste a short version of `AGENTS.md`, upload the needed notes to a project |
| Gemini Notebook (formerly NotebookLM) | Uploaded sources | Add the project folder as sources |

## A script that updates the copies (Windows)

`sync-agents.ps1`

```powershell
$source = "C:\my-vault\AGENTS.md"
$targets = @("$HOME\.codex\AGENTS.md", "$HOME\.gemini\GEMINI.md")

foreach ($target in $targets) {
    $folder = Split-Path $target
    if (-not (Test-Path $folder)) { New-Item -ItemType Directory -Path $folder | Out-Null }
    if (Test-Path $target) { Copy-Item $target "$target.bak" -Force }   # keep the old version
    Copy-Item $source $target -Force
    Write-Output "Updated $target"
}
```

Edit only the file in the vault, then run the script. Do not edit the copies by hand.

## Vault and project: which one wins?

```mermaid
flowchart LR
  V[Vault AGENTS.md: me and my style] --> A[AI agent]
  P[Project AGENTS.md: code rules] -->|wins| A
  A --> O[Result]
```

- **Vault:** what is true in every project. Style, language, permissions.
- **Project repo:** what concerns the whole team. Commands, architecture.
- Do not put personal paths and notes in a team repo.

## Common mistakes

| Mistake | What happens | Better |
| --- | --- | --- |
| A 300-line `AGENTS.md` | AI forgets half of it | 80 lines + links |
| Loading the whole vault | Expensive and confusing | Read the index, search the rest |
| AI adds rules by itself | Contradictions pile up | AI proposes, you approve |

- ▶ [How To Build The ULTIMATE AI Second Brain (Obsidian + Claude Code)](https://www.youtube.com/watch?v=4l8MXYUqGaA) — KJ Rainey, 58:33 (EN)
- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
