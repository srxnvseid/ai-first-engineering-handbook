**Azərbaycanca** · [English](../../en/04-services/deploy-cloudflare.md) · [Русский](../../ru/04-services/deploy-cloudflare.md)

# Saytı Cloudflare-də yerləşdirmək və domen qoşmaq

> Nəticə: 15 dəqiqəyə pulsuz, HTTPS-li sayt və öz ünvanınız.

**Lazım olacaq:** Cloudflare hesabı (pulsuz), GitHub hesabı, kodunuz. Domen istəyə bağlıdır.

## Yol A: GitHub ilə (tövsiyə olunur)

1. Kodu GitHub-a yükləyin.
2. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → Git repo qoşma seçimi.
3. Repo-nu seçin və yığma əmrini yazın:

| Layihə | Əmr | Qovluq |
| --- | --- | --- |
| Sadə HTML | – | `/` |
| Vite (React, Vue) | `npm run build` | `dist` |
| Astro | `npm run build` | `dist` |
| Next.js (statik `output: "export"`) | `npm run build` | `out` |

4. **Deploy** basın. Ünvan alacaqsınız: `my-site.pages.dev`.
5. Bundan sonra hər `git push` saytı yeniləyir. Hər pull request üçün ayrıca sınaq linki açılır.

## Yol B: terminaldan

```powershell
npx wrangler login
npm run build
npx wrangler pages deploy dist --project-name my-site
```

Sunucu kodu (API, SSR) olan Next.js üçün Pages yox, **Workers** seçin və rəsmi [Next.js təlimatına](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) baxın.

## Öz domeninizi qoşun

1. Domeni alın. `.az` üçün rəsmi siyahıdakı qeydiyyatçılardan, `.com` üçün istənilən qeydiyyatçıdan (Cloudflare Registrar daxil).
2. Cloudflare → **Add a domain** → domeni yazın → Free planı seçin.
3. Cloudflare sizə iki ad serveri (nameserver) verir. Domeni aldığınız yerdə köhnələri bunlarla əvəz edin.
4. Bir neçə dəqiqədən bir neçə saata qədər gözləyin: status **Active** olacaq.
5. **Workers & Pages** → layihəniz → **Custom domains** → **Set up a domain** → `example.az`, sonra `www.example.az`.
6. DNS qeydi və HTTPS sertifikatı özü yaranır.

> **Poçtunuz varsa, diqqət.** Ad serverini dəyişməzdən əvvəl köhnə yerdəki `MX` və `TXT` qeydlərini Cloudflare-ə köçürün, yoxsa e-poçt dayanar.

## İşləmirsə

| Görünən | Səbəb | Həll |
| --- | --- | --- |
| 404 | Çıxış qovluğu səhvdir | Yığma qovluğunu yoxlayın: `dist`, `out`, `build` |
| `Too many redirects` | SSL rejimi «Flexible» | SSL/TLS → **Full (strict)** |
| Köhnə sayt görünür | DNS keşi | `ipconfig /flushdns`, başqa şəbəkədə yoxlayın |
| Yığma alınmır | Node versiyası və ya dəyişənlər | Settings → Environment variables: `NODE_VERSION=24` |

## AI-a verin

```text
Prepare this project for Cloudflare. First read package.json and tell me: is it static or does it need server code?
Then give me the exact build command, output folder, environment variables I must add by hand (names only, no values),
and one thing that could break. Do not deploy and do not change DNS. Reply in Azerbaijani.
```

- ▶ [How To Deploy your website for FREE with Cloudflare Pages and use custom domain with Namecheap](https://www.youtube.com/watch?v=aRYt02Mgy90) — Project Brackets, 5:03 (EN)
- ▶ [🌐 DNS Nədir və Necə İşləyir? – Domain, DNS Server və IP](https://www.youtube.com/watch?v=RsTlcGFQbGU) — Əli Qurbanlı – IT & Cybersecurity, 5:23 (AZ)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
