[Azərbaycanca](../../az/04-services/connect-domain.md) · **English** · [Русский](../../ru/04-services/connect-domain.md)

# Connect a domain to any host

> The idea is the same everywhere: add the domain at the host, then write the record it tells you in DNS.

```mermaid
sequenceDiagram
  participant S as You
  participant H as Host
  participant D as DNS
  S->>H: add example.az
  H-->>S: write this record
  S->>D: A / CNAME
  H->>D: checks
  H-->>S: HTTPS ✓
```

| Host | Root domain `example.az` | `www` | Official guide |
| --- | --- | --- | --- |
| Vercel | `A` → the IP shown in the panel | `CNAME` → the address shown in the panel | [docs](https://vercel.com/docs/domains/working-with-domains/add-a-domain) |
| Netlify | `ALIAS`/`ANAME` or `A` | `CNAME` → `my-site.netlify.app` | [docs](https://docs.netlify.com/manage/domains/get-started-with-domains/) |
| GitHub Pages | 4 `A` records (in the guide) | `CNAME` → `user.github.io` | [docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) |
| Cloudflare Pages | automatic | automatic | [docs](https://developers.cloudflare.com/pages/configuration/custom-domains/) |
| Railway / Render | record from the panel | `CNAME` | [Railway](https://docs.railway.com/networking/domains) · [Render](https://render.com/docs/custom-domains) |

Take IP addresses from your own panel, not from this page or an AI's memory: they can change.

## Check it

```powershell
nslookup example.az 1.1.1.1
curl.exe -I https://example.az
```

The first command should show the IP, the second `HTTP/1.1 200` or a redirect.

## Common mistakes

- Both `www` and the bare domain open but neither redirects. Choose one as main.
- The old `A` record is left and visitors sometimes land on the old server.
- Cloudflare's orange cloud (proxy) blocks the certificate check: set it to grey first and turn it on after the certificate is issued.

**Related:** [DNS](../01-system-design/09-networking-and-protocols/dns.md) · [TLS](../01-system-design/08-security/tls.md)

---

[← Section](README.md) · [Home](../../README.en.md)
