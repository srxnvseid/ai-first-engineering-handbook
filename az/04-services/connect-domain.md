**Azərbaycanca** · [English](../../en/04-services/connect-domain.md) · [Русский](../../ru/04-services/connect-domain.md)

# Domeni istənilən hostinqə qoşmaq

> Prinsip hər yerdə eynidir: hostinqdə domeni əlavə edin, DNS-də onun dediyi qeydi yazın.

```mermaid
sequenceDiagram
  participant S as Siz
  participant H as Hosting
  participant D as DNS
  S->>H: example.az əlavə et
  H-->>S: bu qeydi yaz
  S->>D: A / CNAME
  H->>D: yoxlayır
  H-->>S: HTTPS ✓
```

| Hosting | Kök domen `example.az` | `www` | Rəsmi təlimat |
| --- | --- | --- | --- |
| Vercel | `A` → panelin göstərdiyi IP | `CNAME` → panelin göstərdiyi ünvan | [docs](https://vercel.com/docs/domains/working-with-domains/add-a-domain) |
| Netlify | `ALIAS`/`ANAME` və ya `A` | `CNAME` → `my-site.netlify.app` | [docs](https://docs.netlify.com/manage/domains/get-started-with-domains/) |
| GitHub Pages | 4 ədəd `A` qeydi (təlimatda) | `CNAME` → `user.github.io` | [docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) |
| Cloudflare Pages | avtomatik | avtomatik | [docs](https://developers.cloudflare.com/pages/configuration/custom-domains/) |
| Railway / Render | panelin verdiyi qeyd | `CNAME` | [Railway](https://docs.railway.com/networking/domains) · [Render](https://render.com/docs/custom-domains) |

IP ünvanlarını bu səhifədən və ya AI-ın yaddaşından yox, öz panelinizdən götürün: onlar dəyişə bilər.

## Yoxlayın

```powershell
nslookup example.az 1.1.1.1
curl.exe -I https://example.az
```

İlk əmr IP-ni, ikincisi `HTTP/1.1 200` və ya yönləndirmə göstərməlidir.

## Tez-tez olan səhvlər

- Həm `www`, həm də `www`-suz ünvan açıqdır, amma biri digərinə yönəlmir. Birini əsas seçin.
- Köhnə `A` qeydi silinmir və sayt bəzən köhnə serverə düşür.
- Cloudflare-in narıncı buludu (proxy) sertifikat yoxlamasına mane olur: əvvəl boz edin, sertifikat alınandan sonra yandırın.

**Əlaqəli:** [DNS](../01-system-design/09-networking-and-protocols/dns.md) · [TLS](../01-system-design/08-security/tls.md)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
