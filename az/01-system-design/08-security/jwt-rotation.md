**Azərbaycanca** · [English](../../../en/01-system-design/08-security/jwt-rotation.md) · [Русский](../../../ru/01-system-design/08-security/jwt-rotation.md)

# JWT və token yenilənməsi (JWT rotation)

> Qısa ömürlü giriş bileti və onu təhlükəsiz təzələmək qaydası.

## Sadə izah

Festivalda qolbaq bir gün keçərlidir. Sabah qeydiyyat masasında yenisini alırsınız. Oğurlanan qolbaq axşama kimi işləyir, bütün mövsüm yox.

## Necə işləyir

1. JWT-nin içində kimlik, müddət və imza var. Oxumaq olar, dəyişmək olmaz.
2. Giriş tokeni 5–15 dəqiqə yaşayır.
3. Yeniləmə tokeni uzun yaşayır, hər istifadədə dəyişir.
4. Köhnə yeniləmə tokeni ikinci dəfə gələrsə, oğurluq sayılır və bütün sessiyalar bağlanır.

### Kod nümunəsi

```ts
import { jwtVerify, createRemoteJWKSet } from "jose";
const keys = createRemoteJWKSet(new URL("https://auth.example.az/.well-known/jwks.json"));

const { payload } = await jwtVerify(token, keys, {
  algorithms: ["ES256"],            // never trust the algorithm named inside the token
  issuer: "https://auth.example.az",
  audience: "api",
});
```

## Real ssenari

Tokenin müddəti 1 ildir. İşdən çıxan əməkdaşın telefonunda o hələ işləyir və müştəri siyahısını açır. JWT-ni geri almaq çətindir. 15 dəqiqəlik token və ləğv edilən yeniləmə ilə giriş ən çox 15 dəqiqəyə bağlanır.

## Nə vaxt lazımdır

- **Lazımdır:** mobil tətbiq, bir neçə xidmət və ya API var
- **Hələ lazım deyil:** bir sayt: serverdə saxlanan sessiya kukisi daha sadədir.

## AI burada nəyi səhv edir

- Uzun müddətli token verir.
- JWT-nin içinə gizli məlumat yazır: o, şifrəli deyil, yalnız imzalıdır.
- Yalnız `decode` edir, imzanı yoxlamır.

## Yoxlama siyahısı

- [ ] Giriş tokeni 15 dəqiqədən uzun yaşamır
- [ ] Alqoritm serverdə sabitdir
- [ ] Çıxışda yeniləmə tokeni ləğv olunur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "JWT rotation" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check algorithm, issuer, audience, lifetime, storage and what happens on logout, password change and key change
2. PLAN (wait for my approval): propose short access tokens, rotating refresh tokens with reuse detection and a key rotation plan
3. TEST: try an expired, altered and unsigned token and an already used refresh token, and expect refusal each time

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Refresh Token Rotation and Reuse Detection in Node.js JWT Authentication](https://www.youtube.com/watch?v=s-4k5TcGKHg) — Dave Gray, 35:08 (EN)
- ▶ [Что такое JWT, Access и Refresh токены. Разница между JWT и Сессиями. Bearer и виды авторизации.](https://www.youtube.com/watch?v=BlhDDaa4Cck) — QA Studio | Тестирование, 37:02 (RU)

**Əlaqəli mövzular:** [OAuth](oauth.md) · [İcazələrin idarəsi (IAM)](iam.md) · [Açarların idarəsi](secrets-management.md)

---

← [OAuth](oauth.md) · [Təhlükəsizlik](README.md) · [TLS və HTTPS](tls.md) →
