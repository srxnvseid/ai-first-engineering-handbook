**Azərbaycanca** · [English](../../en/04-services/web-data-and-browsers.md) · [Русский](../../ru/04-services/web-data-and-browsers.md)

# Veb məlumat və bulud brauzerləri

> Saytdan məlumatı AI üçün təmiz mətnə çevirmək və ya brauzeri AI-a idarə etdirmək.

| Alət | Nə edir | Pulsuz | Ödənişli |
| --- | --- | --- | --- |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Səhifə və ya bütün sayt → Markdown, JSON | 1 000 kredit/ay; açıq kod | $16 (15 000), $83 (100 000), illik ödənişlə |
| [Crawl4AI](https://github.com/unclecode/crawl4ai) | Eyni iş, öz kompüterinizdə (Python) | açıq kod | bulud xidməti var |
| [Maxun](https://github.com/getmaxun/maxun) | Kliklə göstərirsiniz, robot təkrarlayır | açıq kod | $19 |
| [Browserbase](https://www.browserbase.com) | Buludda həqiqi brauzerlər | 3 paralel sessiya | $20 (100 saat), $99 (500 saat) |
| [Stagehand](https://github.com/browserbase/stagehand) | Brauzeri adi dildə idarə edən kitabxana | açıq kod | – |
| [Playwright](https://playwright.dev) | Dəqiq skriptlər və testlər | açıq kod | – |
| [Apify](https://apify.com) | Hazır skraper mağazası | $5/ay | $19 |

## Nümunə: rəqibin qiymətini hər səhər yoxla

```ts
// npm install firecrawl
import Firecrawl from "firecrawl";
const firecrawl = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY! });

const page = await firecrawl.scrape("https://example.com/product/42", { formats: ["markdown"] });
console.log(page.markdown);        // clean text: give it to a model with a schema (price, currency, in stock)
```

Sonra [strukturlu cavab](../03-ai-systems/structured-output.md) ilə qiyməti çıxarın, bazaya yazın və yalnız dəyişəndə bildiriş göndərin. Kodsuz variant: [n8n reseptləri](../09-automation/n8n.md).

## Qaydalar

- [ ] Əvvəl rəsmi API və ya RSS axtarın. Çox vaxt var və pulsuzdur.
- [ ] `robots.txt` və istifadə şərtləri oxunub.
- [ ] Şəxsi məlumat yığılmır.
- [ ] Sorğular yavaşdır, nəticə keşlənir.
- [ ] Oxunan səhifə etibarsız mətn sayılır: [prompt injection](../03-ai-systems/prompt-injection.md).

- ▶ [5 Things Your AI Agent Can't Do (Firecrawl Fixes ALL of Them)](https://www.youtube.com/watch?v=gLSk0B_b0i8) — Firecrawl, 5:42 (EN)
- ▶ [How we built Stagehand v3 – Deep Dive](https://www.youtube.com/watch?v=Hw0DauPXhnU) — Browserbase, 3:38 (EN)
- ▶ [Playwright курс с нуля — Тестирование UI на JavaScript/TypeScript. Лучшая альтернатива Selenium!](https://www.youtube.com/watch?v=0lkpbQgfNJk) — Рокки, 2:11:59 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
