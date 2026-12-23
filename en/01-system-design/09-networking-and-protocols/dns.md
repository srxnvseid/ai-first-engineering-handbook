[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/dns.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/dns.md)

# DNS

> The internet's phone book, which turns a domain name into a server address.

## In plain words

You know a friend's name but not the number. You pick the name and the phone finds the number. DNS turns `example.az` into `203.0.113.10`.

## How it works

1. The browser asks a DNS server for the address.
2. The answer is remembered for the TTL, so a change does not reach everyone at once.
3. `A` points to an IP, `CNAME` to another name, `MX` is for mail, `TXT` for proofs.
4. Where you bought the domain (registrar) and who runs its DNS (for example Cloudflare) can differ.

### Code example

```bash
nslookup -type=A example.az 1.1.1.1        # where does the name point?
nslookup -type=TXT example.az 1.1.1.1      # SPF and ownership records
# typical records
#  A      @        203.0.113.10            name -> IPv4
#  CNAME  www      my-site.pages.dev       name -> another name
#  MX     @        10 mail.example.com     where email goes
#  TXT    @        v=spf1 include:... ~all who may send email for you
```

## Real scenario

You change hosting while the TTL is 24 hours. Half the customers see the old site for a day and orders land in two databases. If you lower the TTL to 300 seconds a day earlier, the switch takes 5 minutes.

## When you need it

- **You need it:** in every project with its own domain
- **Not yet:** a free `pages.dev` address is enough.

## What AI gets wrong here

- It tells you to put a `CNAME` on the root domain (`@`): many providers do not allow it (Cloudflare handles it).
- It forgets to move mail records (`MX`, `TXT`) and email stops.
- It says "wait 24–48 hours" without looking at the TTL.

## Checklist

- [ ] The domain account has two-step login
- [ ] The domain renews automatically
- [ ] SPF, DKIM and DMARC exist

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "DNS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list all DNS records and mark dead targets, forgotten subdomains, missing SPF, DKIM and DMARC, long TTLs and a registrar account without 2FA
2. PLAN (wait for my approval): propose the clean record set and the order of changes with TTL lowered first
3. TEST: check every record from two outside resolvers after the change and send a test email

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How a DNS Server (Domain Name System) works.](https://www.youtube.com/watch?v=mpQZVYPuDGU) — PowerCert Animated Videos, 6:05 (EN)

**Related topics:** [CDN](../01-traffic-and-scalability/cdn.md) · [TLS](../08-security/tls.md) · [Failover](../02-reliability-and-resilience/failover.md) · [Service discovery](../06-deployment-and-cicd/service-discovery.md)

---

[Networking and protocols](README.md) · [TCP vs UDP](tcp-vs-udp.md) →
