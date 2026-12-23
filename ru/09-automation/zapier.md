[Azərbaycanca](../../az/09-automation/zapier.md) · [English](../../en/09-automation/zapier.md) · **Русский**

# Zapier: настройка и 6 рецептов

> Соединить две программы за 5 минут без кода и сервера.

**Планы (23 декабря 2026).** Free: 100 задач в месяц, Zap из 2 шагов. Professional: от $19,99 в месяц при оплате за год, 750 задач, много шагов и webhook. Team: от $69 в месяц.

## Первый Zap

1. [zapier.com](https://zapier.com) → **Create → Zaps**.
2. **Trigger:** Google Forms → *New Form Response* → подключите аккаунт, выберите форму, проверьте.
3. **Action:** Gmail → *Send Email* → в «To» подставьте почту из формы.
4. Проверьте → **Publish**.

## Рецепты

| # | Что делает | Trigger | Действия | Задач |
| --- | --- | --- | --- | --- |
| 1 | Не терять клиентов из рекламы | Facebook Lead Ads: *New Lead* | Google Sheets → письмо-ответ → сообщение команде | 3 |
| 2 | Подготовка к встрече | Google Calendar: *Event Start* (за 30 мин) | AI: резюме заметок о госте → сообщение себе | 2 |
| 3 | Счета в одной папке | Gmail: *New Attachment* (метка: счёт) | Google Drive: *Upload File* → Sheets | 2 |
| 4 | Из блога в соцсети | RSS: *New Item* | AI: 3 варианта текста → Buffer: черновик | 2 |
| 5 | Быстрый ответ на плохой отзыв | Google Business Profile: *New Review* | Filter: звёзд ≤ 3 → AI: черновик ответа → менеджеру | 2 |
| 6 | Со своего сайта в Zapier | Webhooks: *Catch Hook* | что угодно | 1+ |

Шаги Filter и Formatter обычно не считаются задачами: ставьте их первыми, чтобы лишняя работа не начиналась.

### Код для рецепта 6

```ts
// Call it from your server, not the browser: anyone who sees the address can use it
await fetch(process.env.ZAPIER_HOOK_URL!, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ event: "order_paid", order_id: order.id, amount: order.total }),   // no personal data you do not need
});
```

## Из ИИ-агента

**Zapier MCP** позволяет Claude, ChatGPT, Cursor и другим действовать в тысячах программ. Включайте только нужные действия: «Gmail: создать черновик» — да, «Gmail: отправить» — только с подтверждением.

## Когда уходить с Zapier?

Когда счёт больше $50 в месяц или нужны циклы, сложные условия и много данных, смотрите [n8n](n8n.md). Переносите по одному потоку и неделю держите оба, но сообщения пусть шлёт только один.

- ▶ [Zapier AI Tutorial for Beginners: Automation Made Simple 🟧](https://www.youtube.com/watch?v=JtdUgJGI_Oo) — Kevin Stratvert, 19:43 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
