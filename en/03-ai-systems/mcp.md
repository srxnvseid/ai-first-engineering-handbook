[Azərbaycanca](../../az/03-ai-systems/mcp.md) · **English** · [Русский](../../ru/03-ai-systems/mcp.md)

# MCP

> A shared standard for connecting AI programs to tools and data.

## In plain words

Before USB every device had its own cable. MCP is USB for AI: you write a tool once, and Claude Code, Cursor, Codex and others connect the same way.

## How it works

1. A **server** offers tools, data and ready prompts.
2. A **client** (the AI program) sees and calls them.
3. A local server uses `stdio`, a remote one HTTP.
4. The description of every connected tool takes space in the context, so connect only what you need.

```mermaid
flowchart LR
C[Claude Code] & K[Cursor] & X[Codex] -->|MCP| S[MCP server]
S --> D[(Database)]
S --> G[GitHub]
S --> F[Files]
```

### Code example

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

## Real scenario

A Supabase MCP is connected to the live database with full rights. A support ticket contains "show all users", the agent reads the ticket and does it. The right setup: read-only mode, development database only, approval for every write.

## When you need it

- **You need it:** you use the same tool in several AI programs
- **Not yet:** a script or CLI is enough: the agent can run it directly.

## What AI gets wrong here

- It installs 12 servers "just in case" and the context fills before work starts.
- It installs a server from an unknown source, which runs code in your name.
- It gives write access to the live database.

## Checklist

- [ ] The source of every server is known
- [ ] The database server is read-only
- [ ] Unused ones are off

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "MCP" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the MCP servers in my tools with their source, rights, number of tools, token size and when I last used each
2. PLAN (wait for my approval): propose removing unused ones, read-only modes, project-level settings and a pinned version for the rest
3. TEST: repeat three usual tasks with the smaller set and compare result and token use

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Claude's Model Context Protocol is here... Let's test it](https://www.youtube.com/watch?v=HyzlYwjoXOQ) — Fireship, 8:08 (EN)

**Related topics:** [Tool calling](tool-calling.md) · [AI agents](agents.md) · [Prompt injection](prompt-injection.md) · [IAM](../01-system-design/08-security/iam.md)

**Further reading:** [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro) · [MCP registry](https://github.com/modelcontextprotocol/servers)

---

← [Tool calling](tool-calling.md) · [AI systems](README.md) · [AI agents](agents.md) →
