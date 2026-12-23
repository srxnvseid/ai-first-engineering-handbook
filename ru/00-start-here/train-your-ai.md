[Azərbaycanca](../../az/00-start-here/train-your-ai.md) · [English](../../en/00-start-here/train-your-ai.md) · **Русский**

# Обучите ИИ этим справочником

> 6 уровней: от вставки урока до своей базы знаний. Большинству хватит первых трёх.

## Что значит «обучить»?

Вы не меняете саму модель. Вы даёте ей **верный материал** перед началом работы. Как новому сотруднику: мозг вы не меняете, а показываете правила и прошлые решения. Менять модель ([дообучение](../03-ai-systems/fine-tuning.md)) дорого и нужно редко.

![Окно контекста](../../assets/context-window.ru.svg)

## Уровень 1. Вставьте урок (2 минуты)

Дайте текст или файл урока ChatGPT, Claude или Gemini:

```text
Read the attached lesson. Use it as the standard, not your general knowledge.
Compare my code below with its checklist. For each item answer: yes, no or cannot tell, with the line that proves it.
Then name the one fix with the biggest effect. Change nothing yet. Reply in Russian.
```

## Уровень 2. Подключите к проекту (10 минут)

Положите справочник рядом с проектами и добавьте это в `AGENTS.md` проекта. Агент читает не весь справочник, а только нужный урок.

```markdown
## Engineering handbook
Folder: ../ai-first-engineering-handbook/ru/
Before you design or review one of these, read the matching lesson and follow its checklist:
- payments, webhooks, retries: 01-system-design/02-reliability-and-resilience/idempotency.md
- login, roles, secrets: 01-system-design/08-security/
- slow pages, queries: 01-system-design/05-databases-and-data/database-indexing.md
- AI features: 03-ai-systems/ (start with structured-output.md and prompt-injection.md)
- choosing a paid service: 04-services/README.md, then confirm the price on the official page
Read at most 2 lessons per task. Say which lesson you used. If the code and the lesson disagree, tell me.
```

## Уровень 3. Сделайте из урока навык (15 минут)

```text
Read ru/01-system-design/08-security/README.md and the lessons it links to.
Create .agents/skills/security-check/SKILL.md for my stack: [stack].
Description: say when to use it (before launch, after changes to login, uploads, payments or roles).
Body: at most 60 lines, numbered steps, each with the command or file to look at in MY project and what a pass looks like.
Leave out anything you already know in general. End with the output format: a table with finding, file:line, severity, fix.
Then test it on this repository and show me what it found.
```

→ [Как написать навык](../07-skills-and-workflows/write-a-skill.md)

## Уровень 4. Учебный помощник (20 минут)

Загрузите все файлы раздела в [Gemini Notebook](https://notebooklm.google.com) (ранее NotebookLM) или проект Claude/ChatGPT. Попросите подкаст, тест и вопросы для собеседования.

```text
You are my teacher. Use only the uploaded lessons. Ask me one question at a time, from easy to hard.
After my answer: say what was right, what was missing, and quote the lesson name. Do not give the answer before I try.
After 10 questions list my 3 weakest topics and give me one small exercise for each.
```

## Уровень 5. Соедините со своими заметками

Соберите [память для ИИ](../08-ai-vault/README.md): справочник хранит общее, а хранилище — ваши проекты и решения. Записывайте своими словами: «У нас идемпотентность решена уникальным индексом `event_id` в `payments`».

## Уровень 6. Поиск для команды (RAG)

Когда документов тысячи и спрашивают многие, стройте [RAG](../03-ai-systems/rag.md). Самому справочнику это не нужно: хватает имён файлов и страниц разделов.

## Проверьте, что он усвоил

Задайте один вопрос со справочником и без. Нет разницы — материал просто занимает место.

| Проверочный вопрос | В хорошем ответе есть |
| --- | --- |
| «Напиши webhook оплаты» | проверка подписи, защита от повтора по `event_id`, быстрый ответ 200 |
| «Добавь загрузку картинок» | лимит размера и типа, подписанная ссылка, отдельное хранилище |
| «Сделай чат-бота» | лимит на пользователя, расчёт в месяц, защита от инъекций |

## 7 лучших правил

1. Мало, но точно: 2 урока лучше 20.
2. Показывайте примеры: хороший и плохой.
3. Пишите причину, а не только правило.
4. Требуйте источник и разрешайте «не знаю».
5. После каждой ошибки добавьте правило и удалите старое.
6. Цены и версии всегда сверяйте с официальной страницей.
7. Никогда не кладите в материалы секреты и личные данные.

- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)
- ▶ [7 Скиллов для Claude — настолько мощных, что кажутся «НЕЧЕСТНЫМИ» (Они Взорвут Вашу Продуктивность)](https://www.youtube.com/watch?v=3pOIOcYMt6o) — Артём Воронков, 8:43 (RU)
- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [RAG – ВСЁ, что тебе нужно знать (+ 11 Продвинутых стратегий)](https://www.youtube.com/watch?v=JkoMVJNBVC0) — Владилен Минин, 32:52 (RU)
- ▶ [What is Retrieval-Augmented Generation (RAG)?](https://www.youtube.com/watch?v=T-D1OfcDW1M) — IBM Technology, 6:36 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
