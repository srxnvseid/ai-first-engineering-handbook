[Azərbaycanca](../../az/10-marketing-media/campaign-walkthrough.md) · **English** · [Русский](../../ru/10-marketing-media/campaign-walkthrough.md)

# A full campaign: from a blank page to posting

> Example: a booking app for salons in Baku. One week, 1 main video, 6 short versions, 3 languages, about $30.

## 1. The brief (30 minutes)

```text
Act as a marketing strategist. Interview me with at most 8 questions, one at a time, then write a one-page brief:
audience (one real person), their problem in their own words, one promise, proof I really have,
one action to take, tone, words to avoid, and how we will measure success.
Do not invent numbers, reviews or customers. Mark missing proof as [NEED]. Reply in English.
```

Example result: "Leyla, 34, owns a salon with 3 stylists. Problem: 20 calls a day, 5 no-shows a week. Promise: clients book themselves and reminders go out on their own. Action: try free for 14 days."

## 2. Ideas and script (1 hour)

```text
From this brief write 10 hooks for the first 2 seconds, each a different angle: pain, number, question, before/after, mistake.
I choose 3. For each write a 20-second script as a table: seconds, what is on screen, on-screen text (max 6 words), voice.
Spoken lines must sound like a person talking to a friend. No "innovative", "unique", "in today's world".
```

| Sec | On screen | Text | Voice |
| --- | --- | --- | --- |
| 0–3 | A phone keeps ringing | Another call? | "20 calls a day. And your hands are in dye." |
| 3–12 | A free hour is chosen in the app | They book themselves | "Clients book themselves. The reminder sends itself." |
| 12–20 | A full calendar, the logo | 14 days free | "Try it free for 14 days." |

## 3. Voice (15 minutes)

Choose one voice in ElevenLabs and record all three languages. Make the voice first and fit the video to its length, not the other way round. → [Voice and music](voice-and-music.md)

## 4. Video (half a day)

```text
Using /hyperframes, build a 20-second vertical video (1080x1920) from script.md and voice-az.mp3.
Colours and fonts from DESIGN.md. Real app screenshots are in assets/, do not redraw the interface.
Put all text in one strings file so I can make Russian and English versions. Captions stay inside the safe area.
Render a low-quality preview first and show me frames at 0, 3, 8, 15 and 20 seconds before the final render.
```

→ [Motion video](motion-video.md)

## 5. Versions (1 hour)

Change **only one thing** at a time: 3 hooks × 2 calls to action = 6 versions. Name them like `hook-pain_cta-free_az.mp4` so you can read the results.

## 6. Posting (30 minutes)

| Place | Format | Note |
| --- | --- | --- |
| Instagram Reels, TikTok, YouTube Shorts | 9:16, 15–30 sec | Motion and text in the first 2 seconds |
| Facebook feed | 4:5 | Clear without sound |
| Website | 16:9, < 5 MB | Autoplay video is muted |

Schedule with Postiz or [n8n](../09-automation/n8n.md). Add `?utm_source=instagram&utm_campaign=salon_jan&utm_content=hook-pain` to links.

## 7. Measure and repeat

| Number | What it tells you | If it is bad |
| --- | --- | --- |
| 3-second views | Does the hook work | Write a new hook |
| Average watch time | Is the story interesting | Cut the middle |
| Click rate | Is the promise clear | Change the call to action |
| Sign-ups | Does the page match the promise | Use the video's sentence as the page headline |

After about 1,000 views stop the weakest versions and use the winning hook in 3 new ones.

---

[← Section](README.md) · [Home](../../README.en.md)
