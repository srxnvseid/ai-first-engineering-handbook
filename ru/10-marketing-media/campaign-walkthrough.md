[Azərbaycanca](../../az/10-marketing-media/campaign-walkthrough.md) · [English](../../en/10-marketing-media/campaign-walkthrough.md) · **Русский**

# Полная кампания: от чистого листа до публикации

> Пример: приложение записи для салонов Баку. Неделя, 1 главное видео, 6 коротких версий, 3 языка, около $30.

## 1. Бриф (30 минут)

```text
Act as a marketing strategist. Interview me with at most 8 questions, one at a time, then write a one-page brief:
audience (one real person), their problem in their own words, one promise, proof I really have,
one action to take, tone, words to avoid, and how we will measure success.
Do not invent numbers, reviews or customers. Mark missing proof as [NEED]. Reply in Russian.
```

Пример: «Лейла, 34, владелица салона с 3 мастерами. Проблема: 20 звонков в день, 5 неявок в неделю. Обещание: клиент записывается сам, напоминание уходит само. Действие: 14 дней бесплатно».

## 2. Идеи и сценарий (1 час)

```text
From this brief write 10 hooks for the first 2 seconds, each a different angle: pain, number, question, before/after, mistake.
I choose 3. For each write a 20-second script as a table: seconds, what is on screen, on-screen text (max 6 words), voice.
Spoken lines must sound like a person talking to a friend. No "innovative", "unique", "in today's world".
```

| Сек. | На экране | Текст | Голос |
| --- | --- | --- | --- |
| 0–3 | Телефон звонит без остановки | Опять звонок? | «20 звонков в день. А руки в краске». |
| 3–12 | В приложении выбирают время | Записываются сами | «Клиент записался сам, напоминание ушло само». |
| 12–20 | Полный календарь, логотип | 14 дней бесплатно | «Попробуй 14 дней бесплатно». |

## 3. Голос (15 минут)

Выберите один голос в ElevenLabs и запишите три языка. Сначала голос, а видео подгоняйте под его длину, не наоборот. → [Голос и музыка](voice-and-music.md)

## 4. Видео (полдня)

```text
Using /hyperframes, build a 20-second vertical video (1080x1920) from script.md and voice-az.mp3.
Colours and fonts from DESIGN.md. Real app screenshots are in assets/, do not redraw the interface.
Put all text in one strings file so I can make Russian and English versions. Captions stay inside the safe area.
Render a low-quality preview first and show me frames at 0, 3, 8, 15 and 20 seconds before the final render.
```

→ [Моушн-видео](motion-video.md)

## 5. Версии (1 час)

Меняйте **только одно** за раз: 3 начала × 2 призыва = 6 версий. Называйте `hook-pain_cta-free_az.mp4`, чтобы читать результаты.

## 6. Публикация (30 минут)

| Где | Формат | Заметка |
| --- | --- | --- |
| Instagram Reels, TikTok, YouTube Shorts | 9:16, 15–30 сек. | Движение и текст в первые 2 секунды |
| Лента Facebook | 4:5 | Понятно без звука |
| Сайт | 16:9, < 5 MB | Автовидео без звука |

Планируйте через Postiz или [n8n](../09-automation/n8n.md). Добавляйте к ссылкам `?utm_source=instagram&utm_campaign=salon_jan&utm_content=hook-pain`.

## 7. Измерьте и повторите

| Показатель | О чём говорит | Если плохо |
| --- | --- | --- |
| Просмотр 3 секунд | Работает ли начало | Новое начало |
| Среднее время | Интересна ли история | Сократите середину |
| Доля кликов | Понятно ли обещание | Смените призыв |
| Регистрации | Совпадает ли страница с обещанием | Сделайте фразу из видео заголовком |

Примерно после 1 000 просмотров остановите слабые версии и используйте лучшее начало в 3 новых.

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
