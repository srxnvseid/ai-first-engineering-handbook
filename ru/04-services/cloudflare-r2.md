[Azərbaycanca](../../az/04-services/cloudflare-r2.md) · [English](../../en/04-services/cloudflare-r2.md) · **Русский**

# Хранить файлы в Cloudflare R2

> Пользователь загружает файл прямо из браузера в R2, сервер только даёт разрешение.

```mermaid
sequenceDiagram
  participant B as Браузер
  participant S as Ваш сервер
  participant R as R2
  B->>S: «хочу загрузить cat.webp»
  S->>S: кто, размер, тип
  S-->>B: подписанная ссылка на 5 минут
  B->>R: PUT файл
  B->>S: готово
```

## Настройка

1. Cloudflare → **R2** → **Create bucket** → `my-app-files`. (Могут попросить карту, первые 10 ГБ бесплатны.)
2. **Manage API tokens** → **Object Read & Write** только для этого bucket.
3. Впишите значения в секреты сервера: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
4. **Settings → CORS policy** → только адрес вашего сайта, `PUT` и `GET`.
5. Для открытых картинок **Custom Domains** → `files.example.az`. Для личных файлов bucket оставьте закрытым.

## Код для подписанной ссылки

```ts
// npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner   (R2 speaks the S3 protocol)
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID!, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY! },
});

const ALLOWED: Record<string, string> = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };

export async function uploadLink(userId: string, type: string, size: number) {
  const ext = ALLOWED[type];
  if (!ext || size > 5_000_000) throw new Error("Only webp, jpg or png up to 5 MB");
  const key = `users/${userId}/${crypto.randomUUID()}.${ext}`;      // never use the user's file name
  const command = new PutObjectCommand({ Bucket: "my-app-files", Key: key, ContentType: type, ContentLength: size });
  return { key, url: await getSignedUrl(r2, command, { expiresIn: 300 }) };
}
```

## Сколько стоит

Пример: 50 ГБ картинок и 2 ТБ скачиваний в месяц. В R2: (50 − 10) × $0,015 = **$0,60**, трафик $0. С 2027 года $0,74. В хранилище с платной отдачей те же 2 ТБ могут стоить больше $100 только за трафик.

## Чек-лист

- [ ] Тип и размер проверяет сервер.
- [ ] В базе хранятся только `key` и владелец.
- [ ] При удалении пользователя удаляются и файлы.
- [ ] Есть правило lifecycle для незавершённых загрузок.

- ▶ [Getting started with R2](https://www.youtube.com/watch?v=TIp5sUZO4Uo) — Cloudflare Developers, 5:07 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
