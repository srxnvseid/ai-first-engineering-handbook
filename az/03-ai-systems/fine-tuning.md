**Azərbaycanca** · [English](../../en/03-ai-systems/fine-tuning.md) · [Русский](../../ru/03-ai-systems/fine-tuning.md)

# Fine-tuning

> Hazır modeli öz nümunələrinizlə əlavə öyrətmək ki, üslubu və davranışı dəyişsin.

## Sadə izah

Təcrübəli aşpaz işə götürürsünüz. Menyunu ona vərəqdə verirsiniz (prompt), anbarın siyahısını göstərirsiniz (RAG). Yalnız evinizin xüsusi üslubunu öyrənməsi lazımdırsa, bir ay yanında məşq etdirirsiniz (fine-tuning).

## Necə işləyir

1. Yüzlərlə "sual → ideal cavab" cütü yığılır.
2. Modelin kiçik əlavə hissəsi öyrədilir (LoRA), hamısı yox.
3. Nəticə görülməmiş nümunələrdə yoxlanılır.
4. Fakt öyrətmək üçün pis üsuldur: fakt dəyişəndə modeli yenidən öyrətmək lazımdır, RAG isə sadəcə sənədi dəyişir.

```mermaid
flowchart LR
A[Prompt] -->|fakt çatmır| B[RAG]
A -->|forma sabit deyil| C[Nümunə + sxem]
C -->|hələ də bəs etmir| D[Fine-tuning]
```

## Real ssenari

Şirkət məhsul kataloqunu modelə "öyrətmək" istəyir, 3 həftə və 2 000 dollar xərcləyir. Bir ay sonra qiymətlər dəyişir və model köhnəsini deyir. RAG iki günə qurulur. Fine-tuning isə başqa işdə qazandırır: gündə 200 000 qısa təsnifat üçün kiçik modelin öyrədilməsi.

## Nə vaxt lazımdır

- **Lazımdır:** çox təkrarlanan dar iş, xüsusi üslub, kiçik modelin gücləndirilməsi
- **Hələ lazım deyil:** faktlar dəyişir və ya 500-dən az nümunə var.

## AI burada nəyi səhv edir

- "Modeli öz məlumatınızla öyrədin" deyir, sizə isə RAG lazımdır.
- Sınaq nümunələrini öyrətmə dəstinə qarışdırır və nəticə yaxşı görünür.
- Yeni model çıxanda işin yenidən görülməli olduğunu demir.

## Yoxlama siyahısı

- [ ] Əvvəl prompt və RAG sınanıb
- [ ] Ayrıca yoxlama dəsti var
- [ ] Yenidən öyrətmənin sahibi və büdcəsi bilinir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Fine-tuning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): show what a good prompt with examples, a schema and RAG already reach on the eval and what exactly still fails
2. PLAN (wait for my approval): only if the failure is style, format or a narrow repeated task with 500 or more good examples, plan data cleaning, a small LoRA trial, cost and who retrains it
3. TEST: compare the tuned model and the best prompt on cases neither has seen

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [RAG vs Fine-Tuning vs Prompt Engineering: Optimizing AI Models](https://www.youtube.com/watch?v=zYGDpG-pTho) — IBM Technology, 13:10 (EN)

**Əlaqəli mövzular:** [RAG (sənədə əsaslanan cavab)](rag.md) · [Evals (AI yoxlaması)](evals.md) · [Prompt yazmaq](prompt-engineering.md) · [Lokal modellər](local-models.md) · [Pulsuz datasetlər](../12-open-source/datasets.md)

---

← [Axınla cavab](streaming-ux.md) · [AI sistemləri](README.md) · [Modelin serverdə işlədilməsi](inference-serving.md) →
