**Azərbaycanca** · [English](../../en/03-ai-systems/inference-serving.md) · [Русский](../../ru/03-ai-systems/inference-serving.md)

# Modelin serverdə işlədilməsi (Inference serving)

> Açıq modeli öz və ya kirayə GPU-da API kimi işlətmək.

## Sadə izah

Taksi, yoxsa öz avtobusunuz? Gündə üç sərnişin üçün taksi ucuzdur. Avtobus yalnız hər reysdə dolu olanda sərfəlidir. GPU da boş dayananda pul yandırır.

## Necə işləyir

1. GPU yaddaşı modelin ölçüsünü məhdudlaşdırır. Kvantlaşdırma (4 bit) modeli kiçildir.
2. vLLM kimi serverlər sorğuları birlikdə emal edir (batching): eyni GPU daha çox iş görür.
3. İki rəqəm vacibdir: ilk sözə qədər vaxt və saniyədəki token.
4. Aralıq yol: serverless GPU və ya açıq modelin hazır API-si (Groq, HF, OpenRouter).

### Kod nümunəsi

```bash
# An open model behind an OpenAI-compatible API on your own GPU
pip install vllm
vllm serve openai/gpt-oss-20b --max-model-len 16384 --gpu-memory-utilization 0.9

curl http://localhost:8000/v1/chat/completions -H "Content-Type: application/json" \
  -d '{"model":"openai/gpt-oss-20b","messages":[{"role":"user","content":"Salam"}]}'
```

## Real ssenari

Startap "ucuz olsun" deyə saatı 2 dollara GPU kirayələyir: ayda 1 440 dollar. Trafik gündə 2 milyon tokendir və hazır API-də bu, ayda təxminən 20 dollar edir. GPU 97% boş dayanır. Bir il sonra həcm 200 dəfə artanda hesab dəyişir və o zaman keçid məna daşıyır.

## Nə vaxt lazımdır

- **Lazımdır:** böyük və daimi həcm, məxfilik tələbi və ya öz modeliniz
- **Hələ lazım deyil:** az və ya dəyişkən trafik: hazır API.

## AI burada nəyi səhv edir

- Yalnız GPU qiymətini tokenə bölür, boş saatları və sizin vaxtınızı hesablamır.
- Modelin yaddaşa sığıb-sığmadığını yoxlamır.
- `max-model-len` və istifadəçi limiti qoymur: bir uzun sorğu hamını dayandırır.

## Yoxlama siyahısı

- [ ] GPU-nun dolu qaldığı saatlar ölçülüb
- [ ] Ehtiyat API var
- [ ] Modelin lisenziyası kommersiya istifadəsinə icazə verir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Inference serving" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compare for my real monthly tokens the cost of a hosted API, serverless GPU and a rented GPU, including idle hours and my time
2. PLAN (wait for my approval): if self-hosting wins, propose model, precision, GPU memory, batching, limits, privacy and a fallback API
3. TEST: measure tokens per second, time to first word and p95 with 1, 10 and 50 users at once

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is vLLM? Efficient AI Inference for Large Language Models](https://www.youtube.com/watch?v=McLdlg5Gc9s) — IBM Technology, 4:58 (EN)

**Əlaqəli mövzular:** [Lokal modellər](local-models.md) · [Ötürmə qabiliyyəti](../01-system-design/09-networking-and-protocols/throughput.md) · [Soyuq başlanğıc](../01-system-design/10-cost-and-serverless/cold-starts.md) · [Xərcin azaldılması](../01-system-design/10-cost-and-serverless/cost-optimization.md)

---

← [Fine-tuning](fine-tuning.md) · [AI sistemləri](README.md) · [Lokal modellər](local-models.md) →
