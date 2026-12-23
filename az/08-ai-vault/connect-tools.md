**Azərbaycanca** · [English](../../en/08-ai-vault/connect-tools.md) · [Русский](../../ru/08-ai-vault/connect-tools.md)

# Alətləri vault-a qoşmaq

> Bir mənbə, çox alət. Qaydaları hər alətə ayrıca yazmayın, hamısını eyni fayla yönəldin.

| Alət | Haradan oxuyur | Necə qoşulur |
| --- | --- | --- |
| Claude Code | `~/.claude/CLAUDE.md` | Bir sətir: `@C:/my-vault/AGENTS.md` |
| Codex | `~/.codex/AGENTS.md` | Faylın surəti (aşağıdakı skript) |
| Gemini CLI | `~/.gemini/GEMINI.md` | Faylın surəti |
| Cursor | Ayarlar → Rules | Mətni yapışdırın, layihədə `AGENTS.md` |
| ChatGPT, Claude, Gemini (veb) | Şəxsi təlimat, Project | `AGENTS.md`-nin qısa variantını yapışdırın, lazımi qeydləri layihəyə yükləyin |
| Gemini Notebook (əvvəlki NotebookLM) | Yüklənmiş mənbələr | Layihə qovluğunu mənbə kimi əlavə edin |

## Surətləri yeniləyən skript (Windows)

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

Yalnız vault-dakı faylı düzəldin, sonra skripti işə salın. Surətləri əl ilə dəyişməyin.

## Vault və layihə: kim üstündür?

```mermaid
flowchart LR
  V[Vault AGENTS.md: mən və üslubum] --> A[AI agent]
  P[Layihənin AGENTS.md: kod qaydaları] -->|üstündür| A
  A --> O[Nəticə]
```

- **Vault:** hər layihədə keçərli olan. Üslub, dil, icazələr.
- **Layihə repo-su:** komandanın hamısına aid olan. Əmrlər, arxitektura.
- Şəxsi yol və qeydləri komanda repo-suna yazmayın.

## Tez-tez olan səhvlər

| Səhv | Nə olur | Düzgün |
| --- | --- | --- |
| 300 sətirlik `AGENTS.md` | AI yarısını unudur | 80 sətir + keçidlər |
| Bütün vault-u kontekstə vermək | Bahalı və qarışıq | İndeks oxunur, qalanı axtarılır |
| AI özü qayda əlavə edir | Ziddiyyətlər yığılır | AI təklif edir, siz təsdiqləyirsiniz |

- ▶ [How To Build The ULTIMATE AI Second Brain (Obsidian + Claude Code)](https://www.youtube.com/watch?v=4l8MXYUqGaA) — KJ Rainey, 58:33 (EN)
- ▶ [Claude Code + Obsidian – Мой ИИ-рабочий стек 2026](https://www.youtube.com/watch?v=YgX23uWEuOc) — Продуктивный Совет, 18:34 (RU)
- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
