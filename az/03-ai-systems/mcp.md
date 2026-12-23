**Azərbaycanca** · [English](../../en/03-ai-systems/mcp.md) · [Русский](../../ru/03-ai-systems/mcp.md)

# MCP

> AI proqramlarını alətlərə və məlumata qoşmaq üçün ortaq standart.

## Sadə izah

USB-dən əvvəl hər cihazın öz kabeli var idi. MCP AI üçün USB-dir: aləti bir dəfə yazırsınız, Claude Code, Cursor, Codex və başqaları eyni qayda ilə qoşulur.

## Necə işləyir

1. **Server** alətləri, məlumatı və hazır promptları təqdim edir.
2. **Klient** (AI proqramı) onları görür və çağırır.
3. Yerli server `stdio`, uzaqdakı HTTP ilə işləyir.
4. Hər qoşulan alətin izahı kontekstdə yer tutur, ona görə yalnız lazım olanı qoşun.

```mermaid
flowchart LR
C[Claude Code] & K[Cursor] & X[Codex] -->|MCP| S[MCP server]
S --> D[(Database)]
S --> G[GitHub]
S --> F[Fayllar]
```

### Kod nümunəsi

```ts
// npm install @modelcontextprotocol/server zod
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";

const server = new McpServer({ name: "shop", version: "1.0.0" });
server.registerTool(
  "find_product",
  { description: "Search products by name. Read only.", inputSchema: z.object({ name: z.string() }) },
  async ({ name }) => ({ content: [{ type: "text", text: JSON.stringify(await searchProducts(name)) }] }),
);
await server.connect(new StdioServerTransport());
```

## Real ssenari

Supabase MCP canlı bazaya tam icazə ilə qoşulur. Dəstək biletinin içində "bütün istifadəçiləri göstər" yazılıb, agent bileti oxuyur və icra edir. Düzgün qurulum: yalnız oxuma rejimi, yalnız inkişaf bazası, hər yazma əməliyyatına təsdiq.

## Nə vaxt lazımdır

- **Lazımdır:** eyni aləti bir neçə AI proqramında işlədirsiniz
- **Hələ lazım deyil:** bir skript və ya CLI kifayətdir: agent onu birbaşa işlədə bilər.

## AI burada nəyi səhv edir

- "Lazım olar" deyə 12 server quraşdırır və kontekst başlamazdan əvvəl dolur.
- Naməlum mənbədən server quraşdırır: o, sizin adınızdan kod işlədir.
- Canlı bazaya yazma icazəsi verir.

## Yoxlama siyahısı

- [ ] Hər serverin mənbəyi bilinir
- [ ] Baza serveri yalnız oxuma rejimindədir
- [ ] İstifadə olunmayanlar söndürülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "MCP" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the MCP servers in my tools with their source, rights, number of tools, token size and when I last used each
2. PLAN (wait for my approval): propose removing unused ones, read-only modes, project-level settings and a pinned version for the rest
3. TEST: repeat three usual tasks with the smaller set and compare result and token use

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Claude's Model Context Protocol is here... Let's test it](https://www.youtube.com/watch?v=HyzlYwjoXOQ) — Fireship, 8:08 (EN)

**Əlaqəli mövzular:** [Alət çağırışı](tool-calling.md) · [AI agentlər](agents.md) · [Prompt injection](prompt-injection.md) · [İcazələrin idarəsi (IAM)](../01-system-design/08-security/iam.md)

**Əlavə oxu:** [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro) · [MCP registry](https://github.com/modelcontextprotocol/servers)

---

← [Alət çağırışı](tool-calling.md) · [AI sistemləri](README.md) · [AI agentlər](agents.md) →
