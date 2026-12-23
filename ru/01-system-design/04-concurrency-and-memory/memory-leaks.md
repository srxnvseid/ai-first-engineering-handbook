[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/memory-leaks.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/memory-leaks.md) · **Русский**

# Утечки памяти (Memory leaks)

> Программа не отпускает ненужную память и постепенно раздувается.

## Простыми словами

Вы берёте книги в библиотеке и никогда не возвращаете. Однажды полки пусты, хотя большую часть книг никто не читает.

## Как это работает

1. Пока на объект есть ссылка, система не может его удалить.
2. Частые причины: неснятый обработчик, неостановленный `setInterval`, незакрытый сокет, кэш `Map` без предела.
3. Признак: график памяти растёт лестницей, а не пилой.
4. Чтобы найти, делают два снимка памяти (heap snapshot) и сравнивают.

### Пример кода

```tsx
useEffect(() => {
  const socket = connect(roomId);
  const timer = setInterval(refresh, 5000);
  window.addEventListener("resize", onResize);
  return () => {                       // without this, every visit leaves garbage behind
    socket.close();
    clearInterval(timer);
    window.removeEventListener("resize", onResize);
  };
}, [roomId]);
```

## Реальный сценарий

Карта курьера при каждом открытии создаёт новую живую подписку и не удаляет её. Курьер открывает её 40 раз в день, к вечеру телефон горячий, приложение закрывается. Одна строка `return () => …` решает проблему.

## Когда это нужно

- **Нужно:** процесс работает днями или экран часто открывают и закрывают
- **Пока не нужно:** скрипт, который живёт несколько секунд.

## Где здесь ошибается ИИ

- Не пишет функцию очистки в `useEffect`.
- Делает кэш на `Map` без предела размера.
- Прячет проблему за «перезапускать каждую ночь».

## Чек-лист

- [ ] У каждой подписки есть отписка
- [ ] У кэша в памяти есть максимум
- [ ] Память видна на графике

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Memory leaks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find listeners, timers, subscriptions and sockets with no clean-up, caches with no size limit, and arrays that only grow
2. PLAN (wait for my approval): propose a clean-up or limit for each and a memory graph with an alert
3. TEST: open and close the same screen 100 times or run steady load for 30 minutes and expect memory to return to its starting level

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Примеры утечек памяти в JavaScript](https://www.youtube.com/watch?v=HJSnq0z_cOE) — LN Master, 38:33 (RU)
- ▶ [Understanding and Debugging Memory Leaks in Your Node.js Applications (I)](https://www.youtube.com/watch?v=hliOMEQRqf8) — node.js, 30:48 (EN)

**Связанные темы:** [Сборка мусора (GC)](garbage-collection.md) · [WebSocket](../03-messaging-and-async/websockets.md) · [Кэширование](../01-traffic-and-scalability/caching.md) · [Мониторинг](../07-observability-and-operations/monitoring.md)

---

← [Потокобезопасность](thread-safety.md) · [Параллельность и память](README.md) · [Сборка мусора (GC)](garbage-collection.md) →
