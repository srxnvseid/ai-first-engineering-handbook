[Azərbaycanca](../../az/03-ai-systems/local-models.md) · [English](../../en/03-ai-systems/local-models.md) · **Русский**

# Локальные модели (Local models)

> Запуск модели на своём компьютере без интернета и оплаты.

## Простыми словами

Кофемашина дома: выбор меньше, чем в кафе, зато каждая чашка бесплатна и никто не знает, что вы пьёте.

## Как это работает

1. Ollama или LM Studio скачивает модель и открывает локальный API.
2. Нужная память зависит от размера: 8 ГБ для маленьких, 16 ГБ для средних (20B), 64 ГБ+ для больших.
3. Квантованные файлы (GGUF) занимают меньше памяти и чуть теряют в качестве.
4. Слабее сильных облачных моделей, но приватно и бесплатно.

### Пример кода

```bash
# https://ollama.com : download, then
ollama run gpt-oss:20b            # needs about 16 GB of memory
ollama ls                         # what is on the disk
curl http://localhost:11434/api/chat -d '{"model":"gpt-oss:20b","messages":[{"role":"user","content":"Salam"}],"stream":false}'
```

## Реальный сценарий

Клиника хочет кратко пересказывать записи пациентов, но данные нельзя выносить из здания. Локальная модель на компьютере с 24 ГБ памяти обрабатывает 300 записей в день. Трудные случаи помечаются врачу. Расход на API — ноль.

## Когда это нужно

- **Нужно:** закрытые данные, работа без сети, учёба и опыты
- **Пока не нужно:** сложный код и долгая работа агента: облачная модель.

## Где здесь ошибается ИИ

- Советует модель, которая не влезает, и компьютер зависает.
- Ждёт от локальной модели качества лучшей облачной.
- Оставляет порт Ollama открытым в интернет.

## Чек-лист

- [ ] Модель помещается в память, скорость измерена
- [ ] Порт открыт только для `localhost`
- [ ] Проверена на ваших задачах

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Local models" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check my computer's memory and GPU, my tasks and which data must not leave the machine
2. PLAN (wait for my approval): suggest two or three open models that fit, with size, licence and expected speed, and say which tasks should stay on a cloud model
3. TEST: run 15 of my real tasks on the local and cloud model and compare quality and seconds

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Ollama Course – Build AI Apps Locally](https://www.youtube.com/watch?v=GWB9ApTPTv4) — freeCodeCamp.org, 2:57:24 (EN)

**Связанные темы:** [Запуск модели на сервере](inference-serving.md) · [Выбор и маршрутизация моделей](model-routing.md) · [Дообучение (fine-tuning)](fine-tuning.md)

---

← [Запуск модели на сервере](inference-serving.md) · [ИИ-системы](README.md) · [Наблюдение за ИИ](llm-observability.md) →
