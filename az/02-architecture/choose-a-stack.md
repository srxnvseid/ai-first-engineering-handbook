**Azərbaycanca** · [English](../../en/02-architecture/choose-a-stack.md) · [Русский](../../ru/02-architecture/choose-a-stack.md)

# Texnologiya seçimi (Choosing a stack)

> Layihəyə uyğun dil, baza və xidmətləri tələblərə görə, dəbə görə yox, seçmək.

## Sadə izah

Bazara velosipedlə, köçməyə yük maşını ilə gedilir. Ən güclü maşın yox, yola uyğun olanı lazımdır. Üstəlik sürməyi bacardığınız.

## Necə işləyir

1. Bildiyinizdən başlayın: yeni layihədə bir yenilik kifayətdir.
2. Darıxdırıcı və geniş yayılmış seçin: AI onu daha yaxşı bilir, cavabı tez tapılır.
3. Qiymətə bu günkü və 10 qat yükdə baxın.
4. Çıxışı yoxlayın: məlumatı götürüb getmək olurmu?
5. Ən riskli hissəni bir günə sınayın.

```mermaid
flowchart TB
Q1{ Məzmun dəyişmir? } -->|hə| A[Statik sayt, 0 $]
Q1 -->|yox| Q2{ Hesab və baza lazımdır? }
Q2 -->|hə| B[Next.js + Supabase]
B --> Q3{ Uzun iş və ya GPU? }
Q3 -->|hə| C[+ növbə / konteyner]
Q3 -->|yox| D[Kifayətdir]
```

## Real ssenari

Bir nəfər dil öyrənmə tətbiqi qurur. AI Kubernetes, Kafka və Go təklif edir. O isə Next.js, Supabase və Cloudflare R2 seçir: ilk ay 0 dollar, 3 həftəyə buraxılış. 5 000 istifadəçidə xərc təxminən 45 dollar olur və heç nəyi dəyişmək lazım gəlmir.

## Nə vaxt lazımdır

- **Lazımdır:** yeni layihə və ya xidmət dəyişəndə
- **Hələ lazım deyil:** işləyən stack var və problemi yoxdur: toxunmayın.

## AI burada nəyi səhv edir

- Ən populyar yox, təlim məlumatında ən çox gördüyü köhnə versiyanı təklif edir.
- Bağlanan xidməti məsləhət görür (məsələn, InsForge-un hostinqi 31 mart 2027-də bağlanır).
- Kiçik layihəyə böyük şirkət həlli verir.

## Yoxlama siyahısı

- [ ] Seçimin səbəbi bir cümlə ilə yazılıb
- [ ] Son yenilənmə tarixi yoxlanılıb
- [ ] Məlumatı ixrac etmək mümkündür

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Choosing a stack" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the languages, services and accounts I already have, what I know well, and what the project truly needs
2. PLAN (wait for my approval): compare at most three stacks by time to first release, monthly cost at my numbers, how easy it is to leave, and how well AI tools know it, then recommend one
3. TEST: build the riskiest feature first as a one-day trial on the chosen stack

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [System Design Concepts Course and Interview Prep](https://www.youtube.com/watch?v=F2FmTdLtb_4) — freeCodeCamp.org, 53:38 (EN)
- ▶ [Первая часть гайда по System Design (все IT направления) / Пройти интервью на Middle+](https://www.youtube.com/watch?v=PgC7LzIG29k) — Антон Назаров I Осознанная Меркантильность, 1:25:05 (RU)

**Əlaqəli mövzular:** [Əvvəl tələblər](requirements-first.md) · [Gücün hesablanması](capacity-planning.md) · [Monolit və mikroservislər](monolith-and-microservices.md)

---

← [Gücün hesablanması](capacity-planning.md) · [Arxitektura və sistemli düşüncə](README.md) · [Monolit və mikroservislər](monolith-and-microservices.md) →
