**Azərbaycanca** · [English](../../../en/01-system-design/10-cost-and-serverless/serverless-limits.md) · [Русский](../../../ru/01-system-design/10-cost-and-serverless/serverless-limits.md)

# Serverless limitləri (Serverless limits)

> Serverless funksiyanın vaxt, yaddaş, ölçü və bağlantı həddləri.

## Sadə izah

Taksi qısa yol üçün əladır. Amma ev köçürmək üçün yük maşını lazımdır: taksi nə qədər yaxşı olsa da, divan sığmır.

## Necə işləyir

1. **Vaxt:** funksiya müəyyən saniyədən sonra kəsilir.
2. **Ölçü:** sorğu gövdəsi və paket məhduddur (Vercel-də gövdə təxminən 4,5 MB).
3. **Vəziyyət:** yaddaş və disk növbəti çağırışda olmaya bilər.
4. **Paralellik:** minlərlə nüsxə bazanı boğa bilər. Limitlər tez-tez dəyişir, rəsmi səhifəyə baxın.

```mermaid
flowchart TB
Q{ İş nə qədər çəkir? } -->|saniyələr| F[Serverless]
Q -->|dəqiqələr| W[Növbə / workflow]
Q -->|saatlar, GPU| C[Konteyner və ya server]
```

## Real ssenari

İstifadəçi 60 MB video yükləyir, API `413` verir. AI limiti artırmağa çalışır, amma o, dəyişmir. Düzgün yol: brauzer faylı birbaşa R2-yə yükləyir (imzalı link), funksiya isə yalnız ünvanı alır və növbəyə iş qoyur.

## Nə vaxt lazımdır

- **Lazımdır:** fayl, video, uzun AI işi və ya canlı bağlantı var
- **Hələ lazım deyil:** qısa API cavabları: serverless ideal seçimdir.

## AI burada nəyi səhv edir

- Uzun AI işini bir sorğunun içində edir.
- Fayl məzmununu funksiyadan keçirir, birbaşa yükləmə əvəzinə.
- Nəticəni `/tmp` qovluğunda saxlayıb sonrakı sorğuda axtarır.

## Yoxlama siyahısı

- [ ] Ən uzun iş limitin yarısından azdır və ya növbədədir
- [ ] Böyük fayllar birbaşa yaddaşa gedir
- [ ] Paralel nüsxələrə hədd var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Serverless limits" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list functions with their run time, memory, body size, temporary files, open connections and parallel copies, and compare each with the current official limits of the platform
2. PLAN (wait for my approval): move long or stateful work to a queue, workflow or container and set a cap on parallel copies
3. TEST: run the largest realistic input and check that it finishes or fails with a clear message

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Serverless was a big mistake... says Amazon](https://www.youtube.com/watch?v=qQk94CjRvIs) — Fireship, 3:48 (EN)
- ▶ [Что такое SERVERLESS или БЕССЕРВЕРНАЯ архитектура #development #программирование #разработка](https://www.youtube.com/watch?v=T8x7x4YMsOI) — Хочу вАйти, 14:46 (RU)

**Əlaqəli mövzular:** [Soyuq başlanğıc](cold-starts.md) · [Mesaj növbələri](../03-messaging-and-async/message-queues.md) · [Xərcin azaldılması](cost-optimization.md) · [Bağlantı hovuzu](../05-databases-and-data/connection-pooling.md)

---

← [Soyuq başlanğıc](cold-starts.md) · [Xərc və serverless](README.md)
