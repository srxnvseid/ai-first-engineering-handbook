[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/backpressure.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/backpressure.md) · **Русский**

# Обратное давление (Backpressure)

> Замедлить или отклонить новую работу, когда система не успевает, вместо тихого падения.

## Простыми словами

Кухня готовит 5 заказов в минуту, а касса принимает 50. Чеки копятся, все ждут час. Умный кассир говорит: «Мы заполнены, приходите через 20 минут». Это и есть обратное давление.

## Как это работает

1. У каждого этапа есть предел: сколько задач сразу, сколько мест в очереди.
2. Предел достигнут — отправитель ждёт или получает `503`.
3. Менее важную работу отбрасывают, важную сохраняют (load shedding).
4. Память не переполняется, а принятая работа заканчивается вовремя.

```mermaid
flowchart LR
P[Загрузки: 100/с] --> Q[Очередь, макс. 500]
Q --> W[Воркер: по 2]
Q -. полна .-> X[503: позже]
```

### Пример кода

```ts
import pLimit from "p-limit";

const limit = pLimit(2);            // at most 2 heavy jobs at once
const MAX_WAITING = 500;

export async function enqueue(job: Job) {
  if (limit.pendingCount >= MAX_WAITING) {
    throw new HttpError(503, "Busy, please retry", { "Retry-After": "30" });
  }
  return limit(() => processVideo(job));
}
```

## Реальный сценарий

Приложение делает ИИ-конспекты PDF. Университет загружает 4 000 файлов сразу. Код открывает все через `Promise.all`, память выходит за 8 ГБ, сервер падает, задачи потеряны. По 5 файлов и с очередью это 40 минут, но ничего не теряется, а остальные спокойно пользуются сайтом.

## Когда это нужно

- **Нужно:** пользователи могут прислать большие файлы, массовый импорт или много ИИ-задач
- **Пока не нужно:** запросы маленькие и быстрые, хватит обычного лимита.

## Где здесь ошибается ИИ

- Пишет `Promise.all(files.map(...))`. На 10 файлах работает, на 4 000 убивает сервер.
- Не ограничивает размер очереди, и проблема переезжает из памяти в очередь.
- Ничего не говорит пользователю, страница просто крутится.

## Чек-лист

- [ ] У каждой очереди есть максимум
- [ ] Число одновременных тяжёлых задач ограничено
- [ ] При переполнении пользователь видит понятное сообщение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Backpressure" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find unbounded queues, arrays and Promise.all over user input, and consumers with no prefetch or concurrency limit
2. PLAN (wait for my approval): set a limit for each stage, what happens when it is full (wait, reject, drop) and what the user sees
3. TEST: send ten times normal load and expect stable memory and clear 503 answers instead of a crash

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Backpressure in Software Development simply explained](https://www.youtube.com/watch?v=3DTSIlj72Qs) — Software Developer Diaries, 8:36 (EN)

**Связанные темы:** [Очереди сообщений](../03-messaging-and-async/message-queues.md) · [Ограничение запросов](rate-limiting.md) · [Утечки памяти](../04-concurrency-and-memory/memory-leaks.md) · [Автомасштабирование](autoscaling.md)

---

← [Вертикальное масштабирование](vertical-scaling.md) · [Трафик и масштабирование](README.md)
