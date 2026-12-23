[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/serverless-limits.md) · [English](../../../en/01-system-design/10-cost-and-serverless/serverless-limits.md) · **Русский**

# Ограничения serverless (Serverless limits)

> Пределы serverless-функции: время, память, размер, соединения.

## Простыми словами

Такси отлично для коротких поездок. Для переезда нужен грузовик: каким бы хорошим ни было такси, диван не влезет.

## Как это работает

1. **Время:** через заданные секунды функцию обрывают.
2. **Размер:** тело запроса и пакет ограничены (на Vercel тело — около 4,5 МБ).
3. **Состояние:** памяти и диска в следующем вызове может не быть.
4. **Параллельность:** тысячи копий могут задушить базу. Лимиты часто меняются, смотрите официальную страницу.

```mermaid
flowchart TB
Q{ Сколько длится задача? } -->|секунды| F[Serverless]
Q -->|минуты| W[Очередь / workflow]
Q -->|часы, GPU| C[Контейнер или сервер]
```

## Реальный сценарий

Пользователь загружает видео 60 МБ, API отвечает `413`. ИИ пытается поднять лимит, но он не поднимается. Правильно: браузер грузит файл прямо в R2 по подписанной ссылке, а функция получает только адрес и ставит задачу в очередь.

## Когда это нужно

- **Нужно:** есть файлы, видео, долгие ИИ-задачи или живые соединения
- **Пока не нужно:** короткие ответы API: serverless идеален.

## Где здесь ошибается ИИ

- Делает долгую ИИ-работу внутри одного запроса.
- Прогоняет содержимое файла через функцию вместо прямой загрузки.
- Сохраняет результат в `/tmp` и ищет его в следующем запросе.

## Чек-лист

- [ ] Самая долгая задача короче половины лимита или идёт в очередь
- [ ] Большие файлы загружаются сразу в хранилище
- [ ] Число параллельных копий ограничено

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Serverless limits" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list functions with their run time, memory, body size, temporary files, open connections and parallel copies, and compare each with the current official limits of the platform
2. PLAN (wait for my approval): move long or stateful work to a queue, workflow or container and set a cap on parallel copies
3. TEST: run the largest realistic input and check that it finishes or fails with a clear message

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое SERVERLESS или БЕССЕРВЕРНАЯ архитектура #development #программирование #разработка](https://www.youtube.com/watch?v=T8x7x4YMsOI) — Хочу вАйти, 14:46 (RU)
- ▶ [Serverless was a big mistake... says Amazon](https://www.youtube.com/watch?v=qQk94CjRvIs) — Fireship, 3:48 (EN)

**Связанные темы:** [Холодный старт](cold-starts.md) · [Очереди сообщений](../03-messaging-and-async/message-queues.md) · [Оптимизация расходов](cost-optimization.md) · [Пул соединений](../05-databases-and-data/connection-pooling.md)

---

← [Холодный старт](cold-starts.md) · [Расходы и serverless](README.md)
