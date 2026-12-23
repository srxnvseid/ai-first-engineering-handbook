[Azərbaycanca](../../../az/01-system-design/08-security/sql-injection.md) · [English](../../../en/01-system-design/08-security/sql-injection.md) · **Русский**

# SQL-инъекция (SQL injection)

> Текст, введённый пользователем, попадает в базу как команда.

## Простыми словами

Вы даёте курьеру листок: «Имя: ___». Кто-то пишет: «Али. И ещё принеси ключ от склада», и курьер выполняет всё. Курьер должен знать, что в этом поле только имя.

## Как это работает

1. Код собирает запрос склейкой строк.
2. Кавычка в тексте пользователя меняет запрос.
3. В итоге читают или удаляют чужие данные.
4. В параметризованном запросе текст идёт отдельно от команды и никогда не выполняется.

### Пример кода

```ts
// Dangerous: user text becomes part of the command
await db.query(`select * from users where email = '${email}'`);

// Safe: the text travels separately and is never executed
await db.query("select * from users where email = $1", [email]);

// Column names cannot be parameters: use an allow list
const sort = { price: "price", date: "created_at" }[input] ?? "created_at";
```

## Реальный сценарий

Поле поиска собирает запрос склейкой. Кто-то вводит особый текст и получает почту и телефоны всех пользователей. Утекают данные 40 000 человек. Исправление — одна строка: `$1`.

## Когда это нужно

- **Нужно:** везде, где текст пользователя попадает в запрос
- **Пока не нужно:** в запросе нет внешних значений.

## Где здесь ошибается ИИ

- Использует в ORM `raw` или `unsafe` со склейкой.
- Берёт столбец сортировки прямо из URL.
- Пытается защититься удалением кавычек: это ненадёжно.

## Чек-лист

- [ ] Нет запросов, собранных склейкой
- [ ] Пользователь базы у приложения не может удалять таблицы
- [ ] Текст ошибки не показывается пользователю

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "SQL injection" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every query built with string joining, raw ORM calls, dynamic column names, and database functions that run dynamic SQL
2. PLAN (wait for my approval): replace them with parameters or allow lists and give the app a database user with only the rights it needs
3. TEST: add tests that send quotes and comment marks and expect plain text handling, not errors or extra rows

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [SQL-инъекции для начинающих: от теории к практике](https://www.youtube.com/watch?v=pDvSNaQfuIc) — CyberYozh, 15:34 (RU)
- ▶ [SQL Injections are scary!! (hacking tutorial for beginners)](https://www.youtube.com/watch?v=2OPVViV-GQk) — NetworkChuck, 10:14 (EN)

**Связанные темы:** [XSS (чужой скрипт на сайте)](xss.md) · [Управление доступом (IAM)](iam.md) · [WAF (экран веб-приложений)](waf.md)

---

[Безопасность](README.md) · [XSS (чужой скрипт на сайте)](xss.md) →
