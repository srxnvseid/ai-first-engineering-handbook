[Azərbaycanca](../../az/12-open-source/choose-a-repo.md) · [English](../../en/12-open-source/choose-a-repo.md) · **Русский**

# Как выбрать открытый репозиторий

> 10 минут проверки берегут от зависимости на годы.

| Проверьте | Хорошо | Плохо |
| --- | --- | --- |
| Последний релиз | за 6 месяцев | старше года или архив |
| Лицензия | MIT, Apache-2.0, BSD | нет, AGPL (для закрытого продукта), «только личное» |
| Ответы | Отвечают на issues за неделю | сотни без ответа |
| Кто ведёт | несколько человек или компания | один человек, год молчит |
| Установка | ясная, без скриптов | неизвестный скрипт требует прав админа |
| Выход | данные выгружаются | свой формат |

## Промпт для проверки

```text
Evaluate this repository for my project: [link]. My use: [what, commercial or not, team size].
Check from the repo itself: last release, open and closed issues in 90 days, number of active maintainers, licence and
what it forbids, install scripts, permissions it asks for, known vulnerabilities, and how I would leave it later.
Name two alternatives. Finish with: use it, use it with limits, or avoid it, and the one fact that decided it.
Reply in Russian.
```

## Лицензии с одного взгляда

- **MIT, Apache-2.0, BSD:** свободно в коммерции, сохраняйте авторство.
- **GPL:** если распространяете программу, откройте и свой код.
- **AGPL:** то же, даже если она только работает на вашем сервере.
- **BSL, FSL, Sustainable Use:** для своей работы можно, продавать как конкурирующий сервис нельзя.
- **Нет лицензии:** все права у автора, не используйте.

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
