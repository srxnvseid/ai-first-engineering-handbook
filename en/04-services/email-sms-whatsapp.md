[Azərbaycanca](../../az/04-services/email-sms-whatsapp.md) · **English** · [Русский](../../ru/04-services/email-sms-whatsapp.md)

# Email, SMS and WhatsApp

> Which message goes through which channel, and how to stay out of spam.

| Message | Channel | Why |
| --- | --- | --- |
| Receipt, password reset | Email | Free or cheap, long text |
| Login code (OTP) | Email or SMS | SMS works everywhere but costs money |
| Appointment reminder | WhatsApp / SMS | Read at once |
| Discount news | Email (with consent) | SMS adverts cost a lot and annoy |

## Email services

| Service | Free | Paid | Good for |
| --- | --- | --- | --- |
| [Resend](https://resend.com) | 3,000/mo (100 a day), 3 domains | $20: 50 000 · $90: 100 000 | Easiest with Next.js and React |
| [Brevo](https://www.brevo.com) | 300 a day | $9/mo · $97/yr | Marketing mail, no-code editor |
| [Postmark](https://postmarkapp.com) | 100/mo | $15: 10 000 | Mail that must arrive |
| [Amazon SES](https://aws.amazon.com/ses/) | – | $0.10–0.16 / 1 000 | Very large volume, technical team |
| [Cloudflare Email](https://developers.cloudflare.com/email-service/) | routing is free | 3,000/mo in the $5 plan, then $0.35/1,000 | Workers users |

### First email: Resend

1. [resend.com](https://resend.com) → **Domains** → `mail.example.az`. Use a subdomain to protect the main domain's reputation.
2. Add the SPF and DKIM records it shows to DNS, then add DMARC: `_dmarc` → `v=DMARC1; p=none; rua=mailto:dmarc@example.az`
3. Create an API key (sending only) and store it as a secret.

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

const { error } = await resend.emails.send(
  {
    from: "Shop <orders@mail.example.az>",
    to: order.email,
    subject: `Order #${order.number}`,
    html: `<p>Thank you! We received your order.</p>`,
  },
  { idempotencyKey: `order-confirmed/${order.id}` },   // a retry will not send it twice
);
if (error) throw new Error(error.message);              // send from a queue, not from the page request
```

For templates see [React Email](https://github.com/resend/react-email). Send mail from a queue: [Message queues](../01-system-design/03-messaging-and-async/message-queues.md).

### To stay out of spam

- [ ] SPF, DKIM, DMARC are green ([mail-tester.com](https://www.mail-tester.com)to check).
- [ ] Marketing mail has a one-click unsubscribe link.
- [ ] Bounced and complaining addresses are never mailed again.
- [ ] Marketing and transactional mail use separate subdomains.

## SMS

| Service | Price | Note |
| --- | --- | --- |
| [1sms.az](https://1sms.az) | 100 SMS 9.90 AZN; 10,000 SMS 469.99 AZN; from 0.035 AZN at volume | REST API, OTP; the sender name must be registered |
| [Twilio](https://www.twilio.com) | $0.411 per SMS to Azerbaijan | For sending to many countries |

For Azerbaijani numbers a local service is about 10 times cheaper. Azerbaijani and Cyrillic letters lower the characters per SMS from 160 to 70: keep the OTP text short.

> **OTP attack.** Bots request codes for thousands of numbers to inflate your bill. Add a [limit](../01-system-design/01-traffic-and-scalability/rate-limiting.md) per number, IP and day, a captcha and a country list.

## WhatsApp Business (Meta)

1. [business.facebook.com](https://business.facebook.com) → create a business portfolio and verify it.
2. [developers.facebook.com](https://developers.facebook.com) → create an app → add **WhatsApp**. You get a free test number.
3. Connect a real number that is not active in the ordinary WhatsApp app.
4. Write a message template and send it for approval.
5. Set up a webhook for incoming messages and delivery status.

```bash
curl -X POST "https://graph.facebook.com/$API_VERSION/$PHONE_NUMBER_ID/messages" \
  -H "Authorization: Bearer $WHATSAPP_TOKEN" -H "Content-Type: application/json" \
  -d '{"messaging_product":"whatsapp","to":"994500000000","type":"template",
       "template":{"name":"visit_reminder","language":{"code":"az"}}}'
```

**How pricing works:**

- Each delivered template message is billed by country and category: marketing costs most, utility is cheap.
- After a customer writes you can answer freely for 24 hours.
- Since 1 October 2026 each business number gets 1,000 free service messages a month; after that they are paid.
- For exact numbers see Meta's [rate cards](https://developers.facebook.com/docs/whatsapp/pricing).

A small business does not need the API: the free **WhatsApp Business** app has a catalogue, quick replies and labels.

- ▶ [Send emails with Next.js 16](https://www.youtube.com/watch?v=yLvhWObBp9I) — Resend, 5:20 (EN)
- ▶ [How to Use WhatsApp Business Cloud API – Complete WhatsApp Cloud API Setup 2025](https://www.youtube.com/watch?v=eoB06H9x7VU) — Wp hacks4u-WordPress Tutorials for Beginners, 17:06 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
