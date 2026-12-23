**Azərbaycanca** · [English](../../en/04-services/hosting.md) · [Русский](../../ru/04-services/hosting.md)

# Hosting: saytı harada yerləşdirmək

> Kodunuzun internetdə yaşadığı yer.

## Sadə seçim

```mermaid
flowchart TB
  A{ Sayt sabit fayllardır? } -->|hə| B[Cloudflare Pages]
  A -->|yox| C{ Next.js? }
  C -->|hə| D[Vercel və ya Cloudflare Workers]
  C -->|yox| E{ Daim işləyən server lazımdır? }
  E -->|hə| F[Railway, Render, Hetzner + Coolify]
  E -->|yox| D
```

| Platforma | Güclü tərəfi | Pulsuz plan | Diqqət |
| --- | --- | --- | --- |
| [Cloudflare Pages](https://pages.cloudflare.com) | Statik saytlar, limitsiz trafik | Ayda 500 yığma, layihəyə 100 domen | Fayl ən çox 25 MB, 20 000 fayl |
| [Cloudflare Workers](https://workers.cloudflare.com) | API, dünyanın hər yerində sürətli | Gündə 100 000 sorğu, 10 ms CPU | Tam Node.js deyil, bəzi paketlər işləmir |
| [Vercel](https://vercel.com) | Next.js üçün ən rahat | 100 GB trafik, 1M funksiya | Hobby planı şəxsi, qeyri-kommersiya istifadə üçündür |
| [Netlify](https://www.netlify.com) | Sadə saytlar, formalar | Ayda 300 kredit | Kredit bitəndə sayt dayana bilər |
| [GitHub Pages](https://pages.github.com) | Sənədlər, portfolio | 1 GB sayt, ayda 100 GB | Onlayn mağaza üçün icazə verilmir |
| [Railway](https://railway.com) | Server, bot, baza bir yerdə | 30 günlük sınaq, $5 | İşlədikcə ödəniş artır |
| [Render](https://render.com) | Sadə serverlər və cron | 512 MB, boş qalanda yatır | İlk açılış yavaşdır |
| [Fly.io](https://fly.io) | İstifadəçiyə yaxın kiçik serverlər | – | Ən kiçik server ayda $2,19 |
| [Hetzner](https://www.hetzner.com/cloud) | Ucuz və güclü VPS | – | €5,49/ay-dan (ƏDV-siz); təhlükəsizlik sizdədir |

## Öz serverində «Vercel» kimi

[Coolify](https://github.com/coollabsio/coolify) və [Dokploy](https://github.com/Dokploy/dokploy) açıq kodlu panellərdir: bir VPS-ə qurursunuz, GitHub-a hər push sayt kimi çıxır. Bir neçə layihəniz olanda ayda təxminən €6-ya hamısını saxlamaq olur. Əvəzində yeniləmə, ehtiyat nüsxə və təhlükəsizlik sizin işinizdir.

## Seçməzdən əvvəl 5 sual

- [ ] İstifadəçilərim haradadır və ən yaxın region hansıdır?
- [ ] Baza ilə eyni regiondadır?
- [ ] Trafik 10 qat artsa, hesab nə olur?
- [ ] Bir düymə ilə geri qayıtmaq (rollback) var?
- [ ] Xərc limiti qoymaq olur?

**Növbəti:** [Cloudflare-də yerləşdir](deploy-cloudflare.md) · [Deploy strategiyaları](../01-system-design/06-deployment-and-cicd/README.md)

- ▶ [Deploying Next.js to Vercel](https://www.youtube.com/watch?v=AiiGjB2AxqA) — Vercel, 6:22 (EN)
- ▶ [How To Deploy your website for FREE with Cloudflare Pages and use custom domain with Namecheap](https://www.youtube.com/watch?v=aRYt02Mgy90) — Project Brackets, 5:03 (EN)
- ▶ [Bulud Texnologiyası Nədir ? (What is cloud computing ?) ⚙️](https://www.youtube.com/watch?v=rdkW_t4dGE8) — Technomen, 4:54 (AZ)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
