**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/latency.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/latency.md)

# Gecikmə (Latency)

> Sorğunun göndərilməsindən cavabın gəlməsinə qədər keçən vaxt.

## Sadə izah

Bakıdan Gəncəyə yol 4 saatdır. Maşının böyüklüyü bu vaxtı dəyişmir. Sürəti artırmağın yolu ya yaxınlaşmaq, ya da az gedib-gəlməkdir.

## Necə işləyir

1. Vaxt hissələrdən ibarətdir: yol + növbə + iş + geri yol.
2. Təxmini rəqəmlər: yaddaş 0,0001 ms; SSD 0,1 ms; eyni data mərkəz 0,5 ms; Bakı–Frankfurt təxminən 60–80 ms; Bakı–ABŞ 150 ms+.
3. Ən böyük qazanc adətən gedişlərin sayını azaltmaqdır.
4. 100 ms-ə qədər insan "dərhal" hiss edir, 1 saniyədən sonra diqqəti yayınır.

## Real ssenari

Səhifə 1,4 saniyə açılır, hər sorğu isə cəmi 70 ms-dir. Səbəb: 18 sorğu ardıcıl gedir. Bir API-də birləşdirəndə 1 gediş qalır və səhifə 150 ms-ə açılır. Server eynidir.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçi gözləyir
- **Hələ lazım deyil:** gecə işləyən hesabat.

## AI burada nəyi səhv edir

- Kodun içini mikrosaniyələrlə sürətləndirir, uzaq bazaya 15 sorğunu isə görmür.
- `await`-ləri bir-birindən asılı olmasa da, ardıcıl yazır, `Promise.all` əvəzinə.
- Öz kompüterində ölçür: orada şəbəkə yoxdur.

## Yoxlama siyahısı

- [ ] Əsas əməliyyatın vaxtı hissə-hissə bilinir
- [ ] Server və baza eyni regiondadır
- [ ] Ölçü real istifadəçilərin yerindən aparılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): break one slow user action into steps (DNS, connection, server, each query, outside calls, download, rendering) with measured times
2. PLAN (wait for my approval): propose the three changes with the largest gain, preferring fewer or parallel round trips and closer data
3. TEST: measure the same action from the same place before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Latency vs Throughput – System Design Essentials](https://www.youtube.com/watch?v=84ZLMbHefJI) — Be A Better Dev, 20:51 (EN)
- ▶ [Производительность в System Design: tail latency, throughput и масштабирование](https://www.youtube.com/watch?v=iyxd_wmWnVA) — Mikhail Savin | PHP Backend, 39:43 (RU)

**Əlaqəli mövzular:** [Ötürmə qabiliyyəti](throughput.md) · [p99 gecikmə](p99-latency.md) · [CDN (məzmun şəbəkəsi)](../01-traffic-and-scalability/cdn.md) · [Sorğuların sürətləndirilməsi](../05-databases-and-data/query-optimization.md)

---

← [Saat fərqi](clock-skew.md) · [Şəbəkə və protokollar](README.md) · [Ötürmə qabiliyyəti](throughput.md) →
