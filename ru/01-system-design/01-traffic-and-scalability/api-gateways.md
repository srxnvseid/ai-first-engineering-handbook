[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/api-gateways.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/api-gateways.md) · **Русский**

# API-шлюз (API gateways)

> Единый вход для всех API-запросов: проверка личности, лимиты и логи в одном месте.

## Простыми словами

В аэропорту досмотр проходят один раз, а потом идут к любому выходу. Если бы проверка была у каждого выхода, всё шло бы долго, и один выход точно забыли бы.

## Как это работает

1. Мобильное приложение, сайт и партнёры обращаются по одному адресу.
2. Шлюз проверяет токен, считает лимит, пишет лог.
3. По пути передаёт запрос нужному сервису и возвращает ответ.
4. Для ИИ есть особый вид — LLM gateway: прячет ключи, считает расходы и переключает модель при сбое.

```mermaid
flowchart LR
M[Mobile] & W[Web] & P[Partner] --> G[API gateway<br/>auth · limits · logs]
G --> U[Users]
G --> O[Orders]
G --> AI[LLM]
```

## Реальный сценарий

У стартапа четыре сервиса, и проверка токена написана в каждом отдельно. В новом сервисе «отчёты» её забывают, и данные клиентов открыты три дня. После переноса проверки в шлюз новый сервис защищён автоматически.

## Когда это нужно

- **Нужно:** несколько сервисов, мобильное + веб + партнёрский API или несколько LLM-провайдеров
- **Пока не нужно:** одно приложение на Next.js: хватит middleware.

## Где здесь ошибается ИИ

- Складывает бизнес-логику в шлюз, и он становится вторым монолитом.
- Доверяет только шлюзу, а сервисы при прямом вызове ничего не спрашивают.
- Строит шлюз в первый день, когда сервис один.

## Чек-лист

- [ ] К сервисам нельзя попасть в обход шлюза
- [ ] Вопрос «может ли он видеть этот документ?» проверяет сам сервис
- [ ] У каждого запроса есть ID трассировки

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "API gateways" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every service and where it checks auth, limits and logging, and mark the inconsistencies
2. PLAN (wait for my approval): decide which checks move to the gateway, which stay in the service, and how gateway failure is handled
3. TEST: call each service directly and expect a refusal, then call through the gateway with a missing, expired and valid token

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What is API Gateway?](https://www.youtube.com/watch?v=6ULyxuHKxg8) — ByteByteGo, 3:26 (EN)

**Связанные темы:** [Ограничение запросов](rate-limiting.md) · [OAuth](../08-security/oauth.md) · [Выбор и маршрутизация моделей](../../03-ai-systems/model-routing.md) · [Обратный прокси](reverse-proxies.md)

---

← [Обратный прокси](reverse-proxies.md) · [Трафик и масштабирование](README.md) · [CDN (сеть доставки контента)](cdn.md) →
