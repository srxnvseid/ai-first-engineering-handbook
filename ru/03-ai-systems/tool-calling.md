[Azərbaycanca](../../az/03-ai-systems/tool-calling.md) · [English](../../en/03-ai-systems/tool-calling.md) · **Русский**

# Вызов инструментов (Tool calling)

> Модель выбирает и вызывает ваши функции: посмотреть в базе, посчитать, отправить.

## Простыми словами

Гид по телефону сам никуда не идёт, но говорит: «открой полку 2, прочитай номер 5512». Руки — у вас, и полку без разрешения вы не откроете.

## Как это работает

1. Вы описываете имя инструмента, назначение и поля.
2. Когда нужно, модель отвечает: «вызови этот инструмент с такими значениями».
3. **Ваш код** проверяет права и делает работу.
4. Результат возвращается, модель отвечает или вызывает следующий инструмент.

```mermaid
sequenceDiagram
participant U as Пользователь
participant A as Ваш код
participant M as Model
U->>A: Где мой заказ?
A->>M: вопрос + инструменты
M-->>A: get_order(5512)
A->>A: проверить права, прочитать базу
A->>M: результат
M-->>U: Приедет завтра
```

### Пример кода

```ts
import Anthropic from "@anthropic-ai/sdk";
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const getOrder = betaZodTool({
  name: "get_order",
  description: "Status and delivery date of one order of the current customer.",
  inputSchema: z.object({ order_id: z.string() }),
  run: async ({ order_id }) => {
    const order = await db.order(order_id, session.userId);   // rights come from the session, not the model
    return order ? JSON.stringify(order) : "No such order for this customer.";
  },
});

const answer = await new Anthropic().beta.messages.toolRunner({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  tools: [getOrder],
  messages: [{ role: "user", content: question }],
});
```

## Реальный сценарий

Банковскому помощнику дали инструмент `run_sql`. Пользователь хитрым вопросом узнаёт чужой баланс: модель сама пишет запрос. Вместо него дают `get_my_balance()` без параметров, пользователь берётся из сессии. Утечка невозможна.

## Когда это нужно

- **Нужно:** модели нужны живые данные или действие
- **Пока не нужно:** ответ следует только из данного текста.

## Где здесь ошибается ИИ

- Делает `user_id` параметром: модель может написать любой номер.
- Создаёт 25 похожих инструментов, модель выбирает не тот.
- Возвращает пустоту вместо текста ошибки, и модель выдумывает.

## Чек-лист

- [ ] Права берутся из сессии
- [ ] Деньги, удаление и отправку подтверждает человек
- [ ] В описании сказано, когда применять инструмент

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Tool calling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the tools my AI can call and mark unclear names, overlapping tools, huge results, unhelpful errors, and any action done with rights taken from the model's text
2. PLAN (wait for my approval): propose fewer, clearer tools, short results, rights from the session and human approval for money, deletion and messages
3. TEST: run 20 requests, including ones that need no tool, and check tool choice, arguments and refusals

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is Tool Calling? Connecting LLMs to Your Data](https://www.youtube.com/watch?v=h8gMhXYAv1k) — IBM Technology, 4:57 (EN)

**Связанные темы:** [MCP](mcp.md) · [ИИ-агенты](agents.md) · [Структурированный ответ](structured-output.md) · [Prompt injection](prompt-injection.md)

---

← [RAG (ответы по документам)](rag.md) · [ИИ-системы](README.md) · [MCP](mcp.md) →
