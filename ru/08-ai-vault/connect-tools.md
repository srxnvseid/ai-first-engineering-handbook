[Azərbaycanca](../../az/08-ai-vault/connect-tools.md) · [English](../../en/08-ai-vault/connect-tools.md) · **Русский**

# Подключить инструменты к хранилищу

> Один источник, много инструментов. Не пишите правила в каждом, направьте всех к одному файлу.

| Инструмент | Откуда читает | Как подключить |
| --- | --- | --- |
| Claude Code | `~/.claude/CLAUDE.md` | Одна строка: `@C:/my-vault/AGENTS.md` |
| Codex | `~/.codex/AGENTS.md` | Копия файла (скрипт ниже) |
| Gemini CLI | `~/.gemini/GEMINI.md` | Копия файла |
| Cursor | Настройки → Rules | Вставьте текст, в проекте `AGENTS.md` |
| ChatGPT, Claude, Gemini (веб) | Инструкции, проекты | Вставьте короткую версию `AGENTS.md`, загрузите нужные заметки в проект |
| Gemini Notebook (ранее NotebookLM) | Загруженные источники | Добавьте папку проекта как источники |

## Скрипт обновления копий (Windows)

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

Правьте только файл в хранилище, затем запускайте скрипт. Копии вручную не меняйте.

## Хранилище и проект: что важнее?

```mermaid
flowchart LR
  V[AGENTS.md хранилища: я и мой стиль] --> A[ИИ-агент]
  P[AGENTS.md проекта: правила кода] -->|важнее| A
  A --> O[Результат]
```

- **Хранилище:** то, что верно везде. Стиль, язык, разрешения.
- **Репозиторий проекта:** то, что касается всей команды. Команды, архитектура.
- Не пишите личные пути и заметки в командный репозиторий.

## Частые ошибки

| Ошибка | Что происходит | Лучше |
| --- | --- | --- |
| `AGENTS.md` на 300 строк | ИИ забывает половину | 80 строк + ссылки |
| Загрузить всё хранилище | Дорого и путано | Читать индекс, остальное искать |
| ИИ сам добавляет правила | Копятся противоречия | ИИ предлагает, вы одобряете |

- ▶ [Claude Code + Obsidian – Мой ИИ-рабочий стек 2026](https://www.youtube.com/watch?v=YgX23uWEuOc) — Продуктивный Совет, 18:34 (RU)
- ▶ [How To Build The ULTIMATE AI Second Brain (Obsidian + Claude Code)](https://www.youtube.com/watch?v=4l8MXYUqGaA) — KJ Rainey, 58:33 (EN)
- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
