[Azərbaycanca](../../az/06-ai-coding-tools/README.md) · [English](../../en/06-ai-coding-tools/README.md) · **Русский**

# ИИ-инструменты для кода

> Какой инструмент выбрать, как настроить и как профессионалы строят рабочий день.

**В этом разделе:** [Как работают профессионалы](pro-practices.md) · [Подготовить проект для агента](project-setup.md) · [Полезные MCP-серверы](mcp-servers.md)

## Выбор

| Вы | Начните с |
| --- | --- |
| Никогда не писали код и хотите увидеть идею | [Lovable](https://lovable.dev) или [Google AI Studio](https://aistudio.google.com) |
| Любите работать в редакторе | Cursor, GitHub Copilot, Antigravity |
| Хотите поручать агенту большие задачи | Claude Code, Codex |
| Хотите свой ключ модели | opencode, Cline |
| Хотите начать бесплатно | Antigravity, Copilot Free, Gemini CLI |

## Сравнение

Проверено: 23 декабря 2026.

| Инструмент | Где работает | Бесплатно | Платно | Обновление |
| --- | --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs) | Терминал, VS Code, JetBrains, десктоп, веб | – | С планом Claude: Pro $20, Max $100 | 2026-12-23 |
| [Codex](https://developers.openai.com/codex) | Терминал, редактор, облако; открытый код | – | План ChatGPT или API | 2026-12-23 |
| [Cursor](https://cursor.com) ¹ | Свой редактор | ограничено | $8 / $30 / $100 / $200 | – |
| [GitHub Copilot](https://github.com/features/copilot) | VS Code, JetBrains, CLI, GitHub | 2 000 дополнений в месяц | Pro $10, Pro+ $39, Max $100 | – |
| [Antigravity](https://antigravity.google) | Приложение, CLI и редактор Google | недельный лимит | Google AI Pro $19.99 | – |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Терминал, открытый код | есть | по API | 2026-12-17 |
| [opencode](https://github.com/anomalyco/opencode) | Терминал, любая модель | открытый код | цена модели | 2026-11-17 |
| [Cline](https://github.com/cline/cline) | VS Code, CLI, любая модель | открытый код | цена модели | – |
| [Lovable](https://lovable.dev) | Браузер, без кода | кредиты в день | на сайте | – |

¹ Страница цен Cursor теперь ведёт на планы Grok; прежние планы Cursor остаются у старых подписчиков.

## Один инструмент, а не два

Месяц работайте с одним инструментом. Результат зависит не от названия, а от ясной задачи, верного контекста и проверки. Об этом — в [Как работают профессионалы](pro-practices.md).

## Claude Code: старт за 5 минут

```powershell
irm https://claude.ai/install.ps1 | iex
```

```powershell
cd D:\projects\my-app
claude
```

Первым сообщением напишите:

```text
Read this project without changing anything. Tell me in 10 lines: what it does, how it is built, how to run it,
and the three riskiest places. Then suggest an AGENTS.md of at most 60 lines and wait for my approval.
```

- ▶ [Claude Code - Full Tutorial for Beginners](https://www.youtube.com/watch?v=ntDIxaeo3Wg) — Tech With Tim, 35:49 (EN)
- ▶ [Getting started with Codex](https://www.youtube.com/watch?v=px7XlbYgk7I) — OpenAI, 53:02 (EN)

---

[Главная](../../README.ru.md)
