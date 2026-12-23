[Azərbaycanca](../../az/04-services/README.md) · [English](../../en/04-services/README.md) · **Русский**

# Сервисы и цены

> Какой сервис для чего брать, сколько бесплатно и сколько это стоит в месяц и в год.

**Цены проверены на официальных страницах: 23 декабря 2026.** Цены быстро меняются. Перед оплатой откройте ссылку и проверьте снова.

![Набор по бюджету](../../assets/stack-by-budget.ru.svg)

## Выберите по задаче

| Мне нужно | Начните с | Страница |
| --- | --- | --- |
| Разместить сайт | Cloudflare Pages / Workers | [Хостинг](hosting.md) |
| Бесплатный адрес (домен) | `pages.dev`, `is-a.dev` | [Бесплатные домены](free-domains.md) |
| База, вход, файлы | Supabase | [Базы и файлы](databases-and-storage.md) |
| Почта, SMS, WhatsApp | Resend, 1sms.az | [Сообщения](email-sms-whatsapp.md) |
| Вход и оплата | Supabase Auth, Epoint | [Вход и оплата](auth-and-payments.md) |
| Ошибки и аналитика | Sentry, PostHog | [Наблюдение](monitoring-and-analytics.md) |
| ИИ-модель | Claude, Gemini, OpenRouter | [ИИ-платформы](ai-platforms.md) |
| Данные с сайтов, браузер | Firecrawl, Browserbase | [Веб-данные](web-data-and-browsers.md) |
| Видеозвонки, трансляции, чат | LiveKit, Stream | [Видео и чат](video-calls-and-streaming.md) |

## Пошаговые инструкции

1. [Разместить сайт на Cloudflare и подключить домен](deploy-cloudflare.md)
2. [Подключить домен к Vercel, Netlify, GitHub Pages](connect-domain.md)
3. [Хранить файлы в Cloudflare R2](cloudflare-r2.md)
4. [Открыть демо на Hugging Face](huggingface-space.md)
5. [Начать с OpenRouter](openrouter.md)

## Всё в одной таблице

Последнее обновление = дата последнего выпуска официального JavaScript-пакета (SDK или CLI). Если нет особой годовой цены, в столбце «год» сумма за 12 месяцев.

