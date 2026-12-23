[Azərbaycanca](../../az/02-architecture/architecture-diagrams.md) · [English](../../en/02-architecture/architecture-diagrams.md) · **Русский**

# Схемы архитектуры (Architecture diagrams)

> Простая картинка, которая показывает систему сразу и живёт рядом с кодом.

## Простыми словами

Карта метро не показывает улицы и деревья, только станции и линии. Поэтому она и полезна. Хорошая схема тоже отбрасывает лишнее.

## Как это работает

1. **Уровень 1, контекст:** пользователи, ваша система, внешние сервисы.
2. **Уровень 2, контейнеры:** сайт, база, очередь, хранилище. Большинству хватает этих двух.
3. На каждой стрелке написано, что по ней идёт.
4. Mermaid — это текст: он хранится в git, GitHub показывает его картинкой, а ИИ читает и обновляет.

### Пример кода

```text
flowchart LR
  user[Client phone] -->|HTTPS| web[Next.js on Vercel]
  web -->|SQL, RLS| db[(Supabase Postgres)]
  web -->|signed link| files[Cloudflare R2]
  web -->|job| queue[Inngest]
  queue -->|prompt| llm[Claude API]
  queue -->|SMS| sms[1sms.az]
```

## Реальный сценарий

Приходит новый разработчик. Документов нет, на понимание системы уходит 2 недели. С одной схемой Mermaid в репозитории — день. Ту же схему получает ИИ-агент и не строит вторую очередь рядом с существующей.

## Когда это нужно

- **Нужно:** в системе больше 3 частей
- **Пока не нужно:** сайт из одной страницы.

## Где здесь ошибается ИИ

- Рисует части, которых нет в коде: «обычно так бывает».
- Показывает каждый класс и функцию, картинку не прочитать.
- Оставляет стрелки без подписей.

## Чек-лист

- [ ] Схема лежит в `README` или `docs`
- [ ] На каждой стрелке есть подпись
- [ ] При крупных изменениях её обновляют

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Architecture diagrams" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the code and list real parts, outside services, data stores and the protocol on every connection, and note anything you could not confirm
2. PLAN (wait for my approval): draw one context diagram and one container diagram in Mermaid with a sentence for each arrow
3. TEST: pick three arrows at random and show the exact code line that proves each one

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Связанные темы:** [Системное мышление](systems-thinking.md) · [Записи решений (ADR)](architecture-decisions.md) · [Инженерия контекста](../03-ai-systems/context-engineering.md)

---

← [Мультиарендность](multi-tenancy.md) · [Архитектура и системное мышление](README.md)
