**Azərbaycanca** · [English](../../en/05-google-cloud/README.md) · [Русский](../../ru/05-google-cloud/README.md)

# Google Cloud və Gemini

> Ən faydalı 20 API, pulsuz hədləri və AI Studio ilə korporativ platforma arasındakı fərq.

Yoxlanılıb: 23 dekabr 2026. [Pulsuz hədlər](https://cloud.google.com/free) · [Qiymətlər](https://cloud.google.com/pricing)

## Ən faydalı 20 API

| # | API | Nə üçün | Pulsuz hədd |
| --- | --- | --- | --- |
| 1 | [Gemini API](https://ai.google.dev) | Mətn, şəkil, səs, video anlayan model | Flash modelləri üçün pulsuz plan |
| 2 | [Maps JavaScript API](https://developers.google.com/maps/documentation/javascript) | Saytda xəritə | ayda 10 000 yükləmə |
| 3 | [Places API](https://developers.google.com/maps/documentation/places/web-service) | Ünvan tamamlama, yer məlumatı | ayda 1 000–10 000, növə görə |
| 4 | [Routes API](https://developers.google.com/maps/documentation/routes) | Yol, məsafə, çatma vaxtı | ayda 5 000–10 000 |
| 5 | [Google Sign-In (OAuth)](https://developers.google.com/identity) | «Google ilə daxil ol» | pulsuz |
| 6 | [Gmail API](https://developers.google.com/workspace/gmail/api) | Məktub oxumaq və göndərmək | pulsuz, kvota ilə |
| 7 | [Calendar API](https://developers.google.com/workspace/calendar) | Rezervi təqvimə yazmaq | pulsuz, kvota ilə |
| 8 | [Sheets API](https://developers.google.com/workspace/sheets/api) | Cədvəl sadə admin panel kimi | pulsuz, kvota ilə |
| 9 | [Drive API](https://developers.google.com/workspace/drive/api) | Fayl və qovluqlar | pulsuz, kvota ilə |
| 10 | [YouTube Data API](https://developers.google.com/youtube/v3) | Video axtarışı, yükləmə, statistika | gündə 10 000 vahid, 100 axtarış, 100 yükləmə |
| 11 | [Cloud Translation](https://cloud.google.com/translate) | Kütləvi tərcümə | ayda 500 000 simvol |
| 12 | [Speech-to-Text](https://cloud.google.com/speech-to-text) | Səsi mətnə çevirmək | sonra $0,016/dəq |
| 13 | [Text-to-Speech](https://cloud.google.com/text-to-speech) | Mətni səsləndirmək | səs növünə görə |
| 14 | [Vision API](https://cloud.google.com/vision) | Şəkildə mətn, obyekt, uyğunsuz məzmun | ayda 1 000 |
| 15 | [Document AI](https://cloud.google.com/document-ai) | Skan, faktura, forma oxumaq | OCR $1,50/1 000 səhifə |
| 16 | [Cloud Run](https://cloud.google.com/run) | Konteyneri server olmadan işlətmək | ayda 2M sorğu |
| 17 | [Cloud Storage](https://cloud.google.com/storage) | Fayl yaddaşı | 5 GB (ABŞ regionları) |
| 18 | [Firebase + FCM](https://firebase.google.com) | Mobil bildiriş, giriş, baza | FCM pulsuz |
| 19 | [BigQuery](https://cloud.google.com/bigquery) | Böyük məlumat üzərində SQL analiz | ayda 1 TiB sorğu, 10 GiB |
| 20 | [Pub/Sub](https://cloud.google.com/pubsub) | Sistemlər arasında mesajlar | ayda 10 GiB |

Yeni hesaba 90 gün üçün $300 kredit verilir. Kart tələb olunur.

## AI Studio, yoxsa korporativ platforma?

**Vertex AI** adı dəyişib: indi **Gemini Enterprise Agent Platform** adlanır. Köhnə sənədlərdə və SDK-larda «Vertex» sözünə hələ rast gələcəksiniz.

| | Google AI Studio + Gemini API | Agent Platform (Vertex AI) |
| --- | --- | --- |
| Kimə | Tək nəfər, startap, sınaq | Şirkət, tələbləri olan sahə |
| Giriş | API açarı, 2 dəqiqə | Cloud layihəsi, IAM, xidmət hesabı |
| Pulsuz | Flash üçün var | $300 kredit |
| Məlumat | Pulsuz planda məhsulu yaxşılaşdırmaq üçün istifadə oluna bilər | Region seçimi, şirkət nəzarəti |
| Əlavə | Prompt sınağı, səs və şəkil sahəsi | Model bağçası, agentlər, öyrətmə, qiymətləndirmə |

**Tövsiyə:** AI Studio ilə başlayın. Müqavilə, region və ya IAM tələbi yarananda keçin: `@google/genai` kitabxanası hər ikisi ilə işləyir.

## İlk layihə: 6 addım

1. [console.cloud.google.com](https://console.cloud.google.com) → yeni layihə yaradın (hər tətbiqə ayrı).
2. **Billing → Budgets & alerts** → məsələn, $10 büdcə və 50%, 90%, 100% bildirişi. **Bu yalnız xəbər verir, xərci dayandırmır.**
3. **APIs & Services → Library** → yalnız lazım olan API-ni yandırın.
4. **Credentials → API key** → **Application restrictions** (saytınızın ünvanı) və **API restrictions** (yalnız bu API).
5. **Quotas** → gündəlik həddi azaldın: açar sızsa, zərər məhdud olar.
6. Açarı serverin gizli dəyişəninə yazın. Brauzerdə yalnız ünvana görə məhdudlaşdırılmış Maps açarı ola bilər.

## Nümunə: AI Studio açarı ilə Gemini

```ts
// npm install @google/genai      key: aistudio.google.com -> Get API key -> GEMINI_API_KEY
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
const res = await ai.models.generateContent({
  model: process.env.GEMINI_MODEL!,      // copy the current name from ai.google.dev/gemini-api/docs/models
  contents: "Bu rəyi bir cümlə ilə xülasə et: ...",
});
console.log(res.text);
```

## Nümunə: konteyneri Cloud Run-da işə salmaq

```powershell
gcloud auth login
gcloud config set project MY_PROJECT_ID
gcloud run deploy my-api --source . --region europe-west3 --allow-unauthenticated --max-instances 3
```

`--max-instances 3` hücum və ya səhv zamanı hesabı məhdudlaşdırır. `--allow-unauthenticated` xidməti hamıya açır: daxili xidmətlər üçün yazmayın.

## Tez-tez olan səhvlər

- Məhdudlaşdırılmamış API açarı GitHub-a düşür. Dərhal silin və yenisini yaradın, commit-i silmək kifayət deyil.
- Places API-dən bütün sahələri istəmək. Yalnız lazım olan sahələri yazın: qiymət sahələrə görə dəyişir.
- OAuth tətbiqini «Testing» rejimində saxlamaq: yalnız əlavə etdiyiniz istifadəçilər daxil ola bilir.
- Gmail-in tam oxuma icazəsini istəmək: Google yoxlaması uzun və ödənişli ola bilər. Göndərmək üçün [Resend](../04-services/email-sms-whatsapp.md) sadədir.

- ▶ [Google AI Studio for Beginners](https://www.youtube.com/watch?v=IHOJUJjZbzc) — Google Cloud Tech, 2:34 (EN)
- ▶ [Introduction to Vertex AI Agent Engine](https://www.youtube.com/watch?v=NrgoZLcY3Kk) — Google Cloud Tech, 5:26 (EN)
- ▶ [Google Maps JavaScript API Tutorial](https://www.youtube.com/watch?v=Zxf1mnP5zcw) — Traversy Media, 27:27 (EN)
- ▶ [Bulud Texnologiyası Nədir ? (What is cloud computing ?) ⚙️](https://www.youtube.com/watch?v=rdkW_t4dGE8) — Technomen, 4:54 (AZ)

---

[Əsas səhifə](../../README.md)
