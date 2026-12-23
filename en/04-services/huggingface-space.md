[Azərbaycanca](../../az/04-services/huggingface-space.md) · **English** · [Русский](../../ru/04-services/huggingface-space.md)

# Hugging Face: find a model and publish a demo

> The GitHub of AI: open models, datasets and demos you share with one link.

## Three parts

- **Models:** filter by task, check the licence and downloads, read the model card.
- **Datasets:** ready data for training and testing.
- **Spaces:** demo apps. We build one below.

## A demo in 10 minutes

1. [huggingface.co/new-space](https://huggingface.co/new-space) → give a name → **Gradio** → free CPU.
2. Add two files:

`requirements.txt`

```text
transformers
torch
```

`app.py`

```python
import gradio as gr
from transformers import pipeline

# runs inside the Space, no API key needed
clf = pipeline("sentiment-analysis", model="cardiffnlp/twitter-xlm-roberta-base-sentiment")

def check(text: str) -> dict:
    r = clf(text[:500])[0]
    return {r["label"]: float(r["score"])}

gr.Interface(check, gr.Textbox(label="Review"), gr.Label(), title="Review mood").launch()
```

3. **Commit** → in a few minutes the address is ready: `huggingface.co/spaces/name/demo`.
4. Add it to your site with an `iframe` or call it as an API ("Use via API" at the bottom).

## Price and limits

- The Hub and a CPU demo are free; it sleeps when unused.
- PRO is $9 a month: more GPU time and $2 of inference credit a month.
- Put keys in **Settings → Secrets**, not in the code.
- For commercial use check the licence: `apache-2.0` and `mit` are easy, `cc-by-nc` forbids it.

- ▶ [What Is Hugging Face and How To Use It](https://www.youtube.com/watch?v=3kRB2TXewus) — Angel Poon, 8:19 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
