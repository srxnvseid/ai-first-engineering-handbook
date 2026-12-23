**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/http2-and-http3.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/http2-and-http3.md)

# HTTP/2 və HTTP/3 (HTTP/2 and HTTP/3)

> Brauzerin serverdən çox faylı bir bağlantı ilə, növbəsiz almasına imkan verən yeni HTTP versiyaları.

## Sadə izah

HTTP/1.1 bir kassadır: hər alıcı əvvəlkini gözləyir. HTTP/2 bir konveyerdir: hamının malı eyni anda gedir. Konveyer dayansa, hamı dayanır. HTTP/3-də isə hər malın öz konveyeri var.

## Necə işləyir

1. HTTP/2 bir TCP bağlantısında çoxlu axın açır.
2. TCP paketi itəndə bütün axınlar gözləyir.
3. HTTP/3 QUIC üzərindədir: yalnız itkinin olduğu axın gözləyir.
4. Wi-Fi-dan mobil şəbəkəyə keçəndə HTTP/3 bağlantını qıra bilməz.

## Real ssenari

Səhifə 80 kiçik şəkil yükləyir. HTTP/1.1 onları 6-6 götürür və 3 saniyə çəkir. HTTP/2 ilə 0,9 saniyə. Bunun üçün kod yazılmır: Cloudflare, Vercel və Netlify özü verir.

## Nə vaxt lazımdır

- **Lazımdır:** öz serveriniz var və protokol köhnədir
- **Hələ lazım deyil:** CDN arxasındasınız: artıq işləyir.

## AI burada nəyi səhv edir

- Faylları bir neçə domenə bölməyi təklif edir: bu, HTTP/1.1 dövrünün üsuludur və indi yavaşladır.
- Server Push-u məsləhət görür, brauzerlər onu götürüb.
- HTTP/3-ün UDP 443 portuna ehtiyacı olduğunu demir.

## Yoxlama siyahısı

- [ ] Brauzerin Network panelində `h2` və ya `h3` görünür
- [ ] UDP 443 açıqdır
- [ ] Mobil şəbəkədə ölçülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "HTTP/2 and HTTP/3" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check which HTTP version users really get, how many requests a page makes, and old tricks such as domain splitting
2. PLAN (wait for my approval): propose turning on HTTP/3 at the CDN, removing old tricks and preloading what is critical
3. TEST: compare page load on a fast and on a weak mobile network before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [HTTP 1 Vs HTTP 2 Vs HTTP 3!](https://www.youtube.com/watch?v=UMwQjFzTQXw) — ByteByteGo, 7:37 (EN)

**Əlaqəli mövzular:** [TCP və UDP](tcp-vs-udp.md) · [CDN (məzmun şəbəkəsi)](../01-traffic-and-scalability/cdn.md) · [Gecikmə](latency.md)

---

← [TCP və UDP](tcp-vs-udp.md) · [Şəbəkə və protokollar](README.md) · [gRPC](grpc.md) →
