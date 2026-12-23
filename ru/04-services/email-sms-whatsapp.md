[Azərbaycanca](../../az/04-services/email-sms-whatsapp.md) · [English](../../en/04-services/email-sms-whatsapp.md) · **Русский**

# Почта, SMS и WhatsApp

> Какое сообщение каким каналом слать и как не попасть в спам.

| Сообщение | Канал | Почему |
| --- | --- | --- |
| Чек, сброс пароля | Почта | Бесплатно или дёшево, длинный текст |
| Код входа (OTP) | Почта или SMS | SMS работает везде, но платно |
| Напоминание о записи | WhatsApp / SMS | Читают сразу |
| Новость о скидке | Почта (с согласия) | SMS-реклама дорогая и раздражает |

## Почтовые сервисы

| Сервис | Бесплатно | Платно | Кому подходит |
| --- | --- | --- | --- |
| [Resend](https://resend.com) | 3 000/мес (100 в день), 3 домена | $20: 50 000 · $90: 100 000 | Удобнее всего с Next.js и React |
| [Brevo](https://www.brevo.com) | 300 в день | $9/мес · $97/год | Рассылки, редактор без кода |
| [Postmark](https://postmarkapp.com) | 100/мес | $15: 10 000 | Письма, которые обязаны дойти |
| [Amazon SES](https://aws.amazon.com/ses/) | – | $0.10–0.16 / 1 000 | Очень большие объёмы, техническая команда |
| [Cloudflare Email](https://developers.cloudflare.com/email-service/) | пересылка бесплатна | 3 000/мес в плане $5, затем $0,35/1 000 | Пользователи Workers |

### Первое письмо: Resend

1. [resend.com](https://resend.com) → **Domains** → `mail.example.az`. Берите поддомен, чтобы беречь репутацию основного.
2. Добавьте в DNS показанные записи SPF и DKIM, затем DMARC: `_dmarc` → `v=DMARC1; p=none; rua=mailto:dmarc@example.az`
3. Создайте API-ключ (только отправка) и сохраните в секретах.

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

const { error } = await resend.emails.send(
  {
    from: "Shop <orders@mail.example.az>",
    to: order.email,
    subject: `Заказ #${order.number}`,
    html: `<p>Спасибо! Мы получили ваш заказ.</p>`,
  },
  { idempotencyKey: `order-confirmed/${order.id}` },   // a retry will not send it twice
);
if (error) throw new Error(error.message);              // send from a queue, not from the page request
```

Для шаблонов — [React Email](https://github.com/resend/react-email). Отправляйте из очереди: [Очереди сообщений](../01-system-design/03-messaging-and-async/message-queues.md).

### Чтобы не попасть в спам

- [ ] SPF, DKIM, DMARC зелёные ([mail-tester.com](https://www.mail-tester.com)для проверки).
- [ ] В рассылке есть отписка в один клик.
- [ ] На адреса с возвратами и жалобами больше не пишут.
- [ ] Рассылки и служебные письма идут с разных поддоменов.

## SMS

| Сервис | Цена | Примечание |
| --- | --- | --- |
| [1sms.az](https://1sms.az) | 100 SMS 9,90 AZN; 10 000 SMS 469,99 AZN; от 0,035 AZN при объёме | REST API, OTP; имя отправителя нужно регистрировать |
| [Twilio](https://www.twilio.com) | $0,411 за SMS в Азербайджан | Для отправки в разные страны |

Для азербайджанских номеров местный сервис примерно в 10 раз дешевле. Азербайджанские и кириллические буквы снижают число знаков в SMS со 160 до 70: делайте текст OTP коротким.

> **Атака на OTP.** Боты запрашивают коды на тысячи номеров и раздувают счёт. Поставьте [лимит](../01-system-design/01-traffic-and-scalability/rate-limiting.md) на номер, IP и день, капчу и список стран.

## WhatsApp Business (Meta)

1. [business.facebook.com](https://business.facebook.com) → создайте бизнес-портфолио и подтвердите его.
2. [developers.facebook.com](https://developers.facebook.com) → создайте приложение → добавьте **WhatsApp**. Дадут бесплатный тестовый номер.
3. Подключите реальный номер, не активный в обычном WhatsApp.
4. Напишите шаблон сообщения и отправьте на одобрение.
5. Настройте webhook для входящих и статуса доставки.

```bash
curl -X POST "https://graph.facebook.com/$API_VERSION/$PHONE_NUMBER_ID/messages" \
  -H "Authorization: Bearer $WHATSAPP_TOKEN" -H "Content-Type: application/json" \
  -d '{"messaging_product":"whatsapp","to":"994500000000","type":"template",
       "template":{"name":"visit_reminder","language":{"code":"az"}}}'
```

**Как считают цену:**

- Каждое доставленное шаблонное сообщение оплачивается по стране и категории: маркетинг дороже всего, utility дёшево.
- После сообщения клиента 24 часа можно отвечать свободно.
- С 1 октября 2026 у каждого бизнес-номера 1 000 бесплатных сервисных сообщений в месяц, дальше платно.
- Точные цифры — в [тарифах Meta](https://developers.facebook.com/docs/whatsapp/pricing).

Малому бизнесу API не нужен: бесплатное приложение **WhatsApp Business** даёт каталог, быстрые ответы и метки.

- ▶ [Send emails with Next.js 16](https://www.youtube.com/watch?v=yLvhWObBp9I) — Resend, 5:20 (EN)
- ▶ [How to Use WhatsApp Business Cloud API – Complete WhatsApp Cloud API Setup 2025](https://www.youtube.com/watch?v=eoB06H9x7VU) — Wp hacks4u-WordPress Tutorials for Beginners, 17:06 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
