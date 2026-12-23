[Azərbaycanca](../../az/03-ai-systems/inference-serving.md) · **English** · [Русский](../../ru/03-ai-systems/inference-serving.md)

# Inference serving

> Running an open model as an API on your own or a rented GPU.

## In plain words

A taxi or your own bus? For three passengers a day a taxi is cheaper. A bus pays off only when it is full on every trip. An idle GPU burns money too.

## How it works

1. GPU memory limits the size of the model. Quantisation (4-bit) makes the model smaller.
2. Servers such as vLLM process requests together (batching), so one GPU does more work.
3. Two numbers matter: time to the first word and tokens per second.
4. A middle way: a serverless GPU or a hosted API for open models (Groq, HF, OpenRouter).

### Code example

```bash
# An open model behind an OpenAI-compatible API on your own GPU
pip install vllm
vllm serve openai/gpt-oss-20b --max-model-len 16384 --gpu-memory-utilization 0.9

curl http://localhost:8000/v1/chat/completions -H "Content-Type: application/json" \
  -d '{"model":"openai/gpt-oss-20b","messages":[{"role":"user","content":"Salam"}]}'
```

## Real scenario

A startup rents a GPU for $2 an hour "to save money": $1,440 a month. Traffic is 2 million tokens a day, about $20 a month on a hosted API. The GPU is 97% idle. A year later volume is 200 times larger, the maths changes, and then moving makes sense.

## When you need it

- **You need it:** large and constant volume, privacy rules or your own model
- **Not yet:** little or uneven traffic: a hosted API.

## What AI gets wrong here

- It divides the GPU price by tokens and ignores idle hours and your time.
- It does not check that the model fits in memory.
- It sets no `max-model-len` or user limit: one long request stops everyone.

## Checklist

- [ ] The busy hours of the GPU were measured
- [ ] There is a fallback API
- [ ] The model's licence allows commercial use

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Inference serving" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compare for my real monthly tokens the cost of a hosted API, serverless GPU and a rented GPU, including idle hours and my time
2. PLAN (wait for my approval): if self-hosting wins, propose model, precision, GPU memory, batching, limits, privacy and a fallback API
3. TEST: measure tokens per second, time to first word and p95 with 1, 10 and 50 users at once

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is vLLM? Efficient AI Inference for Large Language Models](https://www.youtube.com/watch?v=McLdlg5Gc9s) — IBM Technology, 4:58 (EN)

**Related topics:** [Local models](local-models.md) · [Throughput](../01-system-design/09-networking-and-protocols/throughput.md) · [Cold starts](../01-system-design/10-cost-and-serverless/cold-starts.md) · [Cost optimization](../01-system-design/10-cost-and-serverless/cost-optimization.md)

---

← [Fine-tuning](fine-tuning.md) · [AI systems](README.md) · [Local models](local-models.md) →
