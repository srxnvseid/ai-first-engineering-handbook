[Azərbaycanca](../../az/10-marketing-media/voice-and-music.md) · [English](../../en/10-marketing-media/voice-and-music.md) · **Русский**

# Голос и музыка

> Закадровый голос, дубляж и фоновая музыка на азербайджанском, русском и английском.

| Инструмент | Для чего | Цена |
| --- | --- | --- |
| [ElevenLabs](https://elevenlabs.io) | Самые живые голоса, клонирование, дубляж, музыка, голосовые агенты | 10 000 кредитов бесплатно, от $6 |
| [Google AI Studio](https://aistudio.google.com) (Gemini TTS) | Стиль словами, диалог двоих | бесплатно попробовать |
| [Gemini Notebook](https://notebooklm.google.com) (ранее NotebookLM) | Подкаст и видеорезюме из документов | есть бесплатный план |

## Через API ElevenLabs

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

Возьмите `VOICE_ID` в Voice Library ElevenLabs. Один голос может говорить на всех трёх языках.

## Чтобы звучало естественно

- Пишите разговорно и читайте вслух. Не хватает дыхания — делите фразу.
- Числа и сокращения пишите словами: «четырнадцать», а не «14».
- Название бренда пишите так, как оно звучит, и проверяйте.
- Азербайджанский обязательно должен прослушать носитель: ошибки в ударениях остаются.
- Музыка тише голоса примерно на 15–20 дБ.

- ▶ [ElevenLabs — полный обзор всех функций! Голос, музыка, видео, дубляж, аудиокниги](https://www.youtube.com/watch?v=BUTGctCAdwo) — Yevgeniy Kovalenko, 13:41 (RU)
- ▶ [Generate Image & Video with ElevenLabs (Full Tutorial)](https://www.youtube.com/watch?v=BmMxkpm12vc) — ElevenLabs, 7:26 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
