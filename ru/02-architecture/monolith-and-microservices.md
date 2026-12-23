[Azərbaycanca](../../az/02-architecture/monolith-and-microservices.md) · [English](../../en/02-architecture/monolith-and-microservices.md) · **Русский**

# Монолит и микросервисы (Monolith and microservices)

> Выбор: держать всё в одном приложении или разделить на маленькие сервисы.

## Простыми словами

В маленьком ресторане одна кухня: повар, салаты и десерты рядом. Если для каждого блюда построить здание, официанты будут ходить весь день. Отдельное здание имеет смысл только для большого кондитерского цеха.

## Как это работает

1. **Монолит:** один код, одна выкладка, одна база. Просто и быстро.
2. **Модульный монолит:** то же, но с ясными границами внутри. Для большинства лучший выбор.
3. **Микросервисы:** отдельный код, база и выкладка. Взамен — сетевые ошибки, трассировка и DevOps.
4. Веские причины выделить: другая нагрузка, другой язык или отдельная команда.

```mermaid
flowchart LR
subgraph M[Модульный монолит]
A[Заказы] --- B[Оплата] --- C[Уведомления]
end
M --> D[(Database)]
M -->|выделять по нужде| V[Обработка видео]
```

## Реальный сценарий

Команда из 4 человек начинает с 9 микросервисов. Чтобы переименовать кнопку, меняют 3 репозитория. Собрали всё в модульное приложение: выкладка сократилась с 40 минут до 6. Отдельно осталась только обработка видео — ей нужна GPU.

## Когда это нужно

- **Нужно:** команды ждут друг друга или нагрузка одной части резко отличается
- **Пока не нужно:** команда меньше 10 человек: монолит.

## Где здесь ошибается ИИ

- Предлагает микросервисы, чтобы выглядело «профессионально».
- Делит сервисы, но оставляет общую базу: получаются трудности обоих подходов.
- Раскладывает код по папкам, но модули пишут в чужие таблицы.

## Чек-лист

- [ ] У каждого модуля ясная граница
- [ ] Для выделения есть измеренная причина
- [ ] Одна функция выходит одной выкладкой

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Monolith and microservices" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): map modules, who calls whom, which tables each one touches and which parts change or scale differently
2. PLAN (wait for my approval): propose clear module boundaries inside one app and extract a service only where I can name the measured reason
3. TEST: add a check that forbids one module from importing another's internals and run the build

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Про микросервисы за 8 минут](https://www.youtube.com/watch?v=rCbdQc42eCw) — Merion Academy, 8:01 (RU)
- ▶ [What Are Microservices Really All About? (And When Not To Use It)](https://www.youtube.com/watch?v=lTAcCNbJ7KE) — ByteByteGo, 4:45 (EN)

**Связанные темы:** [Выбор стека](choose-a-stack.md) · [Обнаружение сервисов](../01-system-design/06-deployment-and-cicd/service-discovery.md) · [Паттерн «Сага»](../01-system-design/03-messaging-and-async/saga-pattern.md) · [Предохранитель](../01-system-design/02-reliability-and-resilience/circuit-breakers.md)

---

← [Выбор стека](choose-a-stack.md) · [Архитектура и системное мышление](README.md) · [Записи решений (ADR)](architecture-decisions.md) →
