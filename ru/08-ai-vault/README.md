[Azərbaycanca](../../az/08-ai-vault/README.md) · [English](../../en/08-ai-vault/README.md) · **Русский**

# Память для ИИ: одно хранилище для всех моделей

> Не знакомьтесь заново с Claude, ChatGPT, Gemini и Cursor. Одна папка говорит всем, кто вы, как работаете и где остановились.

![Как работает хранилище](../../assets/vault-flow.ru.svg)

**В этом разделе:** [Готовые шаблоны](templates.md) · [Подключить инструменты](connect-tools.md)

## Почему файлы?

У каждого ИИ-инструмента своя память, но они не видят друг друга, и вы не управляете тем, что там записано. Обычная папка Markdown принадлежит вам: её читает любая модель, git хранит версии, при смене инструмента ничего не теряется. Это называется **vault**. Самый удобный редактор — бесплатный [Obsidian](https://obsidian.md).

## Структура

```text
my-vault/
├─ AGENTS.md              ИИ читает всегда: кто я, как работаем (коротко)
├─ 00-Inbox/              сырые мысли
├─ 10-Now/
│  ├─ last-session.md     что сделали в прошлый раз
│  ├─ progress.md         незаконченное и следующий шаг
│  └─ daily/              по файлу на день
├─ 20-Projects/
│  └─ salon-app/          цель, стек, решения, изменения
├─ 30-Knowledge/          знания вне проектов
├─ 40-Me/                 стиль, предпочтения, навыки
├─ skills/                повторяемые работы (SKILL.md)
└─ templates/
```

## Настройте за 30 минут

1. Установите [Obsidian](https://obsidian.md) и создайте пустое хранилище.
2. Создайте папки выше. Все сразу не нужны: начните с `AGENTS.md`, `10-Now` и одного проекта.
3. Поручите ИИ написать `AGENTS.md` с помощью промпта-интервью ниже.
4. [Подключите инструменты](connect-tools.md) к папке.
5. Создайте приватный git-репозиторий и делайте коммит раз в день.

### Промпт-интервью

```text
You will write my AGENTS.md, the file every AI tool reads before working with me.
Interview me one question at a time, at most 12 questions: my work, languages, experience level,
how I like answers, what annoys me, tools I use, what you may do without asking and what you must never do.
Then write the file: at most 80 lines, only rules that change behaviour, each with a short reason.
Leave out passwords, document numbers, addresses, health and family details even if I mention them.
Show the file and wait for my corrections. Speak Russian with me, write the file in English.
```

## Ежедневный ритм

| Когда | Напишите |
| --- | --- |
| В начале | «Прочитай `10-Now`. Где мы остановились и какой следующий шаг?» |
| После решения | «Запиши решение в `decisions` проекта: что, почему, от чего отказались». |
| После поправки | «Сделай из этого общее правило и покажи. Если одобрю, добавь в `AGENTS.md`». |
| В конце | «Обнови `last-session.md` и `progress.md`, чтобы другой ИИ мог продолжить». |
| Раз в месяц | «Найди устаревшие, противоречивые и повторные заметки. Дай список, ничего не удаляй». |

## Правила хорошей заметки

- **Одна заметка — одна тема.** Название говорит всё: «Почему мы не используем Redis».
- **Первые два предложения** — резюме: по ним ИИ решает, читать ли дальше.
- **Описывайте настоящее.** Исправляйте устаревшее, а не дописывайте «обновление» снизу.
- **Ставьте ссылки:** `[[salon-app]]`. Так ИИ находит связанные заметки.
- **Пишите причину.** Не «X не используем», а «X не используем, потому что…».

## Чего нельзя хранить

> Пароли, API-ключи, номера карт и документов, личные данные клиентов, чужие секреты. Каждый инструмент, читающий хранилище, отправляет этот текст провайдеру модели. Храните секреты в менеджере паролей, а в заметке — только название: «Ключ Resend: в менеджере паролей».

## Как понять, что работает?

Откройте новый чат в трёх разных инструментах и задайте один вопрос: «Кто я, над каким проектом работаю и какой следующий шаг?» Если три ответа совпали, хранилище готово.

- ▶ [Claude Code + Obsidian – Мой ИИ-рабочий стек 2026](https://www.youtube.com/watch?v=YgX23uWEuOc) — Продуктивный Совет, 18:34 (RU)
- ▶ [How To Build The ULTIMATE AI Second Brain (Obsidian + Claude Code)](https://www.youtube.com/watch?v=4l8MXYUqGaA) — KJ Rainey, 58:33 (EN)
- ▶ [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) — IBM Technology, 10:41 (EN)

---

[Главная](../../README.ru.md)
