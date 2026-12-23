**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/exponential-backoff.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/exponential-backoff.md)

# Artan fasilə (Exponential backoff)

> Hər uğursuz cəhddən sonra gözləmə vaxtını artırmaq və ona təsadüfi hissə əlavə etmək.

## Sadə izah

Liftin düyməsini hər saniyə basmaq onu sürətləndirmir. Əvvəl 1, sonra 2, sonra 4 saniyə gözləyirsiniz. Növbədəki 100 nəfər eyni anda qapıya cummasın deyə hərə bir az fərqli vaxt seçir: buna jitter deyilir.

## Necə işləyir

1. Fasilə hər dəfə ikiqat artır: 0,5 → 1 → 2 → 4 saniyə.
2. Yuxarı hədd qoyulur, məsələn 30 saniyə.
3. Təsadüfi hissə (jitter) müştəriləri vaxt üzrə səpir.
4. Server `Retry-After` göndərirsə, o qalib gəlir.

### Kod nümunəsi

```ts
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function withBackoff<T>(fn: () => Promise<T>, tries = 4) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === tries - 1 || !isTemporary(err)) throw err;
      const ceiling = Math.min(30_000, 500 * 2 ** i); // 0.5s, 1s, 2s ... max 30s
      await sleep(Math.random() * ceiling);           // full jitter
    }
  }
}
```

## Real ssenari

Mobil tətbiqin serveri 1 dəqiqə dayanır. 20 000 telefon hər saniyə təkrar edir, server açılan kimi 20 000 sorğu eyni anda gəlir və o yenə çökür. Jitter ilə eyni sorğular 30 saniyəyə yayılır və server rahat qalxır.

## Nə vaxt lazımdır

- **Lazımdır:** çox müştəri eyni xidmətə təkrar sorğu göndərir
- **Hələ lazım deyil:** istifadəçi özü ekranda düymə basıb cavab gözləyir: bir sürətli təkrar yaxşıdır.

## AI burada nəyi səhv edir

- Fasiləni artırır, amma jitter qoymur: hamı yenə eyni anda gəlir.
- Yuxarı hədd qoymur və 10-cu cəhd saatlarla sonra olur.
- İstifadəçi gözlədiyi halda 2 dəqiqə səssizcə təkrar edir.

## Yoxlama siyahısı

- [ ] Fasilədə təsadüfi hissə var
- [ ] Yuxarı hədd və cəhd sayı var
- [ ] Bütün layihə bir funksiyanı istifadə edir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Exponential backoff" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find retry loops with a fixed or zero delay, no random part or no ceiling
2. PLAN (wait for my approval): propose one shared helper with base, factor, ceiling, jitter and Retry-After support
3. TEST: simulate 1,000 clients failing at the same second and show that their retries spread out

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Every engineer should know this (retries with jitter)](https://www.youtube.com/watch?v=yGO4Igb45V0) — Software Developer Diaries, 9:20 (EN)

**Əlaqəli mövzular:** [Təkrar cəhdlər](retries.md) · [Sorğu limiti](../01-traffic-and-scalability/rate-limiting.md) · [Dövrə açarı](circuit-breakers.md)

---

← [Təkrar cəhdlər](retries.md) · [Etibarlılıq və dözümlülük](README.md) · [İdempotentlik](idempotency.md) →
