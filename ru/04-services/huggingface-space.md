[Azərbaycanca](../../az/04-services/huggingface-space.md) · [English](../../en/04-services/huggingface-space.md) · **Русский**

# Hugging Face: найти модель и открыть демо

> GitHub мира ИИ: открытые модели, данные и демо, которыми делятся ссылкой.

## Три части

- **Models:** фильтруйте по задаче, смотрите лицензию и скачивания, читайте карточку модели.
- **Datasets:** готовые данные для обучения и проверки.
- **Spaces:** демо-приложения. Ниже соберём одно.

## Демо за 10 минут

1. [huggingface.co/new-space](https://huggingface.co/new-space) → введите имя → **Gradio** → бесплатный CPU.
2. Добавьте два файла:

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

gr.Interface(check, gr.Textbox(label="Отзыв"), gr.Label(), title="Настроение отзыва").launch()
```

3. **Commit** → через несколько минут адрес готов: `huggingface.co/spaces/имя/demo`.
4. Вставьте на сайт через `iframe` или вызывайте как API («Use via API» внизу).

## Цена и пределы

- Hub и демо на CPU бесплатны; без нагрузки засыпает.
- PRO — $9 в месяц: больше GPU-времени и $2 кредита на inference.
- Ключи пишите в **Settings → Secrets**, а не в код.
- Для коммерции смотрите лицензию: `apache-2.0` и `mit` удобны, `cc-by-nc` запрещает.

- ▶ [Все что нужно знать о работе с Hugging Face за 10 минут!](https://www.youtube.com/watch?v=4B_foZbWh2c) — Uproger / Machine Learning / Ai, 11:28 (RU)
- ▶ [What Is Hugging Face and How To Use It](https://www.youtube.com/watch?v=3kRB2TXewus) — Angel Poon, 8:19 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
