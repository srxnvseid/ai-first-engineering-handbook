[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/production-incidents.md) · [English](../../../en/01-system-design/07-observability-and-operations/production-incidents.md) · **Русский**

# Инциденты в рабочей среде (Production incidents)

> Кто, что и в каком порядке делает, когда живая система вредит пользователям.

## Простыми словами

При пожаре один спасает, другой звонит 112, третий предупреждает соседей. Если все носят вёдра, никто не позвонит.

## Как это работает

1. Определяют серьёзность: задело всех или нескольких?
2. Один руководит, один занимается техникой, один — сообщениями.
3. Первая цель — остановить вред: откатить, выключить, перейти на резерв.
4. Пользователям дают короткое обновление раз в 30 минут.

```mermaid
flowchart LR
A[Узнали] --> B[Роли] --> C[Остановить вред] --> D[Найти причину] --> E[Postmortem]
```

## Реальный сценарий

Сайт не открывается. Четверо одновременно меняют боевую систему, непонятно, чьё исправление помогло, и клиентам никто не пишет. В следующий раз с памяткой на страницу 45 минут хаоса превращаются в 12 минут работы.

## Когда это нужно

- **Нужно:** есть живые пользователи, даже если вы один
- **Пока не нужно:** ошибка в среде разработки.

## Где здесь ошибается ИИ

- Сначала ищет причину, хотя откат — 2 минуты.
- Предлагает непроверенный SQL на боевой базе.
- Принимает первую ошибку в логе за причину.

## Чек-лист

- [ ] План на страницу известен всем
- [ ] Страница статуса на отдельном сервисе
- [ ] Каждое изменение записано со временем

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Production incidents" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check that there is a severity scale, a contact list, a status page and rollback steps, and what was missing last time
2. PLAN (wait for my approval): write a one-page incident guide with roles, first ten minutes and message templates
3. TEST: run a 30-minute practice with an invented outage and note where people got stuck

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Настраиваем инцидент-менеджмент: от хаоса до автоматизации / Сергей Бухаров (Dodo Engineering)](https://www.youtube.com/watch?v=P0Abc1VyOeI) — HighLoad Channel, 33:38 (RU)
- ▶ [Incident Management in SRE Explained (Google SRE Book)](https://www.youtube.com/watch?v=NUmOZ3nnS7I) — Tech Tutorials with Piyush, 18:58 (EN)

**Связанные темы:** [Откат](../06-deployment-and-cicd/rollbacks.md) · [Дежурство](on-call.md) · [Постмортемы (разбор инцидента)](postmortems.md) · [Оповещения](alerting.md)

---

← [Наблюдаемость](observability.md) · [Наблюдаемость и эксплуатация](README.md) · [Дежурство](on-call.md) →
