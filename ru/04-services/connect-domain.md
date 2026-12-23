[Azərbaycanca](../../az/04-services/connect-domain.md) · [English](../../en/04-services/connect-domain.md) · **Русский**

# Подключить домен к любому хостингу

> Принцип везде один: добавьте домен в хостинге, затем впишите в DNS запись, которую он просит.

```mermaid
sequenceDiagram
  participant S as Вы
  participant H as Хостинг
  participant D as DNS
  S->>H: добавить example.az
  H-->>S: впиши эту запись
  S->>D: A / CNAME
  H->>D: проверяет
  H-->>S: HTTPS ✓
```

| Хостинг | Корневой домен `example.az` | `www` | Инструкция |
| --- | --- | --- | --- |
| Vercel | `A` → IP из панели | `CNAME` → адрес из панели | [docs](https://vercel.com/docs/domains/working-with-domains/add-a-domain) |
| Netlify | `ALIAS`/`ANAME` или `A` | `CNAME` → `my-site.netlify.app` | [docs](https://docs.netlify.com/manage/domains/get-started-with-domains/) |
| GitHub Pages | 4 записи `A` (в инструкции) | `CNAME` → `user.github.io` | [docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) |
| Cloudflare Pages | автоматически | автоматически | [docs](https://developers.cloudflare.com/pages/configuration/custom-domains/) |
| Railway / Render | запись из панели | `CNAME` | [Railway](https://docs.railway.com/networking/domains) · [Render](https://render.com/docs/custom-domains) |

Берите IP-адреса из своей панели, а не с этой страницы и не из памяти ИИ: они могут измениться.

## Проверьте

```powershell
nslookup example.az 1.1.1.1
curl.exe -I https://example.az
```

Первая команда должна показать IP, вторая — `HTTP/1.1 200` или перенаправление.

## Частые ошибки

- Открываются и `www`, и без него, но без перенаправления. Выберите один главным.
- Старая запись `A` осталась, и часть людей попадает на старый сервер.
- Оранжевое облако Cloudflare (proxy) мешает выпуску сертификата: сначала сделайте серым, включите после выпуска.

**Связано:** [DNS](../01-system-design/09-networking-and-protocols/dns.md) · [TLS](../01-system-design/08-security/tls.md)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
