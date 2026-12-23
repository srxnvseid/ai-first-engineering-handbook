[Azərbaycanca](../../../az/01-system-design/07-observability-and-operations/on-call.md) · [English](../../../en/01-system-design/07-observability-and-operations/on-call.md) · **Русский**

# Дежурство (On-call)

> Заранее знать, кто отвечает, если в это время что-то сломается.

## Простыми словами

Ночная аптека: на двери написано, какая открыта. Не все не спят каждую ночь, но кто-то есть всегда.

## Как это работает

1. Есть график, обычно по неделям.
2. Если дежурный не ответил за 15 минут, оповещение уходит второму.
3. У каждого оповещения есть короткая инструкция (runbook).
4. В конце недели заметки передают следующему.

## Реальный сценарий

Из двух основателей сервер знает только один. 5 месяцев у него нет свободного вечера, он выгорает. На каждую проблему пишут инструкцию из 6 шагов, и второй входит в график. По ней он решает 80% случаев.

## Когда это нужно

- **Нужно:** люди полагаются на сервис и в нерабочее время
- **Пока не нужно:** ночная остановка не вредит: смотрите утром и честно напишите об этом.

## Где здесь ошибается ИИ

- Превращает каждую ошибку в ночной звонок.
- В runbook пишет «исследуйте проблему» вместо точной команды.
- Не даёт дежурному доступ.

## Чек-лист

- [ ] Дежурят минимум двое
- [ ] У каждого оповещения есть инструкция
- [ ] Есть правило отдыха после ночного вызова

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "On-call" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure pages per week, night pages, time to answer and pages with no action, and check whether one person carries most of them
2. PLAN (wait for my approval): propose a rotation, a second contact, a handover note and rest rules
3. TEST: send a test page at an agreed time and check that it is answered, and escalated when it is not

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Дежурство / Небинарный DevOps / Высокоэффективный гуманный on-call / Ян Ашенкампф (Газпромбанк)](https://www.youtube.com/watch?v=9-y90V6xuho) — HighLoad Channel, 38:12 (RU)
- ▶ [On Call in Software Engineering - Explained – Rohan Prasad](https://www.youtube.com/watch?v=Lm-ijklvD0Y) — Rohan Prasad, 9:45 (EN)

**Связанные темы:** [Оповещения](alerting.md) · [Инциденты в рабочей среде](production-incidents.md) · [Постмортемы (разбор инцидента)](postmortems.md)

---

← [Инциденты в рабочей среде](production-incidents.md) · [Наблюдаемость и эксплуатация](README.md) · [Постмортемы (разбор инцидента)](postmortems.md) →
