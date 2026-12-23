**Azərbaycanca** · [English](../../en/10-marketing-media/voice-and-music.md) · [Русский](../../ru/10-marketing-media/voice-and-music.md)

# Səs və musiqi

> Diktor səsi, dublyaj və fon musiqisi: Azərbaycan, rus və ingilis dillərində.

| Alət | Nə üçün | Qiymət |
| --- | --- | --- |
| [ElevenLabs](https://elevenlabs.io) | Ən təbii səslər, klonlama, dublyaj, musiqi, səsli agent | 10 000 kredit pulsuz, $6-dan |
| [Google AI Studio](https://aistudio.google.com) (Gemini TTS) | Üslubu sözlə izah etmək, iki nəfərlik dialoq | pulsuz sınaq |
| [Gemini Notebook](https://notebooklm.google.com) (əvvəlki NotebookLM) | Sənəddən podkast və video xülasə | pulsuz plan var |

## ElevenLabs API ilə

```ts
// npm install @elevenlabs/elevenlabs-js        key: ELEVENLABS_API_KEY
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

const elevenlabs = new ElevenLabsClient();
const lines = {
  az: "Müştəri özü yazılır, xatırlatma özü gedir.",
  ru: "Клиент записывается сам, напоминание уходит само.",
  en: "Clients book themselves. The reminder sends itself.",
};

for (const [lang, text] of Object.entries(lines)) {
  const audio = await elevenlabs.textToSpeech.convert(process.env.VOICE_ID!, { text, modelId: "eleven_v4" });
  await pipeline(Readable.fromWeb(audio as any), createWriteStream(`voice-${lang}.mp3`));
}
```

`VOICE_ID`-ni ElevenLabs-in Voice Library bölməsindən götürün. Eyni səs hər üç dildə danışa bilir.

## Səs təbii çıxsın deyə

- Danışıq dilində yazın və ucadan oxuyun. Nəfəsiniz çatmırsa, cümləni bölün.
- Rəqəm və qısaltmaları sözlə yazın: "14" yox, "on dörd".
- Brend adını necə oxunursa, elə yazıb sınayın.
- Azərbaycan dilində mütləq ana dili olan biri qulaq assın: vurğu səhvləri qalır.
- Musiqi səsdən təxminən 15–20 dB aşağı olsun.

- ▶ [Generate Image & Video with ElevenLabs (Full Tutorial)](https://www.youtube.com/watch?v=BmMxkpm12vc) — ElevenLabs, 7:26 (EN)
- ▶ [ElevenLabs — полный обзор всех функций! Голос, музыка, видео, дубляж, аудиокниги](https://www.youtube.com/watch?v=BUTGctCAdwo) — Yevgeniy Kovalenko, 13:41 (RU)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
