**Azərbaycanca** · [English](../../../en/01-system-design/01-traffic-and-scalability/reverse-proxies.md) · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/reverse-proxies.md)

# Tərs proksi (Reverse proxies)

> Serverlərin qarşısında duran və bütün sorğuları ilk qəbul edən vasitəçi.

## Sadə izah

Şirkətin qəbul masası kimi: qonaq birbaşa mühasibin otağına girmir, əvvəl qəbula yaxınlaşır. Qəbul kim olduğunu yoxlayır və lazımi otağa yönəldir. Qonaq içəridə neçə otaq olduğunu bilmir.

## Necə işləyir

1. Brauzer yalnız proksiyə qoşulur, tətbiqin portları internetdən bağlıdır.
2. Proksi HTTPS sertifikatını idarə edir və şifrəni açır.
3. URL-ə görə sorğunu lazımi xidmətə ötürür: `/api` API-yə, qalanı sayta.
4. Yolüstü sıxma, ölçü limiti, vaxt limiti və keş də edə bilir.

```mermaid
flowchart LR
B[Browser] -->|HTTPS 443| N[Reverse proxy]
N -->|/| W[Web :3000]
N -->|/api| A[API :4000]
N -->|/files| F[Storage]
```

### Kod nümunəsi

```text
# Caddyfile: HTTPS certificates are issued and renewed automatically
example.az {
  encode zstd gzip
  handle /api/* {
    reverse_proxy localhost:4000
  }
  handle {
    reverse_proxy localhost:3000
  }
}
```

## Real ssenari

Hetzner-də bir serverdə sayt, API və admin panel var, hər biri öz portunda. Portların hamısı internetə açıqdır və bot admin panelin portunu tapır. Caddy qurulur, xaricdən yalnız 443 qalır, admin panel ayrıca domen və girişlə qorunur, sertifikatlar avtomatik yenilənir.

## Nə vaxt lazımdır

- **Lazımdır:** öz serverinizdə (VPS) bir neçə xidmət işlədirsiniz
- **Hələ lazım deyil:** saytınız Vercel, Cloudflare Pages və ya Netlify-dadır: proksi artıq var.

## AI burada nəyi səhv edir

- Proksi arxasında real IP-ni nəzərə almır və bütün istifadəçilər eyni IP kimi görünür.
- `X-Forwarded-For` başlığına kor-koranə inanır, halbuki onu istənilən adam yaza bilər.
- Fayl ölçüsü limitini unudur və 5 GB fayl serveri doldurur.

## Yoxlama siyahısı

- [ ] Xaricdən yalnız 80 və 443 açıqdır
- [ ] HTTP avtomatik HTTPS-ə keçir
- [ ] Loglarda real istifadəçi IP-si var
- [ ] Sorğu ölçüsü və vaxt limiti qoyulub

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Reverse proxies" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find app ports open to the internet, missing HTTPS redirect, wrong client IP handling (X-Forwarded-For) and missing body size limits
2. PLAN (wait for my approval): propose one proxy config with TLS, timeouts, compression and size limits
3. TEST: check that only 80 and 443 answer from outside and that the app logs the real client IP

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Proxy vs Reverse Proxy (Real-world Examples)](https://www.youtube.com/watch?v=4NB0NDtOwIQ) — ByteByteGo, 5:17 (EN)

**Əlaqəli mövzular:** [Yük balanslaşdırma](load-balancing.md) · [TLS və HTTPS](../08-security/tls.md) · [API şlüzü](api-gateways.md) · [CDN (məzmun şəbəkəsi)](cdn.md)

---

← [Yük balanslaşdırma](load-balancing.md) · [Trafik və miqyaslama](README.md) · [API şlüzü](api-gateways.md) →
