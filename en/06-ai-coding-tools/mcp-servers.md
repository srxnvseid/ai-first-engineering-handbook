[Azərbaycanca](../../az/06-ai-coding-tools/mcp-servers.md) · **English** · [Русский](../../ru/06-ai-coding-tools/mcp-servers.md)

# Useful MCP servers

> Extra hands for an agent. 3–5 are enough: each one takes space in the context.

| Server | What it gives | When |
| --- | --- | --- |
| [Context7](https://github.com/upstash/context7) | Current docs of libraries | AI writes old function names |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Opens a browser, clicks, takes screenshots | The agent must see its own work |
| [GitHub MCP](https://github.com/github/github-mcp-server) | Issues, PRs, code search | If the `gh` CLI is not enough |
| [Serena](https://github.com/oraios/serena) | Finds functions and references in large code | Over 100,000 lines of code |
| [Supabase MCP](https://supabase.com/docs/guides/getting-started/mcp) | Tables, logs, docs | Development database only, read only |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Turns sites into clean text | You do a lot of research |

```powershell
claude mcp add playwright npx @playwright/mcp@latest
```

```powershell
npx ctx7 setup
```

- [ ] The source is official and maintained.
- [ ] The database server is read only.
- [ ] A server unused for a month was removed.

**Lesson:** [MCP](../03-ai-systems/mcp.md) · [prompt injection](../03-ai-systems/prompt-injection.md)

- ▶ [Claude's Model Context Protocol is here... Let's test it](https://www.youtube.com/watch?v=HyzlYwjoXOQ) — Fireship, 8:08 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
