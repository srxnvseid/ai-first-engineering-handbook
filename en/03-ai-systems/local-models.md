[Azərbaycanca](../../az/03-ai-systems/local-models.md) · **English** · [Русский](../../ru/03-ai-systems/local-models.md)

# Local models

> Running a model on your own computer with no internet and no payment.

## In plain words

A coffee machine at home: less choice than a café, but every cup is free and nobody knows what you drink.

## How it works

1. Ollama or LM Studio downloads a model and opens a local API.
2. Memory depends on model size: 8 GB for small ones, 16 GB for medium (20B), 64 GB+ for large.
3. Quantised files (GGUF) take less memory and lose a little quality.
4. Weaker than top cloud models, but private and free.

### Code example

```bash
# https://ollama.com : download, then
ollama run gpt-oss:20b            # needs about 16 GB of memory
ollama ls                         # what is on the disk
curl http://localhost:11434/api/chat -d '{"model":"gpt-oss:20b","messages":[{"role":"user","content":"Salam"}],"stream":false}'
```

## Real scenario

A clinic wants to summarise patient notes, but data may not leave the building. A local model on one computer with 24 GB of memory handles 300 notes a day. Hard cases are marked for the doctor. The monthly API cost is zero.

## When you need it

- **You need it:** private data, offline work, learning and experiments
- **Not yet:** hard code and long agent work: a cloud model.

## What AI gets wrong here

- It recommends a model that does not fit, and the computer freezes.
- It expects top cloud quality from a local model.
- It leaves the Ollama port open to the internet.

## Checklist

- [ ] The model fits in memory and its speed was measured
- [ ] The port is open only to `localhost`
- [ ] It was tested on your own tasks

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Local models" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check my computer's memory and GPU, my tasks and which data must not leave the machine
2. PLAN (wait for my approval): suggest two or three open models that fit, with size, licence and expected speed, and say which tasks should stay on a cloud model
3. TEST: run 15 of my real tasks on the local and cloud model and compare quality and seconds

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Ollama Course – Build AI Apps Locally](https://www.youtube.com/watch?v=GWB9ApTPTv4) — freeCodeCamp.org, 2:57:24 (EN)

**Related topics:** [Inference serving](inference-serving.md) · [Model routing](model-routing.md) · [Fine-tuning](fine-tuning.md)

---

← [Inference serving](inference-serving.md) · [AI systems](README.md) · [LLM observability](llm-observability.md) →
