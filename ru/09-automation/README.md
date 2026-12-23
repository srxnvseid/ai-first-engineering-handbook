[Azərbaycanca](../../az/09-automation/README.md) · [English](../../en/09-automation/README.md) · **Русский**

# Автоматизация: n8n, Zapier и другие

> Связать программы так, чтобы повторяющаяся работа делалась сама.

![Поток автоматизации](../../assets/automation-flow.ru.svg)

**Инструкции:** [n8n: установка и 7 рецептов](n8n.md) · [Zapier: настройка и 6 рецептов](zapier.md)

## Четыре слова

- **Trigger:** событие, которое запускает поток (новое письмо, 09:00, форма).
- **Action:** действие (записать в таблицу, отправить сообщение).
- **Webhook:** адрес, который вызывает другая программа.
- **Credential:** ключ к сервису, хранится отдельно от потока.

## Что выбрать?

| | n8n | Zapier | Make | Activepieces | Код |
| --- | --- | --- | --- | --- | --- |
| Кому | Техническим, большой объём | Без кода, нужно быстро | Визуально, средне | Открытая альтернатива | Основная часть продукта |
| Бесплатно | На своём сервере | 100 задач/мес, 2 шага | см. сайт | На своём сервере | – |
| Платно | €20/мес (за год): 2 500 запусков | $19,99/мес (за год): 750 задач | см. сайт | см. сайт | сервер |
| Что считают | Весь поток = 1 запуск | Каждое действие = 1 задача | Операции | – | – |

**Где видна разница:** 100 заказов в день по 5 действий. В n8n это 3 000 запусков в месяц, в Zapier — 15 000 задач.

**Когда писать код:** если поток и есть ваш продукт (оплата, запись), делайте его в коде с [очередью](../01-system-design/03-messaging-and-async/message-queues.md). n8n и Zapier отлично подходят для внутренней работы.

## Что автоматизировать?

Неделю записывайте повторяющуюся работу. Посчитайте **минуты × раз в месяц**. Начните с первой, что занимает больше 60 минут в месяц и имеет ясные правила.

## 6 правил надёжного потока

- [ ] При ошибке вам приходит сообщение (error workflow).
- [ ] Если событие пришло дважды, работа делается один раз. → [Идемпотентность](../01-system-design/02-reliability-and-resilience/idempotency.md)
- [ ] Ответ ИИ имеет фиксированную форму и проверяется. → [Структурированный ответ](../03-ai-systems/structured-output.md)
- [ ] Первый месяц сообщения клиентам одобряет человек.
- [ ] Webhook защищён секретным заголовком.
- [ ] Поток выгружен и хранится в git.

## Постройте поток с ИИ

```text
I want to automate: [what happens now, step by step, how often, how many minutes].
Tools I already use: [list]. Budget: [per month].
1. Say honestly if this is worth automating and which tool fits: n8n, Zapier or code.
2. Design the flow as a table: step, app, action, input fields, what to do on error.
3. Show where a person must approve and where the same event could run twice.
4. Give me 5 test cases, including empty and wrong data. Reply in Russian.
```

- ▶ [ПОЛНЫЙ ГАЙД на n8n. ИИ агенты и автоматизации (5+ часовой курс) (Без кода)](https://www.youtube.com/watch?v=tUufFo-JTZQ) — Владимир Карпухин, 5:21:33 (RU)
- ▶ [n8n Tutorial – Zero to Hero Course](https://www.youtube.com/watch?v=UIf-SlmMays) — freeCodeCamp.org, 3:35:08 (EN)
- ▶ [Zapier AI Tutorial for Beginners: Automation Made Simple 🟧](https://www.youtube.com/watch?v=JtdUgJGI_Oo) — Kevin Stratvert, 19:43 (EN)

---

[Главная](../../README.ru.md)
