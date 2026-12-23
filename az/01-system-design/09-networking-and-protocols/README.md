**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/README.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/README.md)

# Şəbəkə və protokollar

> Məlumatın yolda necə getdiyi, niyə gecikdiyi və sistemlərin bir-birini necə başa düşdüyü.

"Sayt yavaşdır" deyəndə səbəb çox vaxt kodda yox, yoldadır: DNS, uzaq server, çoxlu gediş-gəliş.

Bu bölmədə rəqəmlərlə düşünməyi öyrənirsiniz: orta vaxt yox, p99; "sürətli" yox, neçə millisaniyə.

```mermaid
flowchart LR
B[Brauzer] -->|DNS| I[IP ünvan]
I -->|TCP / QUIC| T[TLS]
T -->|HTTP| S[Server]
S -->|gRPC / HTTP| X[Digər xidmətlər]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [DNS](dns.md) | Domen adını serverin ünvanına çevirən internet telefon kitabçası. |
| 2 | [TCP və UDP](tcp-vs-udp.md) | İki göndərmə üsulu: biri itkisiz və sıralı, digəri sürətli və zəmanətsiz. |
| 3 | [HTTP/2 və HTTP/3](http2-and-http3.md) | Brauzerin serverdən çox faylı bir bağlantı ilə, növbəsiz almasına imkan verən yeni HTTP versiyaları. |
| 4 | [gRPC](grpc.md) | Xidmətlərin bir-birinin funksiyasını çağırması üçün sürətli, ciddi müqaviləli protokol. |
| 5 | [Şəbəkə bölünməsi](network-partitions.md) | Serverlər işləyir, amma bir-birini görmür. |
| 6 | [Saat fərqi](clock-skew.md) | Kompüterlərin saatlarının bir-birindən fərqli olması və bunun yaratdığı səhvlər. |
| 7 | [Gecikmə](latency.md) | Sorğunun göndərilməsindən cavabın gəlməsinə qədər keçən vaxt. |
| 8 | [Ötürmə qabiliyyəti](throughput.md) | Sistemin müəyyən vaxtda gördüyü işin miqdarı: saniyədə sorğu, dəqiqədə token. |
| 9 | [p99 gecikmə](p99-latency.md) | Ən yavaş 1% sorğunun nə qədər çəkdiyini göstərən rəqəm. |
| 10 | [Quyruq gecikməsi](tail-latency.md) | Çoxhissəli sorğuda ən yavaş hissənin hamını gözlətməsi. |
| 11 | [API versiyaları](api-versioning.md) | API-ni dəyişəndə köhnə müştərilərin işləməyə davam etməsi. |
| 12 | [Semantik versiyalama](semantic-versioning.md) | Versiya nömrəsi ilə yeniləmənin nə qədər riskli olduğunu bildirmək. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### DNS proqramı dondurdu

Hər sorğuda domen adı yenidən soruşulur, DNS yavaşlayanda bütün server gözləyir. **Həll:** bağlantıları açıq saxlamaq (keep-alive) və DNS cavabını qısa keşləmək.

### Gələcəkdən gələn sifariş

İki serverin saatı 4 saniyə fərqlidir, "son dəyişiklik qalibdir" qaydası yeni məlumatı köhnə ilə əvəz edir. **Həll:** saata yox, versiya nömrəsinə güvənmək.

### 64 hissəli axtarış

Axtarış 64 serverə eyni anda gedir, biri həmişə yavaş olur və istifadəçi onu gözləyir. **Həll:** gecikən hissə üçün ehtiyat sorğu göndərmək (hedged request).

## Azərbaycanca video

- ▶ [🌐 DNS Nədir və Necə İşləyir? – Domain, DNS Server və IP](https://www.youtube.com/watch?v=RsTlcGFQbGU) — Əli Qurbanlı – IT & Cybersecurity, 5:23

---

[Əsas səhifə](../../../README.md)
