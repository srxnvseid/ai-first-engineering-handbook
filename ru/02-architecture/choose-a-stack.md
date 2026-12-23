[Azərbaycanca](../../az/02-architecture/choose-a-stack.md) · [English](../../en/02-architecture/choose-a-stack.md) · **Русский**

# Выбор стека (Choosing a stack)

> Выбирать языки, базу и сервисы по требованиям, а не по моде.

## Простыми словами

На рынок едут на велосипеде, а переезжают на грузовике. Нужна не самая мощная машина, а подходящая — и та, которую вы умеете водить.

## Как это работает

1. Начните с того, что знаете: одной новинки на проект хватит.
2. Берите скучное и распространённое: ИИ знает его лучше, ответы легко найти.
3. Смотрите цену сегодня и при нагрузке в 10 раз больше.
4. Проверьте выход: можно ли забрать данные и уйти?
5. Самую рискованную часть попробуйте за день.

```mermaid
flowchart TB
Q1{ Контент постоянный? } -->|да| A[Статический сайт, 0 $]
Q1 -->|нет| Q2{ Нужны аккаунты и база? }
Q2 -->|да| B[Next.js + Supabase]
B --> Q3{ Долгие задачи или GPU? }
Q3 -->|да| C[+ очередь / контейнер]
Q3 -->|нет| D[Этого достаточно]
```

## Реальный сценарий

Один человек делает приложение для изучения языков. ИИ предлагает Kubernetes, Kafka и Go. Он берёт Next.js, Supabase и Cloudflare R2: 0 $ в первый месяц и запуск через 3 недели. При 5 000 пользователей — около 45 $, и ничего менять не нужно.

## Когда это нужно

- **Нужно:** новый проект или замена сервиса
- **Пока не нужно:** текущий стек работает: не трогайте.

## Где здесь ошибается ИИ

- Предлагает старую версию, которую чаще видел при обучении.
- Советует сервис, который закрывается (хостинг InsForge закрывается 31 марта 2027).
- Даёт маленькому проекту решение крупной компании.

## Чек-лист

- [ ] Причина выбора записана одной фразой
- [ ] Проверена дата последнего обновления
- [ ] Данные можно выгрузить

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Choosing a stack" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the languages, services and accounts I already have, what I know well, and what the project truly needs
2. PLAN (wait for my approval): compare at most three stacks by time to first release, monthly cost at my numbers, how easy it is to leave, and how well AI tools know it, then recommend one
3. TEST: build the riskiest feature first as a one-day trial on the chosen stack

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Первая часть гайда по System Design (все IT направления) / Пройти интервью на Middle+](https://www.youtube.com/watch?v=PgC7LzIG29k) — Антон Назаров I Осознанная Меркантильность, 1:25:05 (RU)
- ▶ [System Design Concepts Course and Interview Prep](https://www.youtube.com/watch?v=F2FmTdLtb_4) — freeCodeCamp.org, 53:38 (EN)

**Связанные темы:** [Сначала требования](requirements-first.md) · [Расчёт мощности](capacity-planning.md) · [Монолит и микросервисы](monolith-and-microservices.md)

---

← [Расчёт мощности](capacity-planning.md) · [Архитектура и системное мышление](README.md) · [Монолит и микросервисы](monolith-and-microservices.md) →
