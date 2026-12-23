**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/tcp-vs-udp.md)

# TCP və UDP (TCP vs UDP)

> İki göndərmə üsulu: biri itkisiz və sıralı, digəri sürətli və zəmanətsiz.

## Sadə izah

TCP sifarişli məktubdur: hər zərfin təsdiqi alınır, itən yenidən göndərilir. UDP isə canlı yayımdır: bir söz eşidilməsə, aparıcı geri qayıtmır, davam edir.

## Necə işləyir

1. TCP əvvəl bağlantı qurur, paketləri nömrələyir, itəni təkrar göndərir.
2. UDP birbaşa göndərir, çatıb-çatmadığını bilmir.
3. Köhnə kadrı gözləmək zəngi dondurur, ona görə video zəng UDP ilə gedir.
4. HTTP/3 UDP üzərində (QUIC) işləyir, amma itkisizliyi özü təmin edir.

```mermaid
flowchart LR
T[TCP] --> T1[hər paket təsdiqlənir] --> T2[sayt, ödəniş, fayl]
U[UDP] --> U1[göndər və davam et] --> U2[zəng, oyun, DNS]
```

## Real ssenari

Video dərsin səsi WebSocket (TCP) ilə göndərilir. Zəif mobil şəbəkədə bir paket itir və arxadakı bütün səs 2 saniyə gözləyir. WebRTC (UDP) ilə həmin 20 millisaniyə səs itir, söhbət isə davam edir.

## Nə vaxt lazımdır

- **Lazımdır:** canlı səs, video, oyun qurursunuz
- **Hələ lazım deyil:** adi veb tətbiq: brauzer seçimi özü edir.

## AI burada nəyi səhv edir

- Canlı video üçün WebSocket ilə kadr göndərməyi təklif edir.
- Bəzi ofis şəbəkələrinin UDP-ni bağladığını və TURN serverin lazım olduğunu unudur.
- UDP üzərində öz təsdiq sistemini yazır.

## Yoxlama siyahısı

- [ ] Canlı media WebRTC və ya hazır xidmətlədir
- [ ] UDP bağlı şəbəkə üçün ehtiyat yol var
- [ ] Zəif şəbəkədə sınanıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "TCP vs UDP" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the real-time and file features, the protocol each uses and problems on weak networks
2. PLAN (wait for my approval): propose the right protocol or a managed service and a fallback for networks that block UDP
3. TEST: test on a connection with 5% packet loss and 200 ms delay and compare quality before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [TCP vs UDP Comparison](https://www.youtube.com/watch?v=uwoD5YsGACg) — PowerCert Animated Videos, 4:37 (EN)
- ▶ [TCP и UDP – Что это такое и в чем разница?](https://www.youtube.com/watch?v=yMSJKBQINAc) — Merion Academy, 5:15 (RU)

**Əlaqəli mövzular:** [HTTP/2 və HTTP/3](http2-and-http3.md) · [Gecikmə](latency.md) · [WebSocket-lər](../03-messaging-and-async/websockets.md)

---

← [DNS](dns.md) · [Şəbəkə və protokollar](README.md) · [HTTP/2 və HTTP/3](http2-and-http3.md) →
