[Azərbaycanca](../../az/03-ai-systems/README.md) · **English** · [Русский](../../ru/03-ai-systems/README.md)

# AI systems

> From a language model to a working product: context, search, tools, agents, checks and cost.

![AI systems](../../assets/ai-stack.en.svg)

The model is only one part of the product. Quality usually depends on what surrounds it: what you show it, which tools you give it and how you check the answer.

**Reading order:** tokens and context first, then prompts and structured output, then RAG and tools, and agents last. Starting with agents is the most common mistake.

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Tokens and context](tokens-and-context.md) | The unit a model reads text in (token) and the amount it can see at once (context). |
| 2 | [Prompt engineering](prompt-engineering.md) | Telling the model clearly what you want, with which facts and in what form. |
| 3 | [Context engineering](context-engineering.md) | Making sure the model sees exactly the information it needs at each step. |
| 4 | [Structured output](structured-output.md) | The model answers in fixed fields a program can read, not free text. |
| 5 | [Embeddings](embeddings.md) | Turning the meaning of a text into a list of numbers so similar meanings end up close. |
| 6 | [Vector search](vector-search.md) | Quickly finding the closest embeddings to a question among millions. |
| 7 | [RAG](rag.md) | Finding the right part of your documents and showing it to the model before it answers. |
| 8 | [Tool calling](tool-calling.md) | The model chooses and calls your functions: look in a database, calculate, send. |
| 9 | [MCP](mcp.md) | A shared standard for connecting AI programs to tools and data. |
| 10 | [AI agents](agents.md) | A program that takes a goal, chooses the next step itself, uses tools and checks the result. |
| 11 | [Multi-agent systems](multi-agent.md) | Splitting a big job between several agents, each with its own context. |
| 12 | [Agent memory](agent-memory.md) | Keeping knowledge that must survive between sessions in files or a database. |
| 13 | [Evals](evals.md) | Measuring the quality of AI answers on real examples instead of by feeling. |
| 14 | [Prompt injection](prompt-injection.md) | A command hidden in text the model reads changes its behaviour. |
| 15 | [Model routing](model-routing.md) | Choosing the right model for each job and switching when one is down. |
| 16 | [Prompt caching and AI cost](prompt-caching-and-cost.md) | Not paying full price for a repeated prompt each time, and keeping the AI bill under control. |
| 17 | [Streaming UX](streaming-ux.md) | Showing an answer as it is written instead of waiting for all of it. |
| 18 | [Fine-tuning](fine-tuning.md) | Training a ready model a little more on your examples to change its style and behaviour. |
| 19 | [Inference serving](inference-serving.md) | Running an open model as an API on your own or a rented GPU. |
| 20 | [Local models](local-models.md) | Running a model on your own computer with no internet and no payment. |
| 21 | [LLM observability](llm-observability.md) | Seeing what was sent in each AI call, what came back and what it cost. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The invented discount

A support bot promises a discount that does not exist, and the company has to honour it. **Fix:** answers only from documents, with sources; a person approves anything about money.

### The night loop

An agent hits an error, tries again, and spends $1,900 in 6 hours. **Fix:** a step limit, a spending limit and a stop on repeated errors.

### Quiet decline

A team switches models, checks 5 questions, "looks good". A week later a third of refund emails are in the wrong category. **Fix:** a test set of 50 real examples.

---

[Home](../../README.en.md)
