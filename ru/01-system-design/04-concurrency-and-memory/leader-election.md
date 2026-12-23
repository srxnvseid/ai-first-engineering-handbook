[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/leader-election.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/leader-election.md) · **Русский**

# Выбор лидера (Leader election)

> Выбрать из равных серверов одного главного, а когда он упадёт — выбрать нового.

## Простыми словами

В классе выбирают старосту. Он заболел — голосуют снова. Для победы нужно больше половины голосов, поэтому двух старост быть не может.

## Как это работает

1. Лидер регулярно шлёт сигнал «я здесь».
2. Сигнал пропал — остальные голосуют.
3. Кто набрал большинство (2 из 3, 3 из 5), тот лидер.
4. Поэтому число серверов обычно нечётное. Алгоритм Raft, etcd и Consul делают это за вас.

```mermaid
flowchart TB
L[Узел A: лидер] -->|heartbeat| B[Node B] & C[Node C]
L -. замолчал .-> V{ Голосование: 2 из 3 }
V --> N[Узел B: новый лидер]
```

## Реальный сценарий

У сервиса 3 копии, но цены с биржи должна читать одна. Команда пишет `if (server === 1)`. Первый сервер падает, и цены замирают. С объектом `Lease` в Kubernetes другая копия берёт работу примерно за 15 секунд.

## Когда это нужно

- **Нужно:** активной должна быть одна копия, а перерыв коротким
- **Пока не нужно:** это делает управляемая очередь или cron.

## Где здесь ошибается ИИ

- Начинает писать свой алгоритм выборов.
- Строит большинство из 2 серверов: потеряли один — большинства нет.
- Не учитывает момент, когда старый лидер ещё работает.

## Чек-лист

- [ ] Используется готовое решение (Lease, etcd, advisory lock)
- [ ] Старый лидер узнаёт, что потерял роль
- [ ] Время переключения измерено

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Leader election" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find components that assume a single active instance and how that is guaranteed
2. PLAN (wait for my approval): choose a managed option (Kubernetes Lease, Postgres advisory lock, managed queue) before any custom algorithm
3. TEST: cut the leader off the network and check that only one leader acts and how long the gap is

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Как при помощи бумаги, карандаша и алгоритма Raft достичь консенсуса / Ярослав Дынников (Picodata)](https://www.youtube.com/watch?v=Wj-Y1pdNiDw) — HighLoad Channel, 1:26:39 (RU)
- ▶ [Distributed Consensus - Raft Leader Election – Systems Design Interview 0 to 1 with Ex-Google SWE](https://www.youtube.com/watch?v=Al2JNJBGG30) — Jordan has no life, 8:37 (EN)

**Связанные темы:** [Распределённые блокировки](distributed-locks.md) · [Разделение сети](../09-networking-and-protocols/network-partitions.md) · [Переключение на резерв](../02-reliability-and-resilience/failover.md)

---

← [Распределённые блокировки](distributed-locks.md) · [Параллельность и память](README.md)
