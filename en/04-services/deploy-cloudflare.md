[Azərbaycanca](../../az/04-services/deploy-cloudflare.md) · **English** · [Русский](../../ru/04-services/deploy-cloudflare.md)

# Deploy a site on Cloudflare and connect a domain

> Result: a free HTTPS site with your own address in 15 minutes.

**You need:** a Cloudflare account (free), a GitHub account, your code. A domain is optional.

## Way A: with GitHub (recommended)

1. Push the code to GitHub.
2. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → the option to import a Git repository.
3. Pick the repo and enter the build command:

| Project | Command | Folder |
| --- | --- | --- |
| Plain HTML | – | `/` |
| Vite (React, Vue) | `npm run build` | `dist` |
| Astro | `npm run build` | `dist` |
| Next.js (static `output: "export"`) | `npm run build` | `out` |

4. **Deploy** and you get an address: `my-site.pages.dev`.
5. From now on every `git push` updates the site, and each pull request gets its own preview link.

## Way B: from the terminal

```powershell
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name my-site
```

For Next.js with server code (API, SSR) choose **Workers**, not Pages, and follow the official [Next.js guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/).

## Connect your own domain

1. Buy a domain: for `.az` from an accredited registrar, for `.com` from any registrar (including Cloudflare Registrar).
2. Cloudflare → **Add a domain** → type the domain → choose the Free plan.
3. Cloudflare gives you two nameservers. Replace the old ones with these where you bought the domain.
4. Wait from a few minutes to a few hours until the status is **Active**.
5. **Workers & Pages** → your project → **Custom domains** → **Set up a domain** → `example.az`, then `www.example.az`.
6. The DNS record and HTTPS certificate are created for you.

> **If you have email, be careful.** Before changing nameservers, copy the old `MX` and `TXT` records into Cloudflare or your mail will stop.

## If it does not work

| You see | Cause | Fix |
| --- | --- | --- |
| 404 | Wrong output folder | Check the build folder: `dist`, `out`, `build` |
| `Too many redirects` | SSL mode is "Flexible" | SSL/TLS → **Full (strict)** |
| The old site shows | DNS cache | `ipconfig /flushdns`, try another network |
| The build fails | Node version or variables | Settings → Environment variables: `NODE_VERSION=24` |

## Give this to your AI

```text
Prepare this project for Cloudflare. First read package.json and tell me: is it static or does it need server code?
Then give me the exact build command, output folder, environment variables I must add by hand (names only, no values),
and one thing that could break. Do not deploy and do not change DNS. Reply in English.
```

- ▶ [How To Deploy your website for FREE with Cloudflare Pages and use custom domain with Namecheap](https://www.youtube.com/watch?v=aRYt02Mgy90) — Project Brackets, 5:03 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
