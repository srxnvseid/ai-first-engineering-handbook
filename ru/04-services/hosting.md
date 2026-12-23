[Azərbaycanca](../../az/04-services/hosting.md) · [English](../../en/04-services/hosting.md) · **Русский**

# Хостинг: где разместить сайт

> Место, где ваш код живёт в интернете.

## Простой выбор

```mermaid
flowchart TB
  A{ Сайт — постоянные файлы? } -->|да| B[Cloudflare Pages]
  A -->|нет| C{ Next.js? }
  C -->|да| D[Vercel или Cloudflare Workers]
  C -->|нет| E{ Нужен постоянный сервер? }
  E -->|да| F[Railway, Render, Hetzner + Coolify]
  E -->|нет| D
```

| Платформа | Сильная сторона | Бесплатный план | Внимание |
| --- | --- | --- | --- |
| [Cloudflare Pages](https://pages.cloudflare.com) | Статические сайты, трафик без лимита | 500 сборок в месяц, 100 доменов на проект | Файл до 25 МБ, 20 000 файлов |
| [Cloudflare Workers](https://workers.cloudflare.com) | API, быстро по всему миру | 100 000 запросов в день, 10 мс CPU | Не полный Node.js, часть пакетов не работает |
| [Vercel](https://vercel.com) | Удобнее всего для Next.js | 100 ГБ трафика, 1 млн функций | План Hobby — для личного некоммерческого использования |
| [Netlify](https://www.netlify.com) | Простые сайты, формы | 300 кредитов в месяц | Кредиты закончатся — сайт может остановиться |
| [GitHub Pages](https://pages.github.com) | Документация, портфолио | Сайт 1 ГБ, 100 ГБ в месяц | Нельзя для интернет-магазинов |
| [Railway](https://railway.com) | Сервер, бот и база вместе | Проба 30 дней, $5 | Платите за время работы |
| [Render](https://render.com) | Простые серверы и cron | 512 МБ, засыпает без нагрузки | Первый запрос медленный |
| [Fly.io](https://fly.io) | Маленькие серверы рядом с людьми | – | Самый маленький сервер $2,19 в месяц |
| [Hetzner](https://www.hetzner.com/cloud) | Дешёвый и мощный VPS | – | От €5,49/мес без НДС; безопасность на вас |

## Свой «Vercel»

[Coolify](https://github.com/coollabsio/coolify) и [Dokploy](https://github.com/Dokploy/dokploy) — панели с открытым кодом: ставите на VPS, и каждый push в GitHub публикуется. Несколько проектов можно держать примерно за €6 в месяц. Взамен обновления, бэкапы и безопасность — ваша работа.

## 5 вопросов перед выбором

- [ ] Где мои пользователи и какой регион ближе?
- [ ] Он в одном регионе с базой?
- [ ] Каким будет счёт при трафике в 10 раз больше?
- [ ] Есть откат одной кнопкой?
- [ ] Можно поставить предел расходов?

**Дальше:** [Разместить на Cloudflare](deploy-cloudflare.md) · [Стратегии выкладки](../01-system-design/06-deployment-and-cicd/README.md)

- ▶ [Deploying Next.js to Vercel](https://www.youtube.com/watch?v=AiiGjB2AxqA) — Vercel, 6:22 (EN)
- ▶ [How To Deploy your website for FREE with Cloudflare Pages and use custom domain with Namecheap](https://www.youtube.com/watch?v=aRYt02Mgy90) — Project Brackets, 5:03 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
