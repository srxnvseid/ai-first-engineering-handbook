[Azərbaycanca](../../az/04-services/deploy-cloudflare.md) · [English](../../en/04-services/deploy-cloudflare.md) · **Русский**

# Разместить сайт на Cloudflare и подключить домен

> Результат: бесплатный сайт с HTTPS и своим адресом за 15 минут.

**Понадобится:** аккаунт Cloudflare (бесплатный), аккаунт GitHub, ваш код. Домен по желанию.

## Способ А: через GitHub (рекомендуется)

1. Загрузите код на GitHub.
2. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → вариант импорта Git-репозитория.
3. Выберите репозиторий и укажите команду сборки:

| Проект | Команда | Папка |
| --- | --- | --- |
| Простой HTML | – | `/` |
| Vite (React, Vue) | `npm run build` | `dist` |
| Astro | `npm run build` | `dist` |
| Next.js (статический `output: "export"`) | `npm run build` | `out` |

4. **Deploy** — и вы получите адрес: `my-site.pages.dev`.
5. Теперь каждый `git push` обновляет сайт, а у каждого pull request своя ссылка для просмотра.

## Способ Б: из терминала

```powershell
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name my-site
```

Для Next.js с серверным кодом (API, SSR) выбирайте **Workers**, а не Pages, и следуйте официальной [инструкции по Next.js](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/).

## Подключите свой домен

1. Купите домен: `.az` — у аккредитованного регистратора, `.com` — у любого (в том числе Cloudflare Registrar).
2. Cloudflare → **Add a domain** → введите домен → выберите план Free.
3. Cloudflare выдаст два сервера имён (nameserver). Замените ими старые там, где куплен домен.
4. Подождите от нескольких минут до нескольких часов: статус станет **Active**.
5. **Workers & Pages** → ваш проект → **Custom domains** → **Set up a domain** → `example.az`, затем `www.example.az`.
6. Запись DNS и сертификат HTTPS создадутся сами.

> **Если есть почта, осторожно.** До смены серверов имён перенесите в Cloudflare старые записи `MX` и `TXT`, иначе почта остановится.

## Если не работает

| Вы видите | Причина | Решение |
| --- | --- | --- |
| 404 | Неверная папка сборки | Проверьте папку: `dist`, `out`, `build` |
| `Too many redirects` | Режим SSL «Flexible» | SSL/TLS → **Full (strict)** |
| Виден старый сайт | Кэш DNS | `ipconfig /flushdns`, проверьте в другой сети |
| Сборка не проходит | Версия Node или переменные | Settings → Environment variables: `NODE_VERSION=24` |

## Дайте это ИИ

```text
Prepare this project for Cloudflare. First read package.json and tell me: is it static or does it need server code?
Then give me the exact build command, output folder, environment variables I must add by hand (names only, no values),
and one thing that could break. Do not deploy and do not change DNS. Reply in Russian.
```

- ▶ [How To Deploy your website for FREE with Cloudflare Pages and use custom domain with Namecheap](https://www.youtube.com/watch?v=aRYt02Mgy90) — Project Brackets, 5:03 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
