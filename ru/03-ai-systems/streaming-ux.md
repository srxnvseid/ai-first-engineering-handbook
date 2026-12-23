[Azərbaycanca](../../az/03-ai-systems/streaming-ux.md) · [English](../../en/03-ai-systems/streaming-ux.md) · **Русский**

# Потоковый ответ (Streaming UX)

> Показывать ответ по мере написания, а не ждать его целиком.

## Простыми словами

В ресторане вы не сидите за пустым столом, пока готовятся все блюда: приносят хлеб, салат, потом горячее. Общее время то же, ощущение совсем другое.

## Как это работает

1. Модель шлёт ответ частями, браузер сразу показывает.
2. Главное число — **время до первого слова**.
3. Кнопка «Стоп» должна действительно отменять запрос, иначе токены тратятся дальше.
4. Пока работает инструмент, пишите, что происходит: «Проверяю ваш заказ…».

### Пример кода

```ts
// Server route: relay only the text, never your key or the model's internal steps
export async function POST(req: Request) {
  const { question } = await req.json();
  const stream = client.messages.stream(
    { model: "claude-opus-5-6", max_tokens: 64000, messages: [{ role: "user", content: question }] },
    { signal: req.signal },                       // user closed the page: stop paying
  );
  const body = new ReadableStream<Uint8Array>({
    start(c) {
      const enc = new TextEncoder();
      stream.on("text", (t) => c.enqueue(enc.encode(t)));
      stream.finalMessage().then(() => c.close(), (e) => c.error(e));
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
```

## Реальный сценарий

Отчёт готовится 25 секунд. Со спиннером 40% людей обновляют страницу, и каждый раз уходит новый платный запрос. С потоком первое слово видно через секунду, повторные запросы почти исчезают. Скорость та же.

## Когда это нужно

- **Нужно:** человек ждёт длинный ответ
- **Пока не нужно:** ответ идёт в код или это одно слово.

## Где здесь ошибается ИИ

- «Стоп» только прячет экран, а сервер пишет дальше.
- Показывает незаконченный Markdown, и страница дёргается.
- Теряет весь текст при обрыве связи.

## Чек-лист

- [ ] Первое слово видно быстрее чем за 2 секунды
- [ ] «Стоп» прекращает и работу на сервере
- [ ] Неполный ответ сохраняется

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Streaming UX" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure time to the first visible word and to the full answer, and check what the user sees on stop, on a broken connection and during a long tool step
2. PLAN (wait for my approval): propose streaming, a stop button that really cancels, saved partial answers and clear step labels
3. TEST: test on a slow phone network with stop, refresh and lost connection and check that no text or money is lost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Связанные темы:** [События от сервера (SSE)](../01-system-design/03-messaging-and-async/server-sent-events.md) · [Задержка](../01-system-design/09-networking-and-protocols/latency.md) · [Токены и контекст](tokens-and-context.md)

---

← [Кэш промпта и цена ИИ](prompt-caching-and-cost.md) · [ИИ-системы](README.md) · [Дообучение (fine-tuning)](fine-tuning.md) →
