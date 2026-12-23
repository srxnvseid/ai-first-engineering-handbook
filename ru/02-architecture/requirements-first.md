[Azərbaycanca](../../az/02-architecture/requirements-first.md) · [English](../../en/02-architecture/requirements-first.md) · **Русский**

# Сначала требования (Requirements first)

> Записать на одной странице, что строим, для кого и в каких пределах, до кода.

## Простыми словами

Вы говорите мастеру: «построй мне дом». Он строит красивый двухэтажный. А дом был для мамы, которой трудно подниматься по лестнице. ИИ — такой же мастер: строит очень быстро и додумывает то, о чём не спросил.

## Как это работает

1. **Что должно делать** (функции): записать, отменить.
2. **Чего быть не должно:** двойной записи, утечки номеров. Это помогает ИИ больше всего.
3. **Цифры:** пользователи, пик, скорость, бюджет.
4. **Потом:** список того, что сейчас не строим.
5. **Готово, когда:** одна фраза, которую можно проверить руками.

### Пример кода

```text
PRODUCT   Booking for beauty salons in Baku
USERS     40 salons, about 6,000 clients, peak Friday 18:00
MUST      book, cancel, SMS reminder, salon calendar
MUST NOT  double booking, client phone visible to other clients
NUMBERS   300 bookings a day, answer under 1 s, 99.5% uptime, budget $50 a month
LATER     online payment, reviews, loyalty points
DONE WHEN a salon owner books, moves and cancels a visit without help
```

## Реальный сценарий

Вы пишете «сделай систему записи». ИИ добавляет оплату, бонусы и 5 ролей, но на один час могут записаться двое. С запиской на 7 строк выше первая версия маленькая, а главное правило («без двойной записи») с первого дня защищено в базе.

## Когда это нужно

- **Нужно:** новый проект или крупная функция
- **Пока не нужно:** эксперимент на час: просто сделайте и выбросьте.

## Где здесь ошибается ИИ

- Сам заполняет пробелы и не говорит об этом. Пишите «перечисли свои допущения».
- Строит и то, что в списке «потом».
- Пишет «быстро и масштабируемо» без цифр.

## Чек-лист

- [ ] Есть записка на одну страницу
- [ ] Раздел «чего быть не должно» заполнен
- [ ] Каждое требование можно проверить руками

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Requirements first" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the idea and code and list what is unclear, contradictory or assumed, grouped as users, must, must not, numbers and later
2. PLAN (wait for my approval): write a one-page requirements note with measurable numbers and ask me only the questions that change the design
3. TEST: turn every "must" and "must not" into one check a person can do by hand

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Связанные темы:** [Расчёт мощности](capacity-planning.md) · [Выбор стека](choose-a-stack.md) · [SLO (целевой уровень)](../01-system-design/07-observability-and-operations/slos.md)

---

← [Системное мышление](systems-thinking.md) · [Архитектура и системное мышление](README.md) · [Расчёт мощности](capacity-planning.md) →
