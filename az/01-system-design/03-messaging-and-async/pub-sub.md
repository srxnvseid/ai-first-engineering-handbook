**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/pub-sub.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/pub-sub.md)

# Pub/Sub (nəşr və abunə)

> Bir hadisəni elan etmək və onunla maraqlanan hamının eşitməsi.

## Sadə izah

Radio kimi: aparıcı bir dəfə danışır, neçə nəfərin dinlədiyini bilmir. Yeni dinləyici radionu açır, aparıcının heç nə dəyişməsinə ehtiyac yoxdur.

## Necə işləyir

1. Nəşr edən mövzuya (topic) mesaj göndərir.
2. Hər abunəçi öz surətini alır. Növbədə isə mesajı yalnız bir işçi alır.
3. Yeni abunəçi əlavə etmək nəşr edənin kodunu dəyişmir.
4. Redis Pub/Sub mesajı saxlamır: o an qoşulmayan itirir. Google Pub/Sub, Kafka və Redis Streams isə saxlayır.

```mermaid
flowchart LR
O[Sifariş yarandı] --> T((Topic))
T --> E[Email]
T --> S[Anbar]
T --> A[Analitika]
```

## Real ssenari

Sifariş yarananda kod ardıcıl olaraq e-poçt, anbar və analitikanı çağırır. Analitika donanda sifariş də donur. Pub/Sub ilə sifariş yalnız "sifariş yarandı" deyir, qalanları özləri eşidir. Analitika dayansa, satış davam edir.

## Nə vaxt lazımdır

- **Lazımdır:** bir hadisəyə bir neçə xidmət reaksiya verir
- **Hələ lazım deyil:** yalnız bir yer reaksiya verir: adi funksiya çağırışı daha aydındır.

## AI burada nəyi səhv edir

- Redis Pub/Sub ilə vacib mesaj göndərir və itən mesajları nəzərə almır.
- Hadisədə əmr yazır ("e-poçt göndər"), fakt əvəzinə ("sifariş yarandı").
- Abunəçilərin sırasına güvənir.

## Yoxlama siyahısı

- [ ] Hansı mesajın itə biləcəyi bilinir
- [ ] Hadisə adı baş vermiş faktdır
- [ ] Bir abunəçinin xətası digərinə mane olmur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Pub/Sub" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list events that several parts of the system react to and where they are called directly today
2. PLAN (wait for my approval): choose topics, the event shape, and which subscribers may miss a message
3. TEST: stop one subscriber, publish events, start it again and check whether it catches up as intended

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is the Publisher Subscriber Model?](https://www.youtube.com/watch?v=FMhbR_kQeHw) — Gaurav Sen, 11:25 (EN)

**Əlaqəli mövzular:** [Mesaj növbələri](message-queues.md) · [Hadisə əsaslı arxitektura](event-driven-architecture.md) · [WebSocket-lər](websockets.md)

---

← [Mesaj növbələri](message-queues.md) · [Mesajlaşma və asinxron iş](README.md) · [Hadisə əsaslı arxitektura](event-driven-architecture.md) →
