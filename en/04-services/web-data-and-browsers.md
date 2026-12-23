[Azərbaycanca](../../az/04-services/web-data-and-browsers.md) · **English** · [Русский](../../ru/04-services/web-data-and-browsers.md)

# Web data and cloud browsers

> Turn a site into clean text for AI, or let AI drive a browser.

| Tool | What it does | Free | Paid |
| --- | --- | --- | --- |
| [Firecrawl](https://github.com/firecrawl/firecrawl) | Page or whole site → Markdown, JSON | 1,000 credits/mo; open source | $16 (15,000), $83 (100,000), billed yearly |
| [Crawl4AI](https://github.com/unclecode/crawl4ai) | The same on your own computer (Python) | open source | cloud available |
| [Maxun](https://github.com/getmaxun/maxun) | You show by clicking, a robot repeats | open source | $19 |
| [Browserbase](https://www.browserbase.com) | Real browsers in the cloud | 3 sessions at once | $20 (100 hours), $99 (500 hours) |
| [Stagehand](https://github.com/browserbase/stagehand) | Library to drive a browser in plain words | open source | – |
| [Playwright](https://playwright.dev) | Exact scripts and tests | open source | – |
| [Apify](https://apify.com) | A store of ready scrapers | $5/mo | $19 |

## Example: check a competitor's price every morning

```ts
// npm install firecrawl
import Firecrawl from "firecrawl";
const firecrawl = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY! });

const page = await firecrawl.scrape("https://example.com/product/42", { formats: ["markdown"] });
console.log(page.markdown);        // clean text: give it to a model with a schema (price, currency, in stock)
```

Then take the price with [structured output](../03-ai-systems/structured-output.md), save it and send an alert only when it changes. Without code: [n8n recipes](../09-automation/n8n.md).

## Rules

- [ ] Look for an official API or RSS first. It often exists and is free.
- [ ] `robots.txt` and the terms were read.
- [ ] No personal data is collected.
- [ ] Requests are slow and results are cached.
- [ ] A page you read is untrusted text: [prompt injection](../03-ai-systems/prompt-injection.md).

- ▶ [5 Things Your AI Agent Can't Do (Firecrawl Fixes ALL of Them)](https://www.youtube.com/watch?v=gLSk0B_b0i8) — Firecrawl, 5:42 (EN)
- ▶ [How we built Stagehand v3 – Deep Dive](https://www.youtube.com/watch?v=Hw0DauPXhnU) — Browserbase, 3:38 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
