**Azərbaycanca** · [English](../../../en/01-system-design/08-security/tls.md) · [Русский](../../../ru/01-system-design/08-security/tls.md)

# TLS və HTTPS

> Brauzer və server arasındakı söhbəti şifrələyən və saytın həqiqi olduğunu təsdiqləyən protokol.

## Sadə izah

Açıq kartpostalı poçtalyon da oxuyur. Möhürlü zərfi isə yalnız alan açır, möhür isə kimin göndərdiyini göstərir.

## Necə işləyir

1. Brauzer serverdən sertifikat alır.
2. Sertifikatın etibarlı mərkəz tərəfindən verildiyini və domenə aid olduğunu yoxlayır.
3. Ortaq gizli açar razılaşdırılır, sonrakı hər şey şifrələnir.
4. Let's Encrypt, Cloudflare və Vercel sertifikatı pulsuz verir və yeniləyir.

## Real ssenari

Sertifikat bazar günü bitir. Bütün istifadəçilər qırmızı "Bağlantı təhlükəsiz deyil" ekranı görür, mobil tətbiq isə heç açılmır. Avtomatik yeniləmə və bitməyə 14 gün qalmış bildiriş bunun qarşısını alır.

## Nə vaxt lazımdır

- **Lazımdır:** hər saytda, hətta sadə vizit səhifəsində
- **Hələ lazım deyil:** şəbəkəyə çıxmayan yerli iş.

## AI burada nəyi səhv edir

- Xətanı keçmək üçün `rejectUnauthorized: false` yazır.
- Cloudflare-i "Flexible" rejimdə qoyur: Cloudflare ilə server arası açıq qalır. "Full (strict)" lazımdır.
- HSTS-i sınamadan uzun müddətə yandırır.

## Yoxlama siyahısı

- [ ] Sertifikat özü yenilənir və bitmə bildirişi var
- [ ] HTTP həmişə HTTPS-ə keçir
- [ ] Kodda yoxlama söndürülməyib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "TLS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check every domain and internal link for TLS version, certificate expiry and renewal, redirects, mixed content and disabled verification in code
2. PLAN (wait for my approval): propose automatic renewal, an expiry alert and HSTS in safe steps
3. TEST: test each domain with an outside scanner and try connecting with an old protocol, expecting refusal

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — ByteByteGo, 5:54 (EN)
- ▶ [HTTP или HTTPS – как работает и в чем разница?](https://www.youtube.com/watch?v=C9T_7D12URI) — Merion Academy, 7:10 (RU)

**Əlaqəli mövzular:** [Ötürülən məlumatın şifrələnməsi](encryption-in-transit.md) · [Tərs proksi](../01-traffic-and-scalability/reverse-proxies.md) · [DNS](../09-networking-and-protocols/dns.md)

---

← [JWT və token yenilənməsi](jwt-rotation.md) · [Təhlükəsizlik](README.md) · [Saxlanan məlumatın şifrələnməsi](encryption-at-rest.md) →
