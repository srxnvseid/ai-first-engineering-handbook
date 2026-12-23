**Azərbaycanca** · [English](../../../en/01-system-design/07-observability-and-operations/logging.md) · [Русский](../../../ru/01-system-design/07-observability-and-operations/logging.md)

# Loglama (Logging)

> Sistemdə baş verənləri axtarıla bilən qeydlər kimi yazmaq.

## Sadə izah

Gəminin jurnalı: vaxt, yer, hadisə. Fırtınadan sonra nə olduğunu yaddaşdan yox, jurnaldan bilirsiniz.

## Necə işləyir

1. Hər qeyd JSON-dur: vaxt, səviyyə, mesaj, sahələr.
2. Hər sorğuya `requestId` verilir və bütün qeydlərdə təkrarlanır.
3. Səviyyələr: `error` düzəliş istəyir, `warn` diqqət, `info` vacib hadisə, `debug` yalnız inkişafda.
4. Parol, token və kart məlumatı heç vaxt yazılmır.

### Kod nümunəsi

```ts
import pino from "pino";
export const log = pino({
  redact: ["password", "token", "*.authorization", "card"],  // never written
});

log.info({ requestId, userId: user.id, orderId, ms: 142 }, "order created");
log.error({ requestId, err }, "payment provider failed");
```

## Real ssenari

Müştəri yazır: "dünən axşam ödəniş keçmədi". Logda yalnız "error" sözü var və axtarış 2 saat çəkir. JSON logda `userId` ilə axtarırsınız və 20 saniyədə bankın "limit aşılıb" cavabını görürsünüz.

## Nə vaxt lazımdır

- **Lazımdır:** istənilən canlı serverdə
- **Hələ lazım deyil:** lazım olan yerdə `console.log` kifayət edən yerli skript.

## AI burada nəyi səhv edir

- `catch {}` yazır və xəta izsiz itir.
- Bütün istifadəçi obyektini, parol hash-i ilə birlikdə loga yazır.
- Hər addımı `info` edir: log xərci serverdən baha olur.

## Yoxlama siyahısı

- [ ] Loglar JSON-dur və `requestId` var
- [ ] Həssas sahələr avtomatik gizlədilir
- [ ] Saxlanma müddəti təyin olunub

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Logging" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find free-text logs, errors swallowed by empty catch blocks, missing request IDs and personal data or keys in logs
2. PLAN (wait for my approval): propose JSON logs with a fixed set of fields, levels, redaction and retention
3. TEST: follow one failing request by its ID from the browser to the database and check that no secret is visible

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [12 Logging BEST Practices in 12 minutes](https://www.youtube.com/watch?v=I2mWnh66Bkg) — Better Stack, 12:00 (EN)
- ▶ [Мониторинг и Логи ПРОДАКШЕН уровня — Grafana + Loki + Prometheus + Promtail](https://www.youtube.com/watch?v=2JIyHNskK-c) — Артём Шумейко, 40:14 (RU)

**Əlaqəli mövzular:** [Paylanmış izləmə](distributed-tracing.md) · [Müşahidə olunma](observability.md) · [Açarların idarəsi](../08-security/secrets-management.md)

---

← [Monitorinq](monitoring.md) · [Müşahidə və istismar](README.md) · [Paylanmış izləmə](distributed-tracing.md) →
