[Azərbaycanca](../../az/04-services/databases-and-storage.md) · [English](../../en/04-services/databases-and-storage.md) · **Русский**

# Базы и хранение файлов

> Ответ для большинства проектов: одна база Postgres и одно хранилище для файлов.

| Сервис | Лучше всего для | Бесплатно | Платно | Внимание |
| --- | --- | --- | --- | --- |
| [Supabase](https://supabase.com) | Веб и мобильные: Postgres + вход + файлы + realtime | 2 проекта, 500 МБ, 50 000 MAU, 5 ГБ трафика | $25: 8 GB, 100 000 MAU, 250 GB, бэкапы 7 дней | Бесплатный проект засыпает через неделю; бэкапов нет |
| [Neon](https://neon.com) | Только Postgres, база на каждую ветку | 100 проектов по 1 ГБ | $0.106/CU-h + $0.35/GB | Спящая база просыпается на первом запросе |
| [Firebase](https://firebase.google.com) | Мобильные, push (FCM), офлайн | 1 ГБ, 50 000 чтений и 20 000 записей в день | по факту | Каждое чтение платное: списки обходятся дорого |
| [Convex](https://www.convex.dev) | Живое обновление, TypeScript | 1 млн вызовов, 0,5 ГБ | $25/чел. | Нет SQL, трудно уйти |
| [Cloudflare D1](https://developers.cloudflare.com/d1/) | Небольшая SQLite для Workers | 5 ГБ, 5 млн строк чтения в день | в плане $5 | Нет возможностей Postgres |
| [Upstash Redis](https://upstash.com) | Кэш, лимиты, счётчики | 500 000 команд/мес | $0.20/100K | Не как основная база |

## Файлы

| Хранилище | Бесплатно | Хранение | Отдача |
| --- | --- | --- | --- |
| [Cloudflare R2](cloudflare-r2.md) | 10 GB | $0.015/GB → $0.0185 (2027) | **$0** |
| Supabase Storage | 1 GB | 100 ГБ в Pro | 250 ГБ в Pro |
| Google Cloud Storage | 5 ГБ (США) | по региону | платно |

Если картинки и видео скачивают много, R2 почти всегда дешевле: отдача бесплатна.

> **Закрываются и в архиве.** Хостинг InsForge закрывается 31 марта 2027. Репозиторий PocketBase заархивирован в октябре 2026: не берите для нового проекта.

## Сделайте в первый день

- [ ] [RLS](../01-system-design/08-security/iam.md) включён на всех таблицах.
- [ ] Секретный ключ (`service_role`) только на сервере.
- [ ] Изменения идут [файлами миграций](../01-system-design/05-databases-and-data/database-migrations.md).
- [ ] [Бэкап](../01-system-design/02-reliability-and-resilience/backups.md) один раз восстановили для проверки.

- ▶ [FullStack без боли: Next.js ➕ Supabase 🟰 ❤️](https://www.youtube.com/watch?v=INulobwMLgk) — Михаил Непомнящий, 49:05 (RU)
- ▶ [Supabase in 100 Seconds](https://www.youtube.com/watch?v=zBZgdTb-dns) — Fireship, 2:37 (EN)
- ▶ [Firebase in 100 Seconds](https://www.youtube.com/watch?v=vAoB4VbhRzM) — Fireship, 2:35 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
