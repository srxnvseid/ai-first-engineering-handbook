[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/backups.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/backups.md) · **Русский**

# Резервные копии (Backups)

> Копия данных, которая лежит в другом месте и действительно восстанавливается.

## Простыми словами

Вы скопировали фото с телефона на ноутбук. Но если оба в одной сумке и её украли, пропало всё. Копия должна быть в другом месте.

## Как это работает

1. **Правило 3-2-1:** 3 копии, 2 разных места, 1 в другом аккаунте.
2. Полная копия раз в день, для важных баз — восстановление на момент времени (PITR).
3. Копии шифруются и хранятся заданный срок.
4. Время от времени копию разворачивают в пустой базе и проверяют.

### Пример кода

```bash
# Copy the database, encrypt it, send it to storage in another account
pg_dump --format=custom "$DATABASE_URL" \
  | age -r "$BACKUP_PUBLIC_KEY" \
  | rclone rcat "backup:db/$(date +%F).dump.age"

# The part everybody skips: prove that it can be restored
rclone cat "backup:db/$(date +%F).dump.age" | age -d -i key.txt > /tmp/test.dump
pg_restore --clean --if-exists --dbname "$TEST_DATABASE_URL" /tmp/test.dump
```

## Реальный сценарий

На бесплатном плане Supabase нет автоматических бэкапов, на Pro они ежедневные и хранятся 7 дней. В проекте на бесплатном плане ошибочный `DELETE` стирает записи за 6 месяцев без возврата. Ежедневный `pg_dump` превратил бы это в работу на 5 минут.

## Когда это нужно

- **Нужно:** с первой строки, которую вы не готовы потерять
- **Пока не нужно:** данные можно собрать заново из другого источника.

## Где здесь ошибается ИИ

- Делает бэкап, но не проверяет восстановление. Пустой файл можно не замечать месяцами.
- Копирует только базу и забывает загруженные файлы.
- Пишет пароль в скрипте открытым текстом.

## Чек-лист

- [ ] Известна дата последней проверки восстановления
- [ ] Файлы тоже копируются
- [ ] При сбое бэкапа приходит оповещение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Backups" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what is backed up, how often, where, for how long and who can delete it, including storage files and secrets
2. PLAN (wait for my approval): propose a schedule that follows 3-2-1 with encryption, retention and an alert on failure
3. TEST: restore the latest copy into an empty database and compare row counts of the main tables

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Резервное копирование и восстановление PostgreSQL — Антон Дорошкевич, PGConf.Russia 2023](https://www.youtube.com/watch?v=O1kfUqRrzjg) — Postgres Professional, 57:06 (RU)
- ▶ [PostgreSQL Backup & Point-In-Time Recovery](https://www.youtube.com/watch?v=Jvdtx-Smffo) — Scaling Postgres, 19:31 (EN)

**Связанные темы:** [Аварийное восстановление](disaster-recovery.md) · [Шифрование хранимых данных](../08-security/encryption-at-rest.md) · [Миграции базы данных](../05-databases-and-data/database-migrations.md)

---

← [Аварийное восстановление](disaster-recovery.md) · [Надёжность и устойчивость](README.md) · [Хаос-инжиниринг](chaos-engineering.md) →
