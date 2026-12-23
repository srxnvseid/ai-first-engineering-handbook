**Azərbaycanca** · [English](../../en/03-ai-systems/README.md) · [Русский](../../ru/03-ai-systems/README.md)

# AI sistemləri

> Dil modelindən işləyən məhsula: kontekst, axtarış, alətlər, agentlər, yoxlama və xərc.

![AI sistemləri](../../assets/ai-stack.az.svg)

Model məhsulun yalnız bir hissəsidir. Keyfiyyəti adətən ətrafındakılar müəyyən edir: ona nə göstərirsiniz, hansı alətləri verirsiniz, cavabı necə yoxlayırsınız.

**Oxuma sırası:** əvvəl tokenlər və kontekst, sonra promptlar və strukturlu cavab, sonra RAG və alətlər, ən sonda agentlər. Agentlə başlamaq ən çox yayılmış səhvdir.

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Tokenlər və kontekst](tokens-and-context.md) | Modelin mətni oxuma vahidi (token) və bir dəfəyə görə bildiyi hissə (kontekst). |
| 2 | [Prompt yazmaq](prompt-engineering.md) | Modelə nə istədiyinizi, hansı faktlarla və hansı formada istədiyinizi aydın yazmaq. |
| 3 | [Kontekst mühəndisliyi](context-engineering.md) | Modelin hər addımda məhz lazım olan məlumatı görməsini təmin etmək. |
| 4 | [Strukturlu cavab](structured-output.md) | Modelin sərbəst mətn yox, proqramın oxuya biləcəyi sabit sahələrlə cavab verməsi. |
| 5 | [Embedding (mənanın rəqəmi)](embeddings.md) | Mətnin mənasını rəqəmlər siyahısına çevirmək ki, oxşar mənalar yaxın düşsün. |
| 6 | [Vektor axtarışı](vector-search.md) | Milyonlarla embedding arasından suala ən yaxın olanları tez tapmaq. |
| 7 | [RAG (sənədə əsaslanan cavab)](rag.md) | Model cavab verməzdən əvvəl sizin sənədlərinizdən lazımi hissəni tapıb ona göstərmək. |
| 8 | [Alət çağırışı](tool-calling.md) | Modelin sizin funksiyalarınızı seçib çağırması: bazaya baxmaq, hesablamaq, göndərmək. |
| 9 | [MCP](mcp.md) | AI proqramlarını alətlərə və məlumata qoşmaq üçün ortaq standart. |
| 10 | [AI agentlər](agents.md) | Məqsədi alıb növbəti addımı özü seçən, alət işlədən və nəticəni yoxlayan proqram. |
| 11 | [Çoxagentli sistem](multi-agent.md) | Böyük işi hər birinin öz konteksti olan bir neçə agent arasında bölmək. |
| 12 | [Agent yaddaşı](agent-memory.md) | Sessiyalar arasında qalmalı olan bilikləri faylda və ya bazada saxlamaq. |
| 13 | [Evals (AI yoxlaması)](evals.md) | AI cavablarının keyfiyyətini hiss ilə yox, real nümunələr üzərində ölçmək. |
| 14 | [Prompt injection](prompt-injection.md) | Modelin oxuduğu mətnin içinə gizlədilmiş əmrin onun davranışını dəyişməsi. |
| 15 | [Model seçimi və yönləndirmə](model-routing.md) | Hər işə uyğun modeli seçmək və biri işləməyəndə başqasına keçmək. |
| 16 | [Prompt keşi və AI xərci](prompt-caching-and-cost.md) | Təkrarlanan promptu hər dəfə tam qiymətə göndərməmək və AI hesabını idarə etmək. |
| 17 | [Axınla cavab](streaming-ux.md) | Cavabı tam hazır olana qədər gözlətmədən, yazıldıqca göstərmək. |
| 18 | [Fine-tuning](fine-tuning.md) | Hazır modeli öz nümunələrinizlə əlavə öyrətmək ki, üslubu və davranışı dəyişsin. |
| 19 | [Modelin serverdə işlədilməsi](inference-serving.md) | Açıq modeli öz və ya kirayə GPU-da API kimi işlətmək. |
| 20 | [Lokal modellər](local-models.md) | Modeli internet və ödəniş olmadan öz kompüterinizdə işlətmək. |
| 21 | [AI-ın izlənməsi](llm-observability.md) | Hər AI çağırışında nə göndərildiyini, nə qayıtdığını və neçəyə başa gəldiyini görmək. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Uydurulan endirim

Dəstək botu müştəriyə olmayan endirimi vəd edir, şirkət onu ödəməli olur. **Həll:** cavab yalnız sənəddən, mənbə göstərməklə; pul məsələsində insan təsdiqi.

### Gecə dövrəsi

Agent xəta alır, yenidən cəhd edir, 6 saatda 1 900 dollar xərcləyir. **Həll:** addım limiti, xərc limiti və eyni xətada dayanma.

### Sakit pisləşmə

Yeni modelə keçilir, 5 sualla yoxlanılır, "yaxşıdır". Bir həftə sonra qaytarma məktublarının üçdə biri səhv kateqoriyadadır. **Həll:** 50 real nümunədən ibarət yoxlama dəsti.

## Azərbaycanca video

- ▶ [Süni İntellekt Dərsləri - 1.1 Süni İntellekt nədir? – AI necə işləyir? – Microsoft 365 Copilot](https://www.youtube.com/watch?v=SVk0NsWn_J8) — Handex, 11:05
- ▶ [Prompt Nədir? Prompt Mühəndisliyi Nədir? (Ən Sadə İzah)](https://www.youtube.com/watch?v=esRKN_bQk3g) — Logolumos ⚡, 2:13

---

[Əsas səhifə](../../README.md)
