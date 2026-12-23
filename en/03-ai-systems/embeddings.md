[Azərbaycanca](../../az/03-ai-systems/embeddings.md) · **English** · [Русский](../../ru/03-ai-systems/embeddings.md)

# Embeddings

> Turning the meaning of a text into a list of numbers so similar meanings end up close.

## In plain words

In a library books stand by topic: cooking in one corner, cars in another. An embedding gives each sentence a place on the shelf by its meaning.

## How it works

1. Text goes to a model that returns, for example, 768 numbers.
2. "I want my money back" and "refund" are different words with close numbers.
3. Closeness is measured by angle (cosine).
4. Embeddings are weak for exact numbers, codes and names: ordinary search is better there.

### Code example

```ts
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({});

// The same model and size must be used for documents and for questions
export async function embed(text: string, kind: "query" | "document", title = "none") {
  const contents = kind === "query" ? `task: search result | query: ${text}` : `title: ${title} | text: ${text}`;
  const res = await ai.models.embedContent({
    model: "gemini-embedding-2",
    contents,
    config: { outputDimensionality: 768 },
  });
  return res.embeddings![0].values!;
}
```

## Real scenario

Someone types "shoes for a wedding" in a shop, but the product says "classic patent leather". Ordinary search returns 0 results, embeddings find it. Embeddings for 5,000 products are made once for a few cents.

## When you need it

- **You need it:** search by meaning, similar products, finding duplicate texts
- **Not yet:** search for an exact number or name.

## What AI gets wrong here

- It uses one model for documents and another for questions, so results are meaningless.
- It does not update the embedding when the text changes.
- It puts a whole 30-page file into one vector.

## Checklist

- [ ] Model name and size are stored in the database
- [ ] Changed text is embedded again
- [ ] It was measured with real questions

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Embeddings" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find where embeddings are created and check that documents and questions use the same model and size, that text is cleaned, and that changed text is embedded again
2. PLAN (wait for my approval): propose model, size, batching, stored model name and a re-embedding plan
3. TEST: take 30 real questions with known answers and measure how often the right document is in the first five

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What are Word Embeddings?](https://www.youtube.com/watch?v=wgfSDrqYMJ4) — IBM Technology, 8:38 (EN)

**Related topics:** [Vector search](vector-search.md) · [RAG](rag.md) · [Caching](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Structured output](structured-output.md) · [AI systems](README.md) · [Vector search](vector-search.md) →
