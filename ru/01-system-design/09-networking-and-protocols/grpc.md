[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/grpc.md) · [English](../../../en/01-system-design/09-networking-and-protocols/grpc.md) · **Русский**

# gRPC

> Быстрый протокол со строгим договором, чтобы сервисы вызывали функции друг друга.

## Простыми словами

JSON — письмо в свободной форме, каждый пишет как хочет. gRPC — бланк: у каждого поля есть место и тип, поэтому машина читает его очень быстро.

## Как это работает

1. В файле `.proto` описывают функции и поля.
2. Из него создаётся код для любого языка.
3. Данные идут в двоичном виде поверх HTTP/2.
4. Каждому вызову ставят крайний срок (deadline).

### Пример кода

```protobuf
syntax = "proto3";
service Orders {
  rpc Get (GetOrder) returns (Order);
  rpc Watch (GetOrder) returns (stream Order);  // live updates
}
message GetOrder { string id = 1; }
message Order { string id = 1; int64 total_minor = 2; string currency = 3; }  // never reuse a number
```

## Реальный сценарий

Сервис поиска на Go вызывает ИИ-сервис на Python 4 000 раз в секунду. Чтение JSON съедает 30% CPU, а переименованное поле ломается только в бою. С gRPC нагрузка ниже, и несовпадение видно при сборке.

## Когда это нужно

- **Нужно:** внутренние сервисы много общаются и написаны на разных языках
- **Пока не нужно:** публичный API для браузера: REST/JSON удобнее.

## Где здесь ошибается ИИ

- Предлагает gRPC маленькому проекту на Next.js.
- Повторно использует номер поля, и старый клиент читает неверные данные.
- Не ставит deadline.

## Чек-лист

- [ ] Файлы `.proto` лежат в одном месте и проверяются
- [ ] У каждого вызова есть deadline
- [ ] Удалённые номера помечены `reserved`

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "gRPC" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list internal calls by volume, size and language, and check whether gRPC solves a real problem compared with JSON over HTTP
2. PLAN (wait for my approval): if yes, choose the contract location, deadlines, error codes and compatibility checks in CI
3. TEST: run old client with new server and new client with old server, and compare speed with the JSON version

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое gRPC и Protobuf?](https://www.youtube.com/watch?v=_EqVG-El5z0) — Merion Academy, 8:37 (RU)
- ▶ [What is RPC? gRPC Introduction.](https://www.youtube.com/watch?v=gnchfOojMk4) — ByteByteGo, 6:09 (EN)

**Связанные темы:** [HTTP/2 и HTTP/3](http2-and-http3.md) · [Версионирование API](api-versioning.md) · [Версионирование схемы](../05-databases-and-data/schema-versioning.md)

---

← [HTTP/2 и HTTP/3](http2-and-http3.md) · [Сети и протоколы](README.md) · [Разделение сети](network-partitions.md) →
