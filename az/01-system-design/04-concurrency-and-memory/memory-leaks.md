**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/memory-leaks.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/memory-leaks.md)

# Yaddaş sızması (Memory leaks)

> Proqramın artıq lazım olmayan yaddaşı buraxmaması və getdikcə şişməsi.

## Sadə izah

Kitabxanadan kitab götürürsünüz, amma heç vaxt qaytarmırsınız. Bir gün rəflər boş qalır, halbuki kitabların çoxunu heç kim oxumur.

## Necə işləyir

1. Obyektə hələ də istinad varsa, sistem onu silə bilmir.
2. Adi səbəblər: silinməyən dinləyici, dayandırılmayan `setInterval`, bağlanmayan soket, limitsiz `Map` keşi.
3. Əlamət: yaddaş qrafiki mişar kimi deyil, pilləkən kimi qalxır.
4. Tapmaq üçün iki yaddaş şəkli (heap snapshot) götürülüb müqayisə olunur.

### Kod nümunəsi

```tsx
useEffect(() => {
  const socket = connect(roomId);
  const timer = setInterval(refresh, 5000);
  window.addEventListener("resize", onResize);
  return () => {                       // without this, every visit leaves garbage behind
    socket.close();
    clearInterval(timer);
    window.removeEventListener("resize", onResize);
  };
}, [roomId]);
```

## Real ssenari

Kuryer xəritəsi hər açılışda yeni canlı abunə yaradır, bağlananda silmir. Kuryer gündə 40 dəfə açır, axşam telefon qızır və tətbiq bağlanır. Bir `return () => …` sətri problemi həll edir.

## Nə vaxt lazımdır

- **Lazımdır:** proses günlərlə işləyir və ya ekran tez-tez açılıb-bağlanır
- **Hələ lazım deyil:** bir neçə saniyə işləyib bitən skript.

## AI burada nəyi səhv edir

- `useEffect` içində təmizləmə funksiyasını yazmır.
- Keş üçün `Map` yaradır və ölçüyə hədd qoymur.
- Problemi "hər gecə yenidən başlat" ilə gizlədir.

## Yoxlama siyahısı

- [ ] Hər abunənin ləğvi var
- [ ] Yaddaşdakı keşin maksimum ölçüsü var
- [ ] Yaddaş qrafiki izlənir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Memory leaks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find listeners, timers, subscriptions and sockets with no clean-up, caches with no size limit, and arrays that only grow
2. PLAN (wait for my approval): propose a clean-up or limit for each and a memory graph with an alert
3. TEST: open and close the same screen 100 times or run steady load for 30 minutes and expect memory to return to its starting level

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Understanding and Debugging Memory Leaks in Your Node.js Applications (I)](https://www.youtube.com/watch?v=hliOMEQRqf8) — node.js, 30:48 (EN)
- ▶ [Примеры утечек памяти в JavaScript](https://www.youtube.com/watch?v=HJSnq0z_cOE) — LN Master, 38:33 (RU)

**Əlaqəli mövzular:** [Zibil yığımı (GC)](garbage-collection.md) · [WebSocket-lər](../03-messaging-and-async/websockets.md) · [Keşləmə](../01-traffic-and-scalability/caching.md) · [Monitorinq](../07-observability-and-operations/monitoring.md)

---

← [Axın təhlükəsizliyi](thread-safety.md) · [Paralellik və yaddaş](README.md) · [Zibil yığımı (GC)](garbage-collection.md) →
