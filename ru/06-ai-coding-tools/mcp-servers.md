[Azərbaycanca](../../az/06-ai-coding-tools/mcp-servers.md) · [English](../../en/06-ai-coding-tools/mcp-servers.md) · **Русский**

# Полезные MCP-серверы

> Дополнительные руки для агента. Достаточно 3–5: каждый занимает место в контексте.

| Server | Что даёт | Когда |
| --- | --- | --- |
| [Context7](https://github.com/upstash/context7) | Свежая документация библиотек | ИИ пишет устаревшие функции |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Открывает браузер, кликает, снимает скриншоты | Агент должен видеть свою работу |
| [GitHub MCP](https://github.com/github/github-mcp-server) | Issues, PR, поиск кода | Если не хватает `gh` CLI |
| [Serena](https://github.com/oraios/serena) | Поиск функций и ссылок в большом коде | Больше 100 000 строк |
| [Supabase MCP](https://supabase.com/docs/guides/getting-started/mcp) | Таблицы, логи, документация | Только база разработки, только чтение |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Превращает сайты в чистый текст | Много исследований |

```powershell
claude mcp add playwright npx @playwright/mcp@latest
```

```powershell
npx ctx7 setup
```

- [ ] Источник официальный и обновляется.
- [ ] Сервер базы только на чтение.
- [ ] Сервер, не нужный месяц, удалён.

**Урок:** [MCP](../03-ai-systems/mcp.md) · [prompt injection](../03-ai-systems/prompt-injection.md)

- ▶ [Claude's Model Context Protocol is here... Let's test it](https://www.youtube.com/watch?v=HyzlYwjoXOQ) — Fireship, 8:08 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
