[Azərbaycanca](../../az/04-services/cloudflare-r2.md) · **English** · [Русский](../../ru/04-services/cloudflare-r2.md)

# Store files in Cloudflare R2

> The user uploads straight from the browser to R2; your server only gives permission.

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Your server
  participant R as R2
  B->>S: "I want to upload cat.webp"
  S->>S: who, size, type
  S-->>B: signed link for 5 minutes
  B->>R: PUT file
  B->>S: done
```

## Setup

1. Cloudflare → **R2** → **Create bucket** → `my-app-files`. (A card may be required; the first 10 GB are free.)
2. **Manage API tokens** → **Object Read & Write** for this bucket only.
3. Put the values in your server's secrets: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
4. **Settings → CORS policy** → only your site's address, `PUT` and `GET`.
5. For public images, **Custom Domains** → `files.example.az`. Keep the bucket closed for private files.

## Code for the signed link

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

## What it costs

Example: 50 GB of images and 2 TB downloaded a month. On R2: (50 − 10) × $0.015 = **$0.60**, traffic $0. From 2027: $0.74. On storage with paid egress the same 2 TB can cost more than $100 for traffic alone.

## Checklist

- [ ] Type and size are checked on the server.
- [ ] The database stores only the `key` and the owner.
- [ ] Files are deleted with the user.
- [ ] There is a lifecycle rule for unfinished uploads.

- ▶ [Getting started with R2](https://www.youtube.com/watch?v=TIp5sUZO4Uo) — Cloudflare Developers, 5:07 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
