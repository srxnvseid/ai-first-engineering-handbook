[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/network-partitions.md) · [English](../../../en/01-system-design/09-networking-and-protocols/network-partitions.md) · **Русский**

# Разделение сети (Network partitions)

> Серверы работают, но не видят друг друга.

## Простыми словами

Две кухни принимают заказы одного ресторана, телефон между ними не работает. Каждая думает, что другая закрылась, и обе готовят один заказ.

## Как это работает

1. Кабель, настройка или сбой облака рвёт связь.
2. Каждая сторона считает, что другая упала.
3. Если пишут обе, данные расходятся на две версии (split brain).
4. Помогает правило большинства: меньшая сторона перестаёт писать.

## Реальный сценарий

Два сервера базы, связь рвётся на 90 секунд. Оба объявляют себя главными и принимают по 200 заказов. Связь вернулась — есть разные заказы с одним номером, разбирать их вручную два дня. Третий сервер-«свидетель» сделал бы это невозможным.

## Когда это нужно

- **Нужно:** пишут несколько серверов или регионов
- **Пока не нужно:** одна управляемая база.

## Где здесь ошибается ИИ

- Понимает «нет ответа» как «сервер упал».
- Ставит чётное число серверов.
- Не пишет, как решать конфликты после восстановления связи.

## Чек-лист

- [ ] Требуется большинство (кворум)
- [ ] Известно, как ведёт себя каждая часть без связи
- [ ] Восстановление связи проверено

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Network partitions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list pairs of components that must talk and what each does when it cannot reach the other for 1 second, 1 minute and 1 hour
2. PLAN (wait for my approval): choose for each: refuse, serve old data or queue, and how data is reconciled
3. TEST: cut one link in staging, write on both sides, reconnect and look for lost or doubled records

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Network Partitions & Split-Brain Explained for Beginners](https://www.youtube.com/watch?v=Z1c1DihLX1k) — CodeLucky, 5:57 (EN)

**Связанные темы:** [Теорема CAP](../05-databases-and-data/cap-theorem.md) · [Выбор лидера](../04-concurrency-and-memory/leader-election.md) · [Переключение на резерв](../02-reliability-and-resilience/failover.md)

---

← [gRPC](grpc.md) · [Сети и протоколы](README.md) · [Расхождение часов](clock-skew.md) →
