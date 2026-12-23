**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/dns.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/dns.md)

# DNS

> Domen adını serverin ünvanına çevirən internet telefon kitabçası.

## Sadə izah

Dostunuzun adını bilirsiniz, nömrəsini yox. Telefonda adı seçirsiniz, o, nömrəni tapır. DNS `example.az` adını `203.0.113.10` ünvanına çevirir.

## Necə işləyir

1. Brauzer ünvanı DNS serverindən soruşur.
2. Cavab TTL müddətinə yadda saxlanır, ona görə dəyişiklik hamıya eyni anda çatmır.
3. `A` IP-yə, `CNAME` başqa ada, `MX` poçta, `TXT` təsdiqlərə aiddir.
4. Domeni aldığınız yer (registrar) və DNS-i idarə edən yer (məsələn Cloudflare) fərqli ola bilər.

### Kod nümunəsi

```bash
nslookup -type=A example.az 1.1.1.1        # where does the name point?
nslookup -type=TXT example.az 1.1.1.1      # SPF and ownership records
# typical records
#  A      @        203.0.113.10            name -> IPv4
#  CNAME  www      my-site.pages.dev       name -> another name
#  MX     @        10 mail.example.com     where email goes
#  TXT    @        v=spf1 include:... ~all who may send email for you
```

## Real ssenari

Hosting dəyişirsiniz, TTL isə 24 saatdır. Müştərilərin yarısı bir gün köhnə saytı görür və sifarişlər iki bazaya düşür. Bir gün əvvəl TTL-i 300 saniyəyə endirsəniz, keçid 5 dəqiqə çəkir.

## Nə vaxt lazımdır

- **Lazımdır:** domen qoşan hər layihədə
- **Hələ lazım deyil:** pulsuz `pages.dev` ünvanı kifayət edirsə.

## AI burada nəyi səhv edir

- Kök domenə (`@`) `CNAME` yazmağı deyir: çox provayder buna icazə vermir (Cloudflare bunu özü həll edir).
- Poçt qeydlərini (`MX`, `TXT`) köçürməyi unudur və e-poçt dayanır.
- "24–48 saat gözləyin" deyir, TTL-ə baxmır.

## Yoxlama siyahısı

- [ ] Domen hesabında iki addımlı giriş var
- [ ] Domen avtomatik yenilənir
- [ ] SPF, DKIM və DMARC qeydləri var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "DNS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list all DNS records and mark dead targets, forgotten subdomains, missing SPF, DKIM and DMARC, long TTLs and a registrar account without 2FA
2. PLAN (wait for my approval): propose the clean record set and the order of changes with TTL lowered first
3. TEST: check every record from two outside resolvers after the change and send a test email

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [How a DNS Server (Domain Name System) works.](https://www.youtube.com/watch?v=mpQZVYPuDGU) — PowerCert Animated Videos, 6:05 (EN)
- ▶ [DNS сервер - что это и как работает?](https://www.youtube.com/watch?v=t2NMbSarXC4) — Merion Academy, 3:43 (RU)

**Əlaqəli mövzular:** [CDN (məzmun şəbəkəsi)](../01-traffic-and-scalability/cdn.md) · [TLS və HTTPS](../08-security/tls.md) · [Ehtiyata keçid](../02-reliability-and-resilience/failover.md) · [Xidmətlərin tapılması](../06-deployment-and-cicd/service-discovery.md)

---

[Şəbəkə və protokollar](README.md) · [TCP və UDP](tcp-vs-udp.md) →
