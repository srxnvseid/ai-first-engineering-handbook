**Azərbaycanca** · [English](../../en/03-ai-systems/tool-calling.md) · [Русский](../../ru/03-ai-systems/tool-calling.md)

# Alət çağırışı (Tool calling)

> Modelin sizin funksiyalarınızı seçib çağırması: bazaya baxmaq, hesablamaq, göndərmək.

## Sadə izah

Telefonda bələdçi: özü heç yerə getmir, amma "2-ci rəfi aç, 5512 nömrəni oxu" deyir. Əli olan sizsiniz. İcazəsi olmayan rəfi də siz açmırsınız.

## Necə işləyir

1. Alətin adını, izahını və sahələrini yazırsınız.
2. Model lazım olanda "bu aləti bu dəyərlərlə çağır" cavabı verir.
3. **Kodunuz** icazəni yoxlayır və işi görür.
4. Nəticə modelə qayıdır, o ya cavab yazır, ya başqa alət çağırır.

```mermaid
sequenceDiagram
participant U as İstifadəçi
participant A as Kodunuz
participant M as Model
U->>A: Sifarişim haradadır?
A->>M: sual + alətlər
M-->>A: get_order(5512)
A->>A: icazəni yoxla, bazadan oxu
A->>M: nəticə
M-->>U: Sabah çatacaq
```

### Kod nümunəsi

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

## Real ssenari

Bank köməkçisinə `run_sql` aləti verilir. İstifadəçi ağıllı sualla başqasının balansını soruşur və model sorğunu yazır. Onun əvəzinə `get_my_balance()` aləti verilir: heç bir parametri yoxdur, istifadəçini sessiyadan götürür. Sızma mümkün olmur.

## Nə vaxt lazımdır

- **Lazımdır:** model canlı məlumata baxmalı və ya iş görməlidir
- **Hələ lazım deyil:** cavab yalnız verilən mətndən çıxır.

## AI burada nəyi səhv edir

- `user_id`-ni alətin parametri edir: model istənilən nömrəni yaza bilər.
- Oxşar 25 alət yaradır, model səhvini seçir.
- Xəta mətni əvəzinə boş cavab qaytarır, model isə uydurur.

## Yoxlama siyahısı

- [ ] İcazə sessiyadan götürülür
- [ ] Pul, silmə və göndərmədə insan təsdiqi var
- [ ] Alətin izahı nə vaxt işlədilməli olduğunu deyir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Tool calling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the tools my AI can call and mark unclear names, overlapping tools, huge results, unhelpful errors, and any action done with rights taken from the model's text
2. PLAN (wait for my approval): propose fewer, clearer tools, short results, rights from the session and human approval for money, deletion and messages
3. TEST: run 20 requests, including ones that need no tool, and check tool choice, arguments and refusals

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Tool Calling? Connecting LLMs to Your Data](https://www.youtube.com/watch?v=h8gMhXYAv1k) — IBM Technology, 4:57 (EN)

**Əlaqəli mövzular:** [MCP](mcp.md) · [AI agentlər](agents.md) · [Strukturlu cavab](structured-output.md) · [Prompt injection](prompt-injection.md)

---

← [RAG (sənədə əsaslanan cavab)](rag.md) · [AI sistemləri](README.md) · [MCP](mcp.md) →
