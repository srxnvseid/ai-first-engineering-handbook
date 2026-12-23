[Azərbaycanca](../../../az/01-system-design/08-security/encryption-in-transit.md) · [English](../../../en/01-system-design/08-security/encryption-in-transit.md) · **Русский**

# Шифрование при передаче (Encryption in transit)

> Данные идут зашифрованными на каждом участке пути.

## Простыми словами

Вы везёте деньги в банк в бронемашине, а через заднюю дверь несёте в обычном пакете. Цепь прочна настолько, насколько прочно слабое звено.

## Как это работает

1. Путь состоит из частей: браузер → CDN → сервер → база → внешний API.
2. На каждой нужен TLS.
3. Для базы `sslmode=verify-full` проверяет ещё и личность сервера.
4. Вебхукам нужны и HTTPS, и подпись.

## Реальный сценарий

Сайт на HTTPS, но сервер подключается к базе через интернет без шифрования. Разработчик работает в кафе по Wi-Fi, и пароль базы виден в трафике. Один параметр в строке подключения это закрывает.

## Когда это нужно

- **Нужно:** как только данные покидают одну машину
- **Пока не нужно:** внутри одного сервера, через закрытый наружу сокет.

## Где здесь ошибается ИИ

- Отключает шифрование: «это же внутренняя сеть».
- Пишет `sslmode=require` и не говорит, что личность сервера не проверяется.
- Передаёт токен в URL, и он остаётся в логах.

## Чек-лист

- [ ] Проверен каждый участок пути
- [ ] База отклоняет соединения без шифрования
- [ ] Чувствительные данные не идут в URL

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Encryption in transit" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): draw every hop data takes (browser, CDN, app, database, queue, outside APIs, backups) and mark hops without encryption or certificate checks
2. PLAN (wait for my approval): propose TLS for each and the order to turn it on
3. TEST: refuse plain connections in staging and check that all parts still work

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [КАК РАБОТАЕТ ШИФРОВАНИЕ? С НУЛЯ ЗА ЧАС](https://www.youtube.com/watch?v=qgofSZFTuVc) — Alek OS, 57:04 (RU)
- ▶ [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — ByteByteGo, 5:54 (EN)

**Связанные темы:** [TLS и HTTPS](tls.md) · [Шифрование хранимых данных](encryption-at-rest.md) · [Управление секретами](secrets-management.md)

---

← [Шифрование хранимых данных](encryption-at-rest.md) · [Безопасность](README.md) · [WAF (экран веб-приложений)](waf.md) →
