[Azərbaycanca](../../az/10-marketing-media/voice-and-music.md) · **English** · [Русский](../../ru/10-marketing-media/voice-and-music.md)

# Voice and music

> Voice-over, dubbing and background music in Azerbaijani, Russian and English.

| Tool | For | Price |
| --- | --- | --- |
| [ElevenLabs](https://elevenlabs.io) | The most natural voices, cloning, dubbing, music, voice agents | 10,000 credits free, from $6 |
| [Google AI Studio](https://aistudio.google.com) (Gemini TTS) | Describing the style in words, two-person dialogue | free to try |
| [Gemini Notebook](https://notebooklm.google.com) (formerly NotebookLM) | A podcast or video summary from documents | has a free plan |

## With the ElevenLabs API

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

Take `VOICE_ID` from the ElevenLabs Voice Library. One voice can speak all three languages.

## To make it sound natural

- Write as people speak and read it aloud. If you run out of breath, split the sentence.
- Write numbers and abbreviations as words: "fourteen", not "14".
- Spell a brand name the way it sounds and test it.
- For Azerbaijani, always have a native speaker listen: stress mistakes remain.
- Keep music about 15–20 dB below the voice.

- ▶ [Generate Image & Video with ElevenLabs (Full Tutorial)](https://www.youtube.com/watch?v=BmMxkpm12vc) — ElevenLabs, 7:26 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
