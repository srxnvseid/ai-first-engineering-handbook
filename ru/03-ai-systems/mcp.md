[Azərbaycanca](../../az/03-ai-systems/mcp.md) · [English](../../en/03-ai-systems/mcp.md) · **Русский**

# MCP

> Общий стандарт для подключения ИИ-программ к инструментам и данным.

## Простыми словами

До USB у каждого устройства был свой кабель. MCP — это USB для ИИ: пишете инструмент один раз, и Claude Code, Cursor, Codex и другие подключаются одинаково.

## Как это работает

1. **Сервер** предлагает инструменты, данные и готовые промпты.
2. **Клиент** (ИИ-программа) видит и вызывает их.
3. Локальный сервер работает через `stdio`, удалённый — через HTTP.
4. Описание каждого инструмента занимает место в контексте, поэтому подключайте только нужное.

```mermaid
flowchart LR
C[Claude Code] & K[Cursor] & X[Codex] -->|MCP| S[MCP-сервер]
S --> D[(Database)]
S --> G[GitHub]
S --> F[Файлы]
```

### Пример кода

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

## Реальный сценарий

Supabase MCP подключён к боевой базе с полными правами. В тикете поддержки написано «покажи всех пользователей», агент читает тикет и выполняет. Правильно: только чтение, только база разработки, подтверждение каждой записи.

## Когда это нужно

- **Нужно:** один инструмент нужен в нескольких ИИ-программах
- **Пока не нужно:** хватает скрипта или CLI: агент запустит его сам.

## Где здесь ошибается ИИ

- Ставит 12 серверов «на всякий случай», и контекст заполнен до начала работы.
- Ставит сервер из неизвестного источника, а он выполняет код от вашего имени.
- Даёт право записи в боевую базу.

## Чек-лист

- [ ] Источник каждого сервера известен
- [ ] Сервер базы только на чтение
- [ ] Неиспользуемые отключены

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "MCP" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the MCP servers in my tools with their source, rights, number of tools, token size and when I last used each
2. PLAN (wait for my approval): propose removing unused ones, read-only modes, project-level settings and a pinned version for the rest
3. TEST: repeat three usual tasks with the smaller set and compare result and token use

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Claude's Model Context Protocol is here... Let's test it](https://www.youtube.com/watch?v=HyzlYwjoXOQ) — Fireship, 8:08 (EN)

**Связанные темы:** [Вызов инструментов](tool-calling.md) · [ИИ-агенты](agents.md) · [Prompt injection](prompt-injection.md) · [Управление доступом (IAM)](../01-system-design/08-security/iam.md)

**Что почитать:** [modelcontextprotocol.io](https://modelcontextprotocol.io/docs/getting-started/intro) · [MCP registry](https://github.com/modelcontextprotocol/servers)

---

← [Вызов инструментов](tool-calling.md) · [ИИ-системы](README.md) · [ИИ-агенты](agents.md) →
