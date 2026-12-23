**Azərbaycanca** · [English](../../en/04-services/huggingface-space.md) · [Русский](../../ru/04-services/huggingface-space.md)

# Hugging Face: model tapmaq və demo açmaq

> AI dünyasının GitHub-u: açıq modellər, verilənlər və bir linklə paylaşılan demolar.

## Üç hissə

- **Models:** işinizə görə süzün (Tasks), lisenziyaya və yüklənmə sayına baxın, model kartını oxuyun.
- **Datasets:** öyrətmə və yoxlama üçün hazır məlumat.
- **Spaces:** demo tətbiqlər. Aşağıda biri qurulur.

## 10 dəqiqəyə demo

1. [huggingface.co/new-space](https://huggingface.co/new-space) → ad yazın → **Gradio** → pulsuz CPU.
2. İki fayl əlavə edin:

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

gr.Interface(check, gr.Textbox(label="Rəy"), gr.Label(), title="Rəyin əhvalı").launch()
```

3. **Commit** → bir neçə dəqiqəyə ünvan hazırdır: `huggingface.co/spaces/ad/demo`.
4. Öz saytınıza `iframe` ilə əlavə edin və ya API kimi çağırın (səhifənin altında «Use via API»).

## Qiymət və hədlər

- Hub və CPU demo pulsuzdur; istifadə olunmayanda yatır.
- PRO ayda $9: daha çox GPU vaxtı və ayda $2 inference krediti.
- Gizli açarı koda yox, **Settings → Secrets** bölməsinə yazın.
- Kommersiya üçün modelin lisenziyasını yoxlayın: `apache-2.0` və `mit` rahatdır, `cc-by-nc` kommersiyaya icazə vermir.

- ▶ [What Is Hugging Face and How To Use It](https://www.youtube.com/watch?v=3kRB2TXewus) — Angel Poon, 8:19 (EN)
- ▶ [Все что нужно знать о работе с Hugging Face за 10 минут!](https://www.youtube.com/watch?v=4B_foZbWh2c) — Uproger / Machine Learning / Ai, 11:28 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
