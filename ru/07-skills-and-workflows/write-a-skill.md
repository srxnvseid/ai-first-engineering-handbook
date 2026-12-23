[Azərbaycanca](../../az/07-skills-and-workflows/write-a-skill.md) · [English](../../en/07-skills-and-workflows/write-a-skill.md) · **Русский**

# Напишите свой навык

> Если вы трижды написали одно и то же объяснение, пора сделать из него файл.

## Структура

```text
.agents/skills/price-check/       (для Claude Code: .claude/skills/price-check/)
├─ SKILL.md            имя, описание, шаги
├─ references/         длинные материалы, читаются по необходимости
└─ scripts/            то, что должно выполняться одинаково
```

## Пример

```markdown
---
name: price-check
description: Checks the current price and free limits of a cloud service on its official page. Use when the user
  asks what a service costs, compares services, or adds a new paid dependency.
---

# Price check

1. Open the official pricing page. Never use memory or a blog post.
2. Record: free limit, first paid plan (month and year), what is billed by usage, the date you looked.
3. Calculate the monthly cost for the user's numbers. If they gave none, ask for users per month.
4. Check the last release of the service's SDK and whether a shutdown was announced.

## Output
One table row per service, then one sentence of advice. Mark anything you could not confirm.

## Common mistakes
- Yearly price shown as monthly. Look for "billed annually".
- "Unlimited" with a fair use limit in the small print.
```

## 6 правил хорошего навыка

1. **Описание — самая важная строка.** Напишите, что делает и **когда** применять: агент выбирает только по нему.
2. Не пишите того, что модель знает и так. Только ваше правило, ваш путь, ваши ловушки.
3. Держите до 500 строк, длинное — в `references/`.
4. Пишите причину: «...потому что старые клиенты ещё на v1».
5. Скрипт — для точной работы, текст — для суждений.
6. Без секретов, личных путей и данных клиентов: файлом могут поделиться.

## Проверьте

- [ ] Задайте 5 реальных вопросов, не называя навык: срабатывает ли он?
- [ ] Задайте 5 неподходящих: молчит ли он?
- [ ] Сравните результат с навыком и без. Нет разницы — удалите.

Из чек-листа любого урока можно сделать навык: [Обучите ИИ](../00-start-here/train-your-ai.md).

- ▶ [7 Скиллов для Claude — настолько мощных, что кажутся «НЕЧЕСТНЫМИ» (Они Взорвут Вашу Продуктивность)](https://www.youtube.com/watch?v=3pOIOcYMt6o) — Артём Воронков, 8:43 (RU)
- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
