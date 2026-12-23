[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/README.md) · **English** · [Русский](../../../ru/01-system-design/10-cost-and-serverless/README.md)

# Cost and serverless

> Knowing what you pay for in the cloud and where serverless stops being a good fit.

Serverless has no server to crash, but it has a bill that can grow. Bad code uses up the budget instead of the server.

Three rules are enough: a spending limit and alert on each service, a look at the invoice once a month, and pricing a fixed server when load is constant. Real prices are in the [services table](../../04-services/README.md).

```mermaid
flowchart LR
U[Low use] --> S[Serverless: ~0 $]
H[Constant high load] --> V[Fixed server: fixed price]
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Cost optimization](cost-optimization.md) | Doing the same work for less money without losing quality. |
| 2 | [Cold starts](cold-starts.md) | A function that has not been used for a while starts slowly on the first request. |
| 3 | [Serverless limits](serverless-limits.md) | Limits of a serverless function: time, memory, size and connections. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The function that called itself

A function shrinks an image and saves it in the same folder, and the new file starts the function again. $34,000 in one weekend. **Fix:** a separate folder and a limit on copies running at once.

### The invisible traffic tax

Servers download internal files through a NAT gateway for thousands of dollars a month. **Fix:** a private endpoint.

### The slow night checkout

The first customer at night waits 6 seconds and leaves. **Fix:** a smaller package and one warm copy.

---

[Home](../../../README.en.md)
