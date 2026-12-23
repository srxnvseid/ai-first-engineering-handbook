**Azərbaycanca** · [English](../../en/04-services/email-sms-whatsapp.md) · [Русский](../../ru/04-services/email-sms-whatsapp.md)

# E-poçt, SMS və WhatsApp

> Hansı mesaj hansı kanalla getməlidir və necə spama düşməmək olar.

| Mesaj | Kanal | Niyə |
| --- | --- | --- |
| Qəbz, parol bərpası | E-poçt | Pulsuz və ya ucuz, uzun mətn olar |
| Giriş kodu (OTP) | E-poçt və ya SMS | SMS hər yerdə işləyir, amma pulludur |
| Görüş xatırlatması | WhatsApp / SMS | Dərhal oxunur |
| Endirim xəbəri | E-poçt (razılıqla) | SMS reklamı bahadır və qıcıqlandırır |

## E-poçt xidmətləri

| Xidmət | Pulsuz | Ödənişli | Kimə uyğundur |
| --- | --- | --- | --- |
| [Resend](https://resend.com) | 3 000/ay (gündə 100), 3 domen | $20: 50 000 · $90: 100 000 | Next.js və React ilə ən rahat |
| [Brevo](https://www.brevo.com) | gündə 300 | $9/ay · $97/il | Marketinq məktubları, kodsuz redaktor |
| [Postmark](https://postmarkapp.com) | 100/ay | $15: 10 000 | Çatdırılması kritik olan məktublar |
| [Amazon SES](https://aws.amazon.com/ses/) | – | $0.10–0.16 / 1 000 | Çox böyük həcm, texniki komanda |
| [Cloudflare Email](https://developers.cloudflare.com/email-service/) | yönləndirmə pulsuz | $5 planda 3 000/ay, sonra $0,35/1 000 | Workers işlədənlər |

### İlk məktub: Resend

1. [resend.com](https://resend.com) → **Domains** → `mail.example.az`. Alt domen işlədin ki, əsas domenin reputasiyası qorunsun.
2. Göstərilən SPF, DKIM qeydlərini DNS-ə əlavə edin, sonra DMARC yazın: `_dmarc` → `v=DMARC1; p=none; rua=mailto:dmarc@example.az`
3. API açarını yaradın (yalnız göndərmə icazəsi) və gizli dəyişənə yazın.

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

const { error } = await resend.emails.send(
  {
    from: "Shop <orders@mail.example.az>",
    to: order.email,
    subject: `Sifariş #${order.number}`,
    html: `<p>Təşəkkürlər! Sifarişiniz qəbul edildi.</p>`,
  },
  { idempotencyKey: `order-confirmed/${order.id}` },   // a retry will not send it twice
);
if (error) throw new Error(error.message);              // send from a queue, not from the page request
```

Şablonlar üçün [React Email](https://github.com/resend/react-email). Məktubu növbədən göndərin: [Mesaj növbələri](../01-system-design/03-messaging-and-async/message-queues.md).

### Spama düşməmək üçün

- [ ] SPF, DKIM, DMARC yaşıldır ([mail-tester.com](https://www.mail-tester.com)ilə yoxlayın).
- [ ] Marketinq məktubunda bir kliklə imtina linki var.
- [ ] Qayıdan və şikayət edən ünvanlara bir daha göndərilmir.
- [ ] Marketinq və əməliyyat məktubları ayrı alt domenlərdədir.

## SMS

| Xidmət | Qiymət | Qeyd |
| --- | --- | --- |
| [1sms.az](https://1sms.az) | 100 SMS 9,90 AZN; 10 000 SMS 469,99 AZN; böyük həcmdə 0,035 AZN-dən | REST API, OTP; göndərən adı qeydiyyatdan keçməlidir |
| [Twilio](https://www.twilio.com) | Azərbaycana bir SMS $0,411 | Bir çox ölkəyə göndərənlər üçün |

Azərbaycan nömrələrinə göndərirsinizsə, yerli xidmət təxminən 10 qat ucuzdur. Azərbaycan və kiril hərfləri bir SMS-ə sığan simvol sayını 160-dan 70-ə endirir: OTP mətnini qısa saxlayın.

> **OTP hücumu.** Botlar minlərlə nömrəyə kod istəyib hesabı şişirdir. Nömrə, IP və gün üzrə [limit](../01-system-design/01-traffic-and-scalability/rate-limiting.md), captcha və ölkə siyahısı qoyun.

## WhatsApp Business (Meta)

1. [business.facebook.com](https://business.facebook.com) → biznes portfelini yaradın və təsdiqləyin.
2. [developers.facebook.com](https://developers.facebook.com) → tətbiq yaradın → **WhatsApp** əlavə edin. Pulsuz sınaq nömrəsi verilir.
3. Real nömrə qoşun. O nömrə adi WhatsApp-da aktiv olmamalıdır.
4. Mesaj şablonu yazın və təsdiqə göndərin.
5. Webhook qurun: gələn mesajlar və çatdırılma statusu.

```bash
curl -X POST "https://graph.facebook.com/$API_VERSION/$PHONE_NUMBER_ID/messages" \
  -H "Authorization: Bearer $WHATSAPP_TOKEN" -H "Content-Type: application/json" \
  -d '{"messaging_product":"whatsapp","to":"994500000000","type":"template",
       "template":{"name":"visit_reminder","language":{"code":"az"}}}'
```

**Qiymət qaydası:**

- Çatdırılan hər şablon mesajı ölkəyə və kateqoriyaya görə ödənilir: marketinq ən baha, xidmət bildirişi (utility) ucuz.
- Müştəri yazandan sonra 24 saat ərzində sərbəst cavab vermək olar.
- 1 oktyabr 2026-dan hər biznes nömrəsinə ayda 1 000 pulsuz servis mesajı düşür, sonrası ödənişlidir.
- Dəqiq rəqəm üçün Meta-nın [qiymət cədvəlinə](https://developers.facebook.com/docs/whatsapp/pricing) baxın.

Kiçik biznesə API lazım deyil: pulsuz **WhatsApp Business** tətbiqi kataloq, hazır cavab və etiketlər verir.

- ▶ [Send emails with Next.js 16](https://www.youtube.com/watch?v=yLvhWObBp9I) — Resend, 5:20 (EN)
- ▶ [How to Use WhatsApp Business Cloud API – Complete WhatsApp Cloud API Setup 2025](https://www.youtube.com/watch?v=eoB06H9x7VU) — Wp hacks4u-WordPress Tutorials for Beginners, 17:06 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
