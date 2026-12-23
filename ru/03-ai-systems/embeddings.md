[Azərbaycanca](../../az/03-ai-systems/embeddings.md) · [English](../../en/03-ai-systems/embeddings.md) · **Русский**

# Эмбеддинги (Embeddings)

> Превратить смысл текста в список чисел, чтобы похожие смыслы оказались рядом.

## Простыми словами

В библиотеке книги стоят по темам: кулинария в одном углу, машины в другом. Эмбеддинг даёт каждой фразе место на полке по смыслу.

## Как это работает

1. Текст идёт в модель, она возвращает, например, 768 чисел.
2. «Верните деньги» и «refund» — разные слова, но числа близки.
3. Близость измеряют углом (cosine).
4. Для точных номеров, кодов и имён эмбеддинги слабы: там лучше обычный поиск.

### Пример кода

```ts
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({});

// The same model and size must be used for documents and for questions
export async function embed(text: string, kind: "query" | "document", title = "none") {
  const contents = kind === "query" ? `task: search result | query: ${text}` : `title: ${title} | text: ${text}`;
  const res = await ai.models.embedContent({
    model: "gemini-embedding-2",
    contents,
    config: { outputDimensionality: 768 },
  });
  return res.embeddings![0].values!;
}
```

## Реальный сценарий

В магазине ищут «туфли на свадьбу», а в товаре написано «классические лаковые». Обычный поиск даёт 0, эмбеддинги находят товар. Эмбеддинги 5 000 товаров делают один раз за несколько центов.

## Когда это нужно

- **Нужно:** поиск по смыслу, похожие товары, поиск повторов
- **Пока не нужно:** поиск точного номера или имени.

## Где здесь ошибается ИИ

- Переводит документы одной моделью, а вопросы другой: результат бессмыслен.
- Не обновляет эмбеддинг при изменении текста.
- Кладёт весь файл на 30 страниц в один вектор.

## Чек-лист

- [ ] Имя модели и размер записаны в базе
- [ ] Изменённый текст пересчитывается
- [ ] Измерено на реальных вопросах

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Embeddings" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find where embeddings are created and check that documents and questions use the same model and size, that text is cleaned, and that changed text is embedded again
2. PLAN (wait for my approval): propose model, size, batching, stored model name and a re-embedding plan
3. TEST: take 30 real questions with known answers and measure how often the right document is in the first five

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Эмбеддинги на пальцах: рисуем 3D-карту смыслов](https://www.youtube.com/watch?v=H24AMEMyO38) — Скрытый слой, 10:04 (RU)
- ▶ [What are Word Embeddings?](https://www.youtube.com/watch?v=wgfSDrqYMJ4) — IBM Technology, 8:38 (EN)

**Связанные темы:** [Векторный поиск](vector-search.md) · [RAG (ответы по документам)](rag.md) · [Кэширование](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Структурированный ответ](structured-output.md) · [ИИ-системы](README.md) · [Векторный поиск](vector-search.md) →
