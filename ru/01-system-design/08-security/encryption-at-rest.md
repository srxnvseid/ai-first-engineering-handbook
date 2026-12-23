[Azərbaycanca](../../../az/01-system-design/08-security/encryption-at-rest.md) · [English](../../../en/01-system-design/08-security/encryption-at-rest.md) · **Русский**

# Шифрование хранимых данных (Encryption at rest)

> Сделать данные на дисках, в базе и в бэкапах нечитаемыми без ключа.

## Простыми словами

Вы кладёте дневник в сейф. Даже войдя в дом, без ключа его не прочитать. Но если ключ лежит на сейфе, смысла нет.

## Как это работает

1. Облачные базы шифруют диск сами: это защищает от кражи диска.
2. Самые чувствительные поля (номер документа, токен) шифруются в приложении отдельным ключом.
3. Пароли не шифруют, а необратимо хэшируют (Argon2id, bcrypt).
4. Ключ хранится отдельно от данных.

## Реальный сценарий

У разработчика украли ноутбук с дампом боевой базы. Диск не зашифрован: утекли данные 12 000 клиентов. С BitLocker или FileVault и зашифрованным дампом пропал бы только ноутбук.

## Когда это нужно

- **Нужно:** вы храните личные, финансовые или медицинские данные
- **Пока не нужно:** открытые данные, например статьи.

## Где здесь ошибается ИИ

- Шифрует пароли (их можно расшифровать) или хэширует через MD5.
- Хранит ключ в той же базе.
- Думает, что шифрование диска защищает от SQL-инъекции.

## Чек-лист

- [ ] Пароли — Argon2id или bcrypt
- [ ] Бэкапы тоже зашифрованы
- [ ] Лишние чувствительные данные вообще не хранятся

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Encryption at rest" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list where sensitive data is stored (tables, files, backups, logs, laptops, exports) and what protects it
2. PLAN (wait for my approval): decide what needs only disk encryption, what needs field encryption with separate keys, what should be hashed and what should not be stored at all
3. TEST: open a raw copy of the database and check that sensitive fields are unreadable, then test key rotation

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [КАК РАБОТАЕТ ШИФРОВАНИЕ? С НУЛЯ ЗА ЧАС](https://www.youtube.com/watch?v=qgofSZFTuVc) — Alek OS, 57:04 (RU)
- ▶ [🔒 Data Encryption for Beginners: At Rest & In Transit Explained!](https://www.youtube.com/watch?v=3p8Q4vXe568) — CodeLucky, 4:34 (EN)

**Связанные темы:** [Шифрование при передаче](encryption-in-transit.md) · [Управление секретами](secrets-management.md) · [Резервные копии](../02-reliability-and-resilience/backups.md)

---

← [TLS и HTTPS](tls.md) · [Безопасность](README.md) · [Шифрование при передаче](encryption-in-transit.md) →
