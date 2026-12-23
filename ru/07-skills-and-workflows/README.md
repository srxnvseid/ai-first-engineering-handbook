[Azərbaycanca](../../az/07-skills-and-workflows/README.md) · [English](../../en/07-skills-and-workflows/README.md) · **Русский**

# Навыки и рабочие процессы

> 30 самых полезных навыков для ИИ-агента и 10 готовых процессов.

**В этом разделе:** [10 процессов](workflows.md) · [Напишите свой навык](write-a-skill.md)

## Что такое навык?

Навык — это папка с файлом `SKILL.md`: инструкция для одного вида работы. Сначала агент видит только имя и описание в одно предложение. Когда задача подходит, он читает весь текст. Поэтому 30 навыков — не то же самое, что 30 длинных промптов. Один формат работает в Claude Code, Codex, Cursor, Gemini CLI и других: [agentskills.io](https://agentskills.io).

## 30 самых полезных навыков

Порядок — по пользе в ежедневной работе, а не по популярности; это выбор редакции. Команды взяты со страниц самих проектов.

### Мышление и план

| # | Skill | Что делает | Источник |
| --- | --- | --- | --- |
| 1 | brainstorming | Уточняет идею вопросами до кода | superpowers |
| 2 | writing-plans | Делит работу на проверяемые шаги | superpowers |
| 3 | executing-plans | Выполняет план с остановками | superpowers |
| 4 | spec-kit | Требования → план → задачи → код | [github/spec-kit](https://github.com/github/spec-kit) |
| 5 | ponytail | Выбирает самое маленькое верное решение | [ponytail](https://github.com/DietrichGebert/ponytail) |

### Качество

| # | Skill | Что делает | Источник |
| --- | --- | --- | --- |
| 6 | systematic-debugging | Ищет причину, а не угадывает | superpowers |
| 7 | test-driven-development | Сначала падающий тест, потом код | superpowers |
| 8 | verification-before-completion | Требует доказательств до «готово» | superpowers |
| 9 | requesting-code-review | Даёт diff на проверку новому агенту | superpowers |
| 10 | webapp-testing | Проверяет локальный сайт в браузере | anthropics/skills |

### Код и стек

| # | Skill | Что делает | Источник |
| --- | --- | --- | --- |
| 11 | graphify | Превращает проект в граф, которому можно задавать вопросы | [graphify](https://github.com/Graphify-Labs/graphify) |
| 12 | react-best-practices | Правила скорости для React и Next.js | vercel-labs/agent-skills |
| 13 | supabase-postgres-best-practices | Правила запросов, индексов, RLS | supabase/agent-skills |
| 14 | cloudflare | Верная настройка Workers, R2, D1 | cloudflare/skills |
| 15 | claude-api | Актуальный синтаксис Claude API | anthropics/skills |
| 16 | mcp-builder | Создать свой MCP-сервер | anthropics/skills |
| 17 | using-git-worktrees | Отдельные папки для параллельной работы | superpowers |

### Дизайн и медиа

| # | Skill | Что делает | Источник |
| --- | --- | --- | --- |
| 18 | impeccable | Критикует дизайн, убирает «ИИ-вид» | [impeccable](https://github.com/pbakaus/impeccable) |
| 19 | frontend-design | Интерфейсы с характером | anthropics/skills |
| 20 | web-design-guidelines | Проверка доступности и UX | vercel-labs/agent-skills |
| 21 | diagram-design | Схемы журнального качества | [diagram-design](https://github.com/cathrynlavery/diagram-design) |
| 22 | hyperframes | Видео из HTML | [hyperframes](https://github.com/heygen-com/hyperframes) |
| 23 | motion-design-skill | Правила тайминга и ритма | [LottieFiles](https://github.com/LottieFiles/motion-design-skill) |

### Знания и ежедневная работа

| # | Skill | Что делает | Источник |
| --- | --- | --- | --- |
| 24 | obsidian-skills | Работа с заметками и базами Obsidian | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) |
| 25 | claude-mem | Память между сессиями | [claude-mem](https://github.com/thedotmack/claude-mem) |
| 26 | docx, pdf, pptx, xlsx | Создание и чтение офисных файлов | anthropics/skills |
| 27 | firecrawl | Чтение сайтов и исследования | [firecrawl/skills](https://github.com/firecrawl/skills) |
| 28 | i-have-adhd | Ставит ответ первым, нумерует шаги | [i-have-adhd](https://github.com/ayghri/i-have-adhd) |
| 29 | caveman | Короткие ответы, меньше токенов | [caveman](https://github.com/JuliusBrussee/caveman) |
| 30 | skill-creator | Создавать и измерять навыки | anthropics/skills |

## Установка

Внутри Claude Code (пишется в чат):

```text
/plugin install superpowers@claude-plugins-official
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
/plugin install document-skills@anthropic-agent-skills
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

В терминале, для любого агента (спросит, для какого):

```powershell
npx skills add vercel-labs/agent-skills
npx skills add supabase/agent-skills
npx skills add https://github.com/cloudflare/skills
npx skills add heygen-com/hyperframes
npx skills add cathrynlavery/diagram-design
npx skills add https://github.com/obsidianmd/obsidian-skills
npx impeccable install
```

```powershell
uv tool install graphifyy
graphify install
```

## Сколько ставить?

**Начните с 5:** brainstorming, systematic-debugging, verification-before-completion, ponytail и один под ваш стек. Остальные добавляйте по необходимости. Постоянно загружены только имена и описания, но при 200 навыках агент выбирает не тот.

> **Безопасность.** Навык может выполнять код. До установки прочитайте `SKILL.md` и папку `scripts/`, берите из знакомых источников и не ставьте целиком наборы «3 000 навыков».

Ещё: [anthropics/skills](https://github.com/anthropics/skills) · [obra/superpowers](https://github.com/obra/superpowers) · [affaan-m/ECC](https://github.com/affaan-m/ECC) · [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) · [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) · [skills.sh](https://skills.sh)

- ▶ [7 Скиллов для Claude — настолько мощных, что кажутся «НЕЧЕСТНЫМИ» (Они Взорвут Вашу Продуктивность)](https://www.youtube.com/watch?v=3pOIOcYMt6o) — Артём Воронков, 8:43 (RU)
- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [Full Course: Spec-Driven Development with Coding Agents](https://www.youtube.com/watch?v=hy8UstR2NEg) — DeepLearningAI, 1:01:34 (EN)

---

[Главная](../../README.ru.md)
