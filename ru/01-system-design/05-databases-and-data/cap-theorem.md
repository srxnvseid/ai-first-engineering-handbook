[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/cap-theorem.md) · [English](../../../en/01-system-design/05-databases-and-data/cap-theorem.md) · **Русский**

# Теорема CAP (CAP theorem)

> Когда серверы теряют связь, приходится выбирать: верные данные или ответ всегда.

## Простыми словами

Два филиала работают с одним счётом, телефон не работает. Клиент просит 500 манатов. Либо «нет связи, выдать не можем» (согласованность), либо выдаёте и сверяете потом (доступность). Третьего нет.

## Как это работает

1. **C (consistency):** все видят последнее значение.
2. **A (availability):** на каждый запрос есть ответ.
3. **P (partition tolerance):** система работает и при разрыве сети.
4. Сеть однажды разорвётся, поэтому выбор — между C и A, отдельно для каждого вида данных.

```mermaid
flowchart TB
N{ Связь между серверами пропала } --> C[CP: вернуть ошибку, но не неверные данные]
N --> A[AP: ответить, возможно старыми данными]
```

## Реальный сценарий

В магазине разрыв сети. Число лайков может быть старым (AP). Продажа последней штуки должна быть точной или ответить «попробуйте позже» (CP). В одном приложении живут оба выбора.

## Когда это нужно

- **Нужно:** данные пишут несколько серверов или регионов
- **Пока не нужно:** у вас одна база Postgres: выбор сделан за вас.

## Где здесь ошибается ИИ

- Выбирает одну букву на всю систему.
- Предлагает «CA-систему», будто сеть не рвётся.
- Считает NoSQL всегда AP, а SQL всегда CP.

## Чек-лист

- [ ] Выбор для денег и остатков записан
- [ ] Известно, какие данные могут быть старыми
- [ ] При обрыве связи пользователь видит понятное сообщение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "CAP theorem" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the main data types and what the app does today when servers cannot see each other
2. PLAN (wait for my approval): decide for each: refuse the action or accept it and reconcile later
3. TEST: block the link between two nodes and check that each type behaves as decided

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое CAP-теорема?](https://www.youtube.com/watch?v=7eyQPk9xylY) — #fullstackguy - Обучение IT-профессии, 16:47 (RU)
- ▶ [CAP Theorem Simplified](https://www.youtube.com/watch?v=BHqjEjzAicA) — ByteByteGo, 5:33 (EN)

**Связанные темы:** [Согласованность в конечном счёте](eventual-consistency.md) · [Разделение сети](../09-networking-and-protocols/network-partitions.md) · [Репликация](replication.md)

---

← [Репликация](replication.md) · [Базы данных](README.md) · [Согласованность в конечном счёте](eventual-consistency.md) →
