**Azərbaycanca** · [English](../../en/03-ai-systems/embeddings.md) · [Русский](../../ru/03-ai-systems/embeddings.md)

# Embedding (mənanın rəqəmi) (Embeddings)

> Mətnin mənasını rəqəmlər siyahısına çevirmək ki, oxşar mənalar yaxın düşsün.

## Sadə izah

Kitabxanada kitablar mövzuya görə düzülüb: yemək kitabları bir küncdə, avtomobillər o birində. Embedding hər cümləyə mənasına görə rəfdə yer verir.

## Necə işləyir

1. Mətn modelə gedir, o, məsələn, 768 rəqəm qaytarır.
2. "Pulu geri istəyirəm" və "refund" fərqli sözlərdir, amma rəqəmləri yaxındır.
3. Yaxınlıq bucaqla ölçülür (cosine).
4. Dəqiq nömrə, kod və ad üçün embedding zəifdir: orada adi axtarış yaxşıdır.

### Kod nümunəsi

```ts
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({});

// The same model and size must be used for documents and for questions
export async function embed(text: string, kind: "query" | "document", title = "none") {
  const contents = kind === "query" ? `task: search result | query: ${text}` : `title: ${title} | text: ${text}`;
  const res = await ai.models.embedContent({
    model: "gemini-embedding-2",
    contents,
    config: { outputDimensionality: 768 },
  });
  return res.embeddings![0].values!;
}
```

## Real ssenari

Mağaza axtarışında "toy üçün ayaqqabı" yazılır, məhsulda isə bu söz yoxdur: "klassik lak tufli". Adi axtarış 0 nəticə verir, embedding düzgün məhsulu tapır. 5 000 məhsulun embeddingi bir dəfə, bir neçə sentə hazırlanır.

## Nə vaxt lazımdır

- **Lazımdır:** mənaya görə axtarış, oxşar məhsul, təkrar mətnlərin tapılması
- **Hələ lazım deyil:** dəqiq nömrə və ya ad axtarışı.

## AI burada nəyi səhv edir

- Sənədləri bir, sualları başqa modellə çevirir: nəticə mənasız olur.
- Mətn dəyişəndə embeddingi yeniləmir.
- Bütün 30 səhifəlik faylı bir vektora salır.

## Yoxlama siyahısı

- [ ] Modelin adı və ölçüsü bazada yazılıb
- [ ] Mətn dəyişəndə yenidən hesablanır
- [ ] Real suallarla ölçülüb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Embeddings" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find where embeddings are created and check that documents and questions use the same model and size, that text is cleaned, and that changed text is embedded again
2. PLAN (wait for my approval): propose model, size, batching, stored model name and a re-embedding plan
3. TEST: take 30 real questions with known answers and measure how often the right document is in the first five

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What are Word Embeddings?](https://www.youtube.com/watch?v=wgfSDrqYMJ4) — IBM Technology, 8:38 (EN)
- ▶ [Эмбеддинги на пальцах: рисуем 3D-карту смыслов](https://www.youtube.com/watch?v=H24AMEMyO38) — Скрытый слой, 10:04 (RU)

**Əlaqəli mövzular:** [Vektor axtarışı](vector-search.md) · [RAG (sənədə əsaslanan cavab)](rag.md) · [Keşləmə](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Strukturlu cavab](structured-output.md) · [AI sistemləri](README.md) · [Vektor axtarışı](vector-search.md) →
