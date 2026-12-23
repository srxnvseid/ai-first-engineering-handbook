**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/grpc.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/grpc.md)

# gRPC

> Xidmətlərin bir-birinin funksiyasını çağırması üçün sürətli, ciddi müqaviləli protokol.

## Sadə izah

JSON sərbəst məktubdur, hər kəs istədiyi kimi yazır. gRPC isə blankdır: hər xananın yeri və tipi bəllidir, ona görə maşın onu çox tez oxuyur.

## Necə işləyir

1. `.proto` faylında funksiyalar və sahələr yazılır.
2. Ondan istənilən dil üçün kod yaradılır.
3. Məlumat ikili formada, HTTP/2 üzərindən gedir.
4. Hər çağırışa son vaxt (deadline) qoyulur.

### Kod nümunəsi

```protobuf
syntax = "proto3";
service Orders {
  rpc Get (GetOrder) returns (Order);
  rpc Watch (GetOrder) returns (stream Order);  // live updates
}
message GetOrder { string id = 1; }
message Order { string id = 1; int64 total_minor = 2; string currency = 3; }  // never reuse a number
```

## Real ssenari

Go ilə yazılmış axtarış xidməti Python-dakı AI xidmətini saniyədə 4 000 dəfə çağırır. JSON oxumaq CPU-nun 30%-ni yeyir və sahə adı dəyişəndə xəta yalnız canlıda çıxır. gRPC ilə həm yük azalır, həm də uyğunsuzluq build zamanı görünür.

## Nə vaxt lazımdır

- **Lazımdır:** daxili xidmətlər çox danışır və müxtəlif dillərdədir
- **Hələ lazım deyil:** brauzer üçün açıq API: REST/JSON daha rahatdır.

## AI burada nəyi səhv edir

- Kiçik Next.js layihəsinə gRPC təklif edir.
- Sahə nömrəsini yenidən istifadə edir və köhnə müştəri səhv məlumat oxuyur.
- Deadline qoymur.

## Yoxlama siyahısı

- [ ] `.proto` faylları bir yerdədir və yoxlanılır
- [ ] Hər çağırışda deadline var
- [ ] Silinən nömrələr `reserved` edilir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "gRPC" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list internal calls by volume, size and language, and check whether gRPC solves a real problem compared with JSON over HTTP
2. PLAN (wait for my approval): if yes, choose the contract location, deadlines, error codes and compatibility checks in CI
3. TEST: run old client with new server and new client with old server, and compare speed with the JSON version

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is RPC? gRPC Introduction.](https://www.youtube.com/watch?v=gnchfOojMk4) — ByteByteGo, 6:09 (EN)
- ▶ [Что такое gRPC и Protobuf?](https://www.youtube.com/watch?v=_EqVG-El5z0) — Merion Academy, 8:37 (RU)

**Əlaqəli mövzular:** [HTTP/2 və HTTP/3](http2-and-http3.md) · [API versiyaları](api-versioning.md) · [Sxem versiyaları](../05-databases-and-data/schema-versioning.md)

---

← [HTTP/2 və HTTP/3](http2-and-http3.md) · [Şəbəkə və protokollar](README.md) · [Şəbəkə bölünməsi](network-partitions.md) →
