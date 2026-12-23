[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/garbage-collection.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/garbage-collection.md) · **Русский**

# Сборка мусора (GC) (Garbage collection)

> Программа сама находит неиспользуемые объекты и освобождает память.

## Простыми словами

В кафе официант собирает пустые стаканы. Понемногу — вы не замечаете. Если все сразу — обслуживание встаёт на несколько минут.

## Как это работает

1. Программа создаёт объекты, большинство быстро становится ненужным.
2. GC чистит молодые объекты часто и быстро, старые — редко и дольше.
3. Во время долгой очистки программа может ненадолго замереть.
4. Есть в JavaScript, Python, Java, Go; в Rust и C++ память управляется иначе.

## Реальный сценарий

API отчётов целиком читает в память JSON на 300 МБ. GC каждый раз останавливает работу на 400 мс, и тормозят все запросы на этом сервере. Чтение потоком, построчно, снижает память с 300 МБ до 20 МБ.

## Когда это нужно

- **Нужно:** во времени ответа есть необъяснимые скачки
- **Пока не нужно:** обычный сайт: стандартные настройки подходят.

## Где здесь ошибается ИИ

- Сразу предлагает крутить настройки GC, хотя причина — чтение большого файла целиком.
- Ставит предел памяти Node выше лимита контейнера, и контейнер убивают.
- Копирует большой список несколько раз через `map().filter().map()`.

## Чек-лист

- [ ] Большие файлы читаются потоком
- [ ] Предел процесса ниже лимита контейнера
- [ ] Паузы GC видны рядом с p99

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Garbage collection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): collect GC pauses, heap size and allocation rate next to p99 latency, and find code that creates many short-lived objects or loads whole files
2. PLAN (wait for my approval): propose streaming, reuse, batch sizes and a memory limit that matches the container
3. TEST: run the same load before and after and compare p99 and pause time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [ВСЁ О СБОРЩИКЕ МУСОРА В C#](https://www.youtube.com/watch?v=H7r7zMwnlfI) — Папочка Дотнета, 30:33 (RU)
- ▶ [How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM) — ByteByteGo, 5:09 (EN)

**Связанные темы:** [Утечки памяти](memory-leaks.md) · [Задержка p99](../09-networking-and-protocols/p99-latency.md) · [Распределённые блокировки](distributed-locks.md)

---

← [Утечки памяти](memory-leaks.md) · [Параллельность и память](README.md) · [Оптимистичная блокировка](optimistic-locking.md) →
