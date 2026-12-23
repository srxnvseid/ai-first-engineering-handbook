[Azərbaycanca](../../az/05-google-cloud/README.md) · **English** · [Русский](../../ru/05-google-cloud/README.md)

# Google Cloud and Gemini

> The 20 most useful APIs, their free limits, and the difference between AI Studio and the enterprise platform.

Checked: 23 December 2026. [Free tier](https://cloud.google.com/free) · [Prices](https://cloud.google.com/pricing)

## The 20 most useful APIs

| # | API | What for | Free limit |
| --- | --- | --- | --- |
| 1 | [Gemini API](https://ai.google.dev) | A model for text, images, audio and video | Free plan for Flash models |
| 2 | [Maps JavaScript API](https://developers.google.com/maps/documentation/javascript) | A map on your site | 10,000 loads a month |
| 3 | [Places API](https://developers.google.com/maps/documentation/places/web-service) | Address autocomplete, place details | 1,000–10,000 a month by type |
| 4 | [Routes API](https://developers.google.com/maps/documentation/routes) | Route, distance, arrival time | 5,000–10,000 a month |
| 5 | [Google Sign-In (OAuth)](https://developers.google.com/identity) | "Sign in with Google" | free |
| 6 | [Gmail API](https://developers.google.com/workspace/gmail/api) | Read and send mail | free, with quotas |
| 7 | [Calendar API](https://developers.google.com/workspace/calendar) | Put bookings in a calendar | free, with quotas |
| 8 | [Sheets API](https://developers.google.com/workspace/sheets/api) | A sheet as a simple admin panel | free, with quotas |
| 9 | [Drive API](https://developers.google.com/workspace/drive/api) | Files and folders | free, with quotas |
| 10 | [YouTube Data API](https://developers.google.com/youtube/v3) | Search, upload, statistics | 10,000 units, 100 searches, 100 uploads a day |
| 11 | [Cloud Translation](https://cloud.google.com/translate) | Bulk translation | 500,000 characters a month |
| 12 | [Speech-to-Text](https://cloud.google.com/speech-to-text) | Turn speech into text | then $0.016/min |
| 13 | [Text-to-Speech](https://cloud.google.com/text-to-speech) | Turn text into speech | depends on the voice |
| 14 | [Vision API](https://cloud.google.com/vision) | Text, objects, unsafe content in images | 1,000 a month |
| 15 | [Document AI](https://cloud.google.com/document-ai) | Read scans, invoices, forms | OCR $1.50/1,000 pages |
| 16 | [Cloud Run](https://cloud.google.com/run) | Run a container without a server | 2M requests a month |
| 17 | [Cloud Storage](https://cloud.google.com/storage) | File storage | 5 GB (US regions) |
| 18 | [Firebase + FCM](https://firebase.google.com) | Mobile push, login, database | FCM is free |
| 19 | [BigQuery](https://cloud.google.com/bigquery) | SQL analytics on big data | 1 TiB of queries, 10 GiB a month |
| 20 | [Pub/Sub](https://cloud.google.com/pubsub) | Messages between systems | 10 GiB a month |

New accounts get $300 of credit for 90 days. A card is required.

## AI Studio or the enterprise platform?

**Vertex AI** has a new name: it is now the **Gemini Enterprise Agent Platform**. You will still see "Vertex" in older docs and SDKs.

| | Google AI Studio + Gemini API | Agent Platform (Vertex AI) |
| --- | --- | --- |
| For | One person, a startup, a trial | A company, a regulated field |
| Access | An API key, 2 minutes | A Cloud project, IAM, service account |
| Free | Yes, for Flash | $300 credit |
| Data | On the free plan it may be used to improve products | Region choice, company controls |
| Extras | Prompt playground, voice and image tools | Model garden, agents, tuning, evaluation |

**Advice:** Start with AI Studio. Move when a contract, region or IAM requires it: the `@google/genai` library works with both.

## First project: 6 steps

1. [console.cloud.google.com](https://console.cloud.google.com) → create a new project (one per app).
2. **Billing → Budgets & alerts** → for example a $10 budget with alerts at 50%, 90%, 100%. **It only warns; it does not stop spending.**
3. **APIs & Services → Library** → enable only the API you need.
4. **Credentials → API key** → **Application restrictions** (your site's address) and **API restrictions** (only this API).
5. **Quotas** → lower the daily limit so a leaked key does limited harm.
6. Store the key as a server secret. Only a Maps key restricted by address may be in the browser.

## Example: Gemini with an AI Studio key

```ts
// npm install @google/genai      key: aistudio.google.com -> Get API key -> GEMINI_API_KEY
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
const res = await ai.models.generateContent({
  model: process.env.GEMINI_MODEL!,      // copy the current name from ai.google.dev/gemini-api/docs/models
  contents: "Summarise this review in one sentence: ...",
});
console.log(res.text);
```

## Example: run a container on Cloud Run

```powershell
gcloud auth login
gcloud config set project MY_PROJECT_ID
gcloud run deploy my-api --source . --region europe-west3 --allow-unauthenticated --max-instances 3
```

`--max-instances 3` limits the bill during an attack or a bug. `--allow-unauthenticated` opens the service to everyone: leave it out for internal services.

## Common mistakes

- An unrestricted API key ends up on GitHub. Delete it at once and create a new one; removing the commit is not enough.
- Asking the Places API for every field. Request only what you need: the price depends on the fields.
- Leaving the OAuth app in "Testing": only the users you added can sign in.
- Asking for full Gmail read access: Google's review can be long and paid. To send mail, [Resend](../04-services/email-sms-whatsapp.md) is simpler.

- ▶ [Google AI Studio for Beginners](https://www.youtube.com/watch?v=IHOJUJjZbzc) — Google Cloud Tech, 2:34 (EN)
- ▶ [Introduction to Vertex AI Agent Engine](https://www.youtube.com/watch?v=NrgoZLcY3Kk) — Google Cloud Tech, 5:26 (EN)
- ▶ [Google Maps JavaScript API Tutorial](https://www.youtube.com/watch?v=Zxf1mnP5zcw) — Traversy Media, 27:27 (EN)

---

[Home](../../README.en.md)
