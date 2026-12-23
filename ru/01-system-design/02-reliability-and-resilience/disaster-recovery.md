[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/disaster-recovery.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/disaster-recovery.md) · **Русский**

# Аварийное восстановление (Disaster recovery)

> Письменный план, как и за сколько вы вернёте систему после самого плохого дня.

## Простыми словами

Если дома пожар: где документы, кому звонить, где ночевать? Об этом думают заранее, а не во время пожара.

## Как это работает

1. **RTO:** за сколько часов нужно восстановиться?
2. **RPO:** потерю данных за сколько часов мы готовы принять?
3. В плане шаги по порядку: домен, код, база, файлы, ключи.
4. Раз-два в год план репетируют в пустом аккаунте.

## Реальный сценарий

ИИ-агент по ошибке удаляет рабочую базу. Бэкап от 03:00, а сейчас 17:00: заказы за 14 часов пропали. Шаги не записаны, восстановление занимает 9 часов. С восстановлением на момент времени (PITR) и планом на одну страницу потеря — минуты, а работа — час.

## Когда это нужно

- **Нужно:** бизнес встаёт при потере данных
- **Пока не нужно:** в прототипе: хватит ежедневного бэкапа.

## Где здесь ошибается ИИ

- Думает только о базе и забывает файлы, ключи, DNS и аккаунт домена.
- Хранит бэкапы в том же облачном аккаунте: закроют его — пропадут и они.
- Пишет время восстановления, которое никто не мерил.

## Чек-лист

- [ ] RTO и RPO записаны цифрами
- [ ] Бэкапы лежат в отдельном аккаунте
- [ ] Восстановление отрепетировано и измерено

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Disaster recovery" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what would be lost if the database, storage, code host, domain or main account disappeared today
2. PLAN (wait for my approval): write a recovery plan with RTO and RPO per system, the order of steps and the owners
3. TEST: rebuild the project in an empty account from backups only, and record the time and every missing piece

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [RPO и RTO – Что это такое и в чём разница – За 5 Минут – Backup Strategy](https://www.youtube.com/watch?v=1M5zT27YqKI) — ADV-IT, 4:57 (RU)
- ▶ [🔥 The Ultimate Guide to Disaster Recovery: RTO, RPO, & Failover!](https://www.youtube.com/watch?v=OmASCUJEVy8) — ByteMonk, 10:53 (EN)

**Связанные темы:** [Резервные копии](backups.md) · [Переключение на резерв](failover.md) · [Развёртывание в нескольких регионах](multi-region-deployments.md) · [Постмортемы (разбор инцидента)](../07-observability-and-operations/postmortems.md)

---

← [Переключение на резерв](failover.md) · [Надёжность и устойчивость](README.md) · [Резервные копии](backups.md) →