| Сервис | Для чего | Бесплатно | Месяц | Год | Обновление |
| --- | --- | --- | --- | --- | --- |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/) | хостинг, API | 100 000 запросов/день | $5 | $60 | 2026-12-22 |
| [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) | файлы | 10 ГБ, отдача бесплатно | $0.015/GB ¹ | – | 2026-12-22 |
| [Vercel](https://vercel.com/pricing) | хостинг | Hobby, личное | $20 | $240 | 2026-12-22 |
| [Netlify](https://www.netlify.com/pricing/) | хостинг | 300 кредитов | $9 / $20 | $108 / $240 | 2026-12-21 |
| [Railway](https://railway.com/pricing) | серверы, базы | $5 на 30 дней | $5 / $20 | $60 / $240 | 2026-12-19 |
| [Render](https://render.com/pricing) | серверы, базы | сервер 512 МБ (засыпает) | $7+ | $84+ | – |
| [Supabase](https://supabase.com/pricing) | база, вход, файлы | база 500 МБ, 50 000 польз. | $25 | $300 | 2026-12-21 |
| [Neon](https://neon.com/pricing) | Postgres | 100 проектов, 1 ГБ | по факту | – | 2026-11-27 |
| [Firebase](https://firebase.google.com/pricing) | база, push | 50 000 чтений/день | по факту | – | 2026-12-14 |
| [Convex](https://www.convex.dev/pricing) | живая база | 1 млн вызовов, 0,5 ГБ | $25/чел. | $300 | 2026-12-17 |
| [InsForge](https://insforge.dev) ² | бэкенд | закрывается | – | – | 2026-07-31 |
| [Upstash Redis](https://upstash.com/pricing/redis) | кэш, лимиты | 500 000 команд/мес | $0.20/100K | – | 2026-11-24 |
| [Resend](https://resend.com/pricing) | почта | 3 000/мес, 100/день | $20 (50K) | $240 | 2026-12-23 |
| [Brevo](https://www.brevo.com/pricing/) | email-маркетинг | 300/день | $9 | $97 | 2026-12-21 |
| [Postmark](https://postmarkapp.com/pricing) | почта | 100/мес | $15 (10K) | $180 | 2026-11-10 |
| [Amazon SES](https://aws.amazon.com/ses/pricing/) | много почты | – | $0.10–0.16/1K | – | 2026-12-22 |
| [1sms.az](https://1sms.az) | SMS по Азербайджану | – | 100 SMS 9,90 AZN | – | – |
| [Twilio](https://www.twilio.com/en-us/sms/pricing/az) | SMS по миру | проба | $0,411/SMS в Азербайджан | – | 2026-12-16 |
| [WhatsApp API](https://developers.facebook.com/docs/whatsapp/pricing) | бизнес-сообщения | 1 000 сервисных/мес | за сообщение | – | – |
| [Sentry](https://sentry.io/pricing/) | ошибки | 5 000 ошибок/мес | $29 | $348 | 2026-12-21 |
| [PostHog](https://posthog.com/pricing) | аналитика | 1 млн событий, 5 000 записей | по факту | – | 2026-12-23 |
| [Axiom](https://axiom.co/pricing) | логи | 500 ГБ/мес | $25 | $300 | 2026-08-04 |
| [Langfuse](https://langfuse.com/pricing) | трассировка ИИ | 50 000 ед./мес | $29 | $348 | 2026-09-15 |
| [Sightengine](https://sightengine.com/pricing) | проверка картинок | 2 000/мес | $29 (10K) | $348 | 2018-05-28 ³ |
| [Browserbase](https://www.browserbase.com/pricing) | облачный браузер | 3 сессии сразу | $20 / $99 | $240 / $1,188 | 2026-12-11 |
| [Firecrawl](https://www.firecrawl.dev/pricing) | сайт → Markdown | 1 000 кредитов/мес | $16 ⁴ | $190 | 2026-12-17 |
| [Maxun](https://www.maxun.dev) | роботы без кода | на своём сервере | $19 | $228 | 2026-12-13 |
| [Apify](https://apify.com/pricing) | готовые скраперы | $5/мес | $19 | $228 | 2026-12-03 |
| [Stream Chat](https://getstream.io/chat/pricing/) | чат | 1 000 MAU | $499 | $4,788 | 2026-12-22 |
| [Stream Video](https://getstream.io/video/pricing/) | видеозвонки | $100 в месяц | по факту | – | 2026-12-18 |
| [LiveKit](https://livekit.com/pricing) | видео, голос. агенты | план Build | $50 / $500 | $600 / $6,000 | 2026-12-08 |
| [Daily](https://www.daily.co/pricing/) | видеозвонки | 10 000 минут | $0,004/мин | – | 2026-12-16 |
| [Agora](https://www.agora.io/en/pricing/) | звонки, эфир | 10 000 минут | от $0,59/1 000 мин | – | 2026-11-16 |
| [Mux](https://www.mux.com/pricing) | видеохостинг | 100 000 минут просмотра | $20 | $240 | 2026-12-07 |
| [Clerk](https://clerk.com/pricing) | вход | 50 000 польз. | $25 | $240 | 2026-12-18 |
| [Stripe](https://stripe.com/pricing) ⁵ | оплата | – | 2.9% + 30¢ | – | 2026-12-17 |
| [Polar](https://polar.sh) | продажа ПО | – | 5% + 50¢ | – | 2026-12-18 |
| [Paddle](https://www.paddle.com/pricing) | продажа ПО | – | 5% + 50¢ | – | 2026-12-01 |
| [Inngest](https://www.inngest.com/pricing) | фоновые задачи | 50 000 запусков | $99 | $1,188 | 2026-12-18 |
| [Trigger.dev](https://trigger.dev/pricing) | фоновые задачи | $5/мес | $10 / $50 | $120 / $600 | 2026-12-18 |
| [Pinecone](https://www.pinecone.io/pricing/) | векторная база | Starter | $20 / $50+ | $240 / $600+ | 2026-12-18 |
| [Qdrant](https://qdrant.tech/pricing/) | векторная база | 1 ГБ RAM | по размеру | – | 2026-12-21 |
| [n8n](https://n8n.io/pricing/) | автоматизация | на своём сервере | €20 ⁴ | €240 | 2026-12-23 |
| [Zapier](https://zapier.com/pricing) | автоматизация | 100 задач/мес | $19.99 ⁴ | $240 | 2026-12-10 |
| [ElevenLabs](https://elevenlabs.io/pricing) | голос | 10 000 кредитов/мес | $6 / $22 | $72 / $264 | 2026-12-22 |

**Примечания.** ¹ Хранение в R2 станет $0,0185/ГБ с 1 января 2027 для новых клиентов и с 15 марта 2027 для текущих. ² Хостинг InsForge **закрывается 31 марта 2027**; открытый код можно держать на своём сервере. Для нового проекта не выбирайте. ³ JavaScript-пакет Sightengine не обновлялся с 2018 года; вызывайте REST API напрямую. ⁴ Это цена за месяц при оплате за год; помесячно дороже. ⁵ Stripe недоступен компаниям, зарегистрированным в Азербайджане; см. [местные варианты](auth-and-payments.md).

## Готовые наборы по бюджету

| Этап | Набор | Месяц | Год |
| --- | --- | --- | --- |
| Идея, первые 100 человек | Cloudflare Pages + Supabase Free + Resend Free + Sentry Free + PostHog Free | $0 | $0 + домен |
| Первые клиенты | + Cloudflare Workers $5 + Supabase Pro $25 | $30 | $360 |
| Растущий продукт | + Vercel Pro $20 + Resend $20 + Sentry $29 | $99 | $1,188 |
| С ИИ-функцией | + модель: 10 000 вопросов в месяц ≈ $5–220 + Langfuse Free | $105–320 | $1,260–3,840 |

Строка ИИ зависит от модели: при 3 000 входных и 500 выходных токенов на вопрос маленькая модель стоит около $5, средняя $110, сильная $220. Способ расчёта — в уроке [Расчёт мощности](../02-architecture/capacity-planning.md).

## 5 правил, чтобы не терять деньги

1. Сразу после открытия аккаунта поставьте предел расходов и оповещение.
2. Добавляйте карту, только когда нужно.
3. Бесплатный план может остановиться: проект Supabase Free приостанавливают после недели простоя.
4. Заранее проверьте, что данные можно выгрузить.
5. Раз в месяц читайте счёт и отключайте ненужное.

---

[Главная](../../README.ru.md)
