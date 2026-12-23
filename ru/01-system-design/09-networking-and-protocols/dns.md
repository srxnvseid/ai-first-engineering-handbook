[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/dns.md) · [English](../../../en/01-system-design/09-networking-and-protocols/dns.md) · **Русский**

# DNS

> Телефонная книга интернета: превращает имя домена в адрес сервера.

## Простыми словами

Вы знаете имя друга, но не номер. Выбираете имя, и телефон находит номер. DNS превращает `example.az` в `203.0.113.10`.

## Как это работает

1. Браузер спрашивает адрес у DNS-сервера.
2. Ответ запоминается на время TTL, поэтому изменение доходит не до всех сразу.
3. `A` указывает на IP, `CNAME` — на другое имя, `MX` — для почты, `TXT` — для подтверждений.
4. Где куплен домен (регистратор) и кто управляет DNS (например, Cloudflare) — это могут быть разные места.

### Пример кода

```bash
nslookup -type=A example.az 1.1.1.1        # where does the name point?
nslookup -type=TXT example.az 1.1.1.1      # SPF and ownership records
# typical records
#  A      @        203.0.113.10            name -> IPv4
#  CNAME  www      my-site.pages.dev       name -> another name
#  MX     @        10 mail.example.com     where email goes
#  TXT    @        v=spf1 include:... ~all who may send email for you
```

## Реальный сценарий

Вы меняете хостинг, а TTL — 24 часа. Половина клиентов сутки видит старый сайт, заказы попадают в две базы. Если за день снизить TTL до 300 секунд, переход займёт 5 минут.

## Когда это нужно

- **Нужно:** в каждом проекте со своим доменом
- **Пока не нужно:** хватает бесплатного адреса `pages.dev`.

## Где здесь ошибается ИИ

- Советует `CNAME` на корневой домен (`@`): многие провайдеры это не разрешают (Cloudflare решает сам).
- Забывает перенести почтовые записи (`MX`, `TXT`), и почта встаёт.
- Говорит «подождите 24–48 часов», не глядя на TTL.

## Чек-лист

- [ ] У аккаунта домена двухшаговый вход
- [ ] Домен продлевается автоматически
- [ ] Есть SPF, DKIM и DMARC

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "DNS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list all DNS records and mark dead targets, forgotten subdomains, missing SPF, DKIM and DMARC, long TTLs and a registrar account without 2FA
2. PLAN (wait for my approval): propose the clean record set and the order of changes with TTL lowered first
3. TEST: check every record from two outside resolvers after the change and send a test email

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [DNS сервер - что это и как работает?](https://www.youtube.com/watch?v=t2NMbSarXC4) — Merion Academy, 3:43 (RU)
- ▶ [How a DNS Server (Domain Name System) works.](https://www.youtube.com/watch?v=mpQZVYPuDGU) — PowerCert Animated Videos, 6:05 (EN)

**Связанные темы:** [CDN (сеть доставки контента)](../01-traffic-and-scalability/cdn.md) · [TLS и HTTPS](../08-security/tls.md) · [Переключение на резерв](../02-reliability-and-resilience/failover.md) · [Обнаружение сервисов](../06-deployment-and-cicd/service-discovery.md)

---

[Сети и протоколы](README.md) · [TCP и UDP](tcp-vs-udp.md) →
