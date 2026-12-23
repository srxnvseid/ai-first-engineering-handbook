[Azərbaycanca](../../az/03-ai-systems/inference-serving.md) · [English](../../en/03-ai-systems/inference-serving.md) · **Русский**

# Запуск модели на сервере (Inference serving)

> Запуск открытой модели как API на своей или арендованной GPU.

## Простыми словами

Такси или свой автобус? Для трёх пассажиров в день такси дешевле. Автобус выгоден, только если полон в каждом рейсе. Простаивающая GPU тоже сжигает деньги.

## Как это работает

1. Память GPU ограничивает размер модели. Квантование (4 бита) делает её меньше.
2. Серверы вроде vLLM обрабатывают запросы вместе (batching): одна GPU успевает больше.
3. Важны два числа: время до первого слова и токены в секунду.
4. Средний путь: serverless GPU или готовый API открытых моделей (Groq, HF, OpenRouter).

### Пример кода

```bash
# An open model behind an OpenAI-compatible API on your own GPU
pip install vllm
vllm serve openai/gpt-oss-20b --max-model-len 16384 --gpu-memory-utilization 0.9

curl http://localhost:8000/v1/chat/completions -H "Content-Type: application/json" \
  -d '{"model":"openai/gpt-oss-20b","messages":[{"role":"user","content":"Salam"}]}'
```

## Реальный сценарий

Стартап арендует GPU за 2 $ в час, «чтобы дешевле»: 1 440 $ в месяц. Трафик — 2 миллиона токенов в день, в готовом API это около 20 $ в месяц. GPU на 97% простаивает. Через год объём вырос в 200 раз, расчёт меняется, и тогда переезд имеет смысл.

## Когда это нужно

- **Нужно:** большой постоянный объём, требования приватности или своя модель
- **Пока не нужно:** мало трафика или он неровный: готовый API.

## Где здесь ошибается ИИ

- Делит цену GPU на токены и не считает простой и ваше время.
- Не проверяет, влезет ли модель в память.
- Не ставит `max-model-len` и лимит на пользователя: один длинный запрос останавливает всех.

## Чек-лист

- [ ] Измерены часы реальной загрузки GPU
- [ ] Есть запасной API
- [ ] Лицензия модели разрешает коммерческое использование

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Inference serving" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): compare for my real monthly tokens the cost of a hosted API, serverless GPU and a rented GPU, including idle hours and my time
2. PLAN (wait for my approval): if self-hosting wins, propose model, precision, GPU memory, batching, limits, privacy and a fallback API
3. TEST: measure tokens per second, time to first word and p95 with 1, 10 and 50 users at once

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is vLLM? Efficient AI Inference for Large Language Models](https://www.youtube.com/watch?v=McLdlg5Gc9s) — IBM Technology, 4:58 (EN)

**Связанные темы:** [Локальные модели](local-models.md) · [Пропускная способность](../01-system-design/09-networking-and-protocols/throughput.md) · [Холодный старт](../01-system-design/10-cost-and-serverless/cold-starts.md) · [Оптимизация расходов](../01-system-design/10-cost-and-serverless/cost-optimization.md)

---

← [Дообучение (fine-tuning)](fine-tuning.md) · [ИИ-системы](README.md) · [Локальные модели](local-models.md) →
