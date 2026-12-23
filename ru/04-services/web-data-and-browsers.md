[Azərbaycanca](../../az/04-services/web-data-and-browsers.md) · [English](../../en/04-services/web-data-and-browsers.md) · **Русский**

# Веб-данные и облачные браузеры

> Превратить сайт в чистый текст для ИИ или дать ИИ управлять браузером.

| Инструмент | Что делает | Бесплатно | Платно |
| --- | --- | --- | --- |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Страница или сайт → Markdown, JSON | 1 000 кредитов/мес; открытый код | $16 (15 000), $83 (100 000), при оплате за год |
| [Crawl4AI](https://github.com/unclecode/crawl4ai) | То же на своём компьютере (Python) | открытый код | есть облако |
| [Maxun](https://github.com/getmaxun/maxun) | Показываете кликами, робот повторяет | открытый код | $19 |
| [Browserbase](https://www.browserbase.com) | Настоящие браузеры в облаке | 3 сессии сразу | $20 (100 часов), $99 (500 часов) |
| [Stagehand](https://github.com/browserbase/stagehand) | Библиотека: управлять браузером словами | открытый код | – |
| [Playwright](https://playwright.dev) | Точные скрипты и тесты | открытый код | – |
| [Apify](https://apify.com) | Магазин готовых скраперов | $5/мес | $19 |

## Пример: каждое утро проверять цену конкурента

```ts
// npm install firecrawl
import Firecrawl from "firecrawl";
const firecrawl = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY! });

const page = await firecrawl.scrape("https://example.com/product/42", { formats: ["markdown"] });
console.log(page.markdown);        // clean text: give it to a model with a schema (price, currency, in stock)
```

Затем достаньте цену через [структурированный ответ](../03-ai-systems/structured-output.md), запишите и сообщайте только об изменении. Без кода: [рецепты n8n](../09-automation/n8n.md).

## Правила

- [ ] Сначала ищите официальный API или RSS. Часто он есть и бесплатен.
- [ ] Прочитаны `robots.txt` и условия.
- [ ] Личные данные не собираются.
- [ ] Запросы редкие, результат кэшируется.
- [ ] Прочитанная страница — недоверенный текст: [prompt injection](../03-ai-systems/prompt-injection.md).

- ▶ [5 Things Your AI Agent Can't Do (Firecrawl Fixes ALL of Them)](https://www.youtube.com/watch?v=gLSk0B_b0i8) — Firecrawl, 5:42 (EN)
- ▶ [Playwright курс с нуля — Тестирование UI на JavaScript/TypeScript. Лучшая альтернатива Selenium!](https://www.youtube.com/watch?v=0lkpbQgfNJk) — Рокки, 2:11:59 (RU)
- ▶ [How we built Stagehand v3 – Deep Dive](https://www.youtube.com/watch?v=Hw0DauPXhnU) — Browserbase, 3:38 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
