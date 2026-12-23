[Azərbaycanca](../../az/07-skills-and-workflows/workflows.md) · [English](../../en/07-skills-and-workflows/workflows.md) · **Русский**

# 10 готовых процессов

> Каждый — промпт для копирования. Заполните квадратные скобки.

| # | Процесс | Когда |
| --- | --- | --- |
| 1 | [Изучить → план → сделать → проверить](#1) | Любая средняя задача |
| 2 | [От требований к коду](#2) | Новый продукт или крупная функция |
| 3 | [Найти причину](#3) | Ошибка |
| 4 | [Проверка свежим взглядом](#4) | Перед слиянием |
| 5 | [От дизайна к экрану](#5) | Интерфейс |
| 6 | [Безопасное изменение базы](#6) | Меняется таблица |
| 7 | [Параллельные агенты](#7) | Много независимых задач |
| 8 | [Глубокое исследование](#8) | Выбор технологии или рынка |
| 9 | [Режим обучения](#9) | Хотите понять код |
| 10 | [Передать сессию](#10) | Конец дня, смена инструмента |

<a id="1"></a>

### 1. Изучить → план → сделать → проверить

```text
Task: [what should be true when you finish].
1. Read the code this touches. Change nothing. List the files and how they work today.
2. Give a plan of at most 8 steps with the files for each step and how we will check it. Wait for my OK.
3. Do one step at a time. After each step run [check command] and show the result.
4. At the end: files changed, what I should click to check, what you are unsure about.
```

<a id="2"></a>

### 2. От требований к коду

```text
Interview me about [product or feature] one question at a time, at most 10 questions.
Then write docs/spec.md: users, must, must not, numbers, later, and "done when" checks. Stop there.
After I approve it, write docs/plan.md with tasks that each fit in one session. Start a fresh session for every task.
```

Готовый инструмент: [spec-kit](https://github.com/github/spec-kit) (`/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`).

<a id="3"></a>

### 3. Найти причину

```text
Bug: [what happens]. Expected: [what should happen]. Steps: [1, 2, 3]. Error text: [paste].
1. Reproduce it with the smallest test or command. Do not fix anything yet.
2. List 3 possible causes, and for each one the observation that would prove it wrong. Check them.
3. State the root cause with file and line. Fix only that. Show the test failing before and passing after.
4. Search for the same mistake elsewhere and list the places without changing them.
```

<a id="4"></a>

### 4. Проверка свежим взглядом

Запускайте в новой сессии или другой модели.

```text
You did not write this code. Review the diff between main and this branch.
Look for: wrong behaviour, missing permission checks, lost data, races, leaked secrets, tests that prove nothing.
For each finding: file:line, a concrete input that breaks it, and severity. Ignore style.
If you find nothing serious, say so. Do not invent problems.
```

<a id="5"></a>

### 5. От дизайна к экрану

```text
Build the screen in the attached image using the colours and spacing in DESIGN.md and existing components only.
Include empty, loading, error and very-long-text states.
Open it in the browser at 375, 768 and 1280 px, take screenshots, compare with the image,
list the differences and fix them. Repeat until only small ones are left.
```

<a id="6"></a>

### 6. Безопасное изменение базы

```text
Change: [what]. The site is live and old code will run beside the new code for a while.
1. Show who reads and writes this table: code, functions, policies, triggers, reports.
2. Write expand -> migrate -> contract steps. Each step must work with the old code. Include rollback SQL.
3. Estimate locks and time for [row count] rows. Never drop or rename in the first step.
4. Give read-only queries that prove each step worked. Run nothing on production yourself.
```

<a id="7"></a>

### 7. Параллельные агенты

```powershell
git worktree add ..\my-app-search -b feat/search
git worktree add ..\my-app-emails -b feat/emails
```

Откройте в каждой папке отдельного агента. Условие: задачи не трогают одни файлы. Сливайте по одной и каждый раз запускайте тесты. Для большинства предел — 2–3 параллельные задачи: узкое место — скорость вашего чтения.

<a id="8"></a>

### 8. Глубокое исследование

```text
Question: [decision I must make]. My situation: [numbers, budget, skills].
Search official docs, pricing pages, release dates and real user reports from the last 6 months.
Return: a recommendation in 2 sentences, a table of at most 4 options, what would change your mind,
and a link and date for every number. Mark anything you could not confirm.
```

<a id="9"></a>

### 9. Режим обучения

```text
Teach me [topic] using my own code in [folder]. Do not write the solution for me.
Explain one idea at a time with an everyday comparison, then ask me a question.
If I am wrong, give a hint, not the answer. After 5 ideas give me a small task and review my attempt.
```

<a id="10"></a>

### 10. Передать сессию

```text
We are stopping. Write docs/progress.md so that a different AI tool can continue without this chat:
goal, what is done (with files), what is left as a checklist, decisions and why,
what was tried and failed, the exact next step, and how to check it. Facts only, no secrets.
```

Полная система: [Память для ИИ](../08-ai-vault/README.md)

- ▶ [Full Course: Spec-Driven Development with Coding Agents](https://www.youtube.com/watch?v=hy8UstR2NEg) — DeepLearningAI, 1:01:34 (EN)
- ▶ [LLM и мультиагентные сценарии в действии: автоматизация процессов / Андрей Кузнецов](https://www.youtube.com/watch?v=KhPtJIDBROs) — Yandex for Developers, 36:23 (RU)
- ▶ [Multi Agent Systems Explained: How AI Agents & LLMs Work Together](https://www.youtube.com/watch?v=sWH0T4Zez6I) — IBM Technology, 7:57 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
