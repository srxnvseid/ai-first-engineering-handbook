**Azərbaycanca** · [English](../../en/06-ai-coding-tools/mcp-servers.md) · [Русский](../../ru/06-ai-coding-tools/mcp-servers.md)

# Faydalı MCP serverləri

> Agentə əlavə əllər. 3–5 ədəd kifayətdir: hər biri kontekstdə yer tutur.

| Server | Nə verir | Nə vaxt |
| --- | --- | --- |
| [Context7](https://github.com/upstash/context7) | Kitabxanaların cari sənədləri | AI köhnə funksiya adı yazır |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Brauzeri açır, klikləyir, skrinşot çəkir | Agent öz işini görməlidir |
| [GitHub MCP](https://github.com/github/github-mcp-server) | Issue, PR, kod axtarışı | `gh` CLI kifayət etmirsə |
| [Serena](https://github.com/oraios/serena) | Böyük kodda funksiya və istinad axtarışı | Layihə 100 000 sətirdən böyükdür |
| [Supabase MCP](https://supabase.com/docs/guides/getting-started/mcp) | Cədvəllər, loglar, sənədlər | Yalnız inkişaf bazası, yalnız oxuma |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Saytı təmiz mətnə çevirir | Araşdırma çoxdur |

```powershell
claude mcp add playwright npx @playwright/mcp@latest
```

```powershell
npx ctx7 setup
```

- [ ] Mənbə rəsmidir və hələ yenilənir.
- [ ] Baza serveri yalnız oxuma rejimindədir.
- [ ] Bir ay işlənməyən server silinib.

**Dərs:** [MCP](../03-ai-systems/mcp.md) · [prompt injection](../03-ai-systems/prompt-injection.md)

- ▶ [Claude's Model Context Protocol is here... Let's test it](https://www.youtube.com/watch?v=HyzlYwjoXOQ) — Fireship, 8:08 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
