[Azərbaycanca](../../az/04-services/hosting.md) · **English** · [Русский](../../ru/04-services/hosting.md)

# Hosting: where to put your site

> The place where your code lives on the internet.

## A simple choice

```mermaid
flowchart TB
  A{ Is the site fixed files? } -->|yes| B[Cloudflare Pages]
  A -->|no| C{ Next.js? }
  C -->|yes| D[Vercel or Cloudflare Workers]
  C -->|no| E{ Need an always-on server? }
  E -->|yes| F[Railway, Render, Hetzner + Coolify]
  E -->|no| D
```

| Platform | Good at | Free plan | Watch out |
| --- | --- | --- | --- |
| [Cloudflare Pages](https://pages.cloudflare.com) | Static sites, unlimited traffic | 500 builds a month, 100 domains per project | 25 MB per file, 20,000 files |
| [Cloudflare Workers](https://workers.cloudflare.com) | APIs, fast everywhere | 100,000 requests a day, 10 ms CPU | Not full Node.js, some packages fail |
| [Vercel](https://vercel.com) | Easiest for Next.js | 100 GB traffic, 1M functions | The Hobby plan is for personal, non-commercial use |
| [Netlify](https://www.netlify.com) | Simple sites, forms | 300 credits a month | The site can stop when credits run out |
| [GitHub Pages](https://pages.github.com) | Docs, portfolio | 1 GB site, 100 GB a month | Not allowed for online shops |
| [Railway](https://railway.com) | Server, bot and database together | 30-day trial, $5 | You pay as it runs |
| [Render](https://render.com) | Simple servers and cron | 512 MB, sleeps when idle | The first request is slow |
| [Fly.io](https://fly.io) | Small servers near users | – | Smallest server $2.19 a month |
| [Hetzner](https://www.hetzner.com/cloud) | Cheap, strong VPS | – | From €5.49/mo before VAT; security is on you |

## Your own "Vercel"

[Coolify](https://github.com/coollabsio/coolify) and [Dokploy](https://github.com/Dokploy/dokploy) are open source panels: install one on a VPS and every push to GitHub goes live. With several projects you can host them all for about €6 a month. In return, updates, backups and security are your job.

## 5 questions before choosing

- [ ] Where are my users and which region is closest?
- [ ] Is it in the same region as the database?
- [ ] What is the bill at 10 times the traffic?
- [ ] Is there a one-click rollback?
- [ ] Can I set a spending limit?

**Next:** [Deploy on Cloudflare](deploy-cloudflare.md) · [Deployment strategies](../01-system-design/06-deployment-and-cicd/README.md)

- ▶ [Deploying Next.js to Vercel](https://www.youtube.com/watch?v=AiiGjB2AxqA) — Vercel, 6:22 (EN)
- ▶ [How To Deploy your website for FREE with Cloudflare Pages and use custom domain with Namecheap](https://www.youtube.com/watch?v=aRYt02Mgy90) — Project Brackets, 5:03 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
