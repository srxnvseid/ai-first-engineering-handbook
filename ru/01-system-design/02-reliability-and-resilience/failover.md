[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/failover.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/failover.md) · **Русский**

# Переключение на резерв (Failover)

> Передать работу готовому резерву, когда основная часть остановилась.

## Простыми словами

На концерте у певца умолкает микрофон, и звукорежиссёр сразу включает второй. Это работает, только если второй микрофон заранее подключён и проверен.

## Как это работает

1. Резервная копия постоянно обновляется (репликация).
2. Проверки здоровья подтверждают, что основная часть недоступна.
3. Резерв становится основным, трафик идёт к нему.
4. Когда старый основной вернётся, он не должен работать как второй «главный».

```mermaid
flowchart LR
App --> M[(Основная)]
M -->|replication| R[(Резервная)]
App -. если основная упала .-> R
```

## Реальный сценарий

База магазина останавливается. Резерв есть, но пароль знает только разработчик в отпуске: потеряно 3 часа. В управляемой базе с high availability переключение происходит само примерно за минуту.

## Когда это нужно

- **Нужно:** час простоя стоит дороже резервного сервера
- **Пока не нужно:** в новом проекте: важнее бэкапы и быстрое восстановление.

## Где здесь ошибается ИИ

- Настраивает резерв, но ни разу не проверяет переключение.
- Не говорит, что последние записи могли не дойти до резерва.
- Забывает, что приложение держит старые соединения и должно переподключиться.

## Чек-лист

- [ ] Переключение репетируют минимум дважды в год
- [ ] Записано, сколько секунд данных можно потерять
- [ ] Доступ есть не у одного человека

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Failover" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list single points of failure (database, region, provider, DNS, one person's account) and who or what switches each one
2. PLAN (wait for my approval): choose manual or automatic failover, the trigger, the expected data loss and how to go back
3. TEST: fail over in staging, time it, and compare lost writes with the target

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Fail-over and High-Availability (Explained by Example)](https://www.youtube.com/watch?v=Zgy1miPsTNs) — Hussein Nasser, 19:21 (EN)

**Связанные темы:** [Репликация](../05-databases-and-data/replication.md) · [Проверки здоровья](health-checks.md) · [Аварийное восстановление](disaster-recovery.md) · [Разделение сети](../09-networking-and-protocols/network-partitions.md)

---

← [Пробы liveness и readiness](liveness-and-readiness-probes.md) · [Надёжность и устойчивость](README.md) · [Аварийное восстановление](disaster-recovery.md) →
