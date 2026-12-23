**Azərbaycanca** · [English](../../en/04-services/cloudflare-r2.md) · [Русский](../../ru/04-services/cloudflare-r2.md)

# Faylları Cloudflare R2-də saxlamaq

> İstifadəçi faylı brauzerdən birbaşa R2-yə yükləyir, serveriniz yalnız icazə verir.

```mermaid
sequenceDiagram
  participant B as Brauzer
  participant S as Serveriniz
  participant R as R2
  B->>S: "cat.webp yükləmək istəyirəm"
  S->>S: kimdir, ölçü, tip
  S-->>B: 5 dəqiqəlik imzalı link
  B->>R: PUT fayl
  B->>S: hazırdır
```

## Qurulum

1. Cloudflare → **R2** → **Create bucket** → `my-app-files`. (Kart tələb oluna bilər, ilk 10 GB pulsuzdur.)
2. **Manage API tokens** → yalnız bu bucket üçün **Object Read & Write**.
3. Dəyərləri serverin gizli dəyişənlərinə yazın: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
4. **Settings → CORS policy** → yalnız öz saytınızın ünvanı, `PUT` və `GET`.
5. Açıq şəkillər üçün **Custom Domains** → `files.example.az`. Şəxsi fayllar üçün bucket bağlı qalsın.

## İmzalı link yaradan kod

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

## Neçəyə başa gəlir

Nümunə: 50 GB şəkil və ayda 2 TB yüklənmə. R2-də (50 − 10) × $0,015 = **$0,60**, trafik $0. 2027-dən $0,74. Çıxış trafiki pullu olan yaddaşda eyni 2 TB təkcə trafikə görə 100 dollardan çox tuta bilər.

## Yoxlama

- [ ] Tip və ölçü serverdə yoxlanılır.
- [ ] Bazada yalnız `key` və sahibi saxlanır.
- [ ] İstifadəçi silinəndə faylları da silinir.
- [ ] Yarımçıq yükləmələr üçün lifecycle qaydası var.

- ▶ [Getting started with R2](https://www.youtube.com/watch?v=TIp5sUZO4Uo) — Cloudflare Developers, 5:07 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
