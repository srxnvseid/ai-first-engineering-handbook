[Azərbaycanca](../../az/04-services/auth-and-payments.md) · [English](../../en/04-services/auth-and-payments.md) · **Русский**

# Вход и оплата

> Никогда не пишите это с нуля. Берите готовое и проверенное.

## Вход

| Решение | Цена | Когда |
| --- | --- | --- |
| [Supabase Auth](https://supabase.com/auth) | 50 000 польз. бесплатно, 100 000 в Pro | База уже в Supabase |
| [Clerk](https://clerk.com) | 50 000 бесплатно; Pro $25/мес или $20/мес за год | Готовые экраны, команды (B2B) |
| [Better Auth](https://github.com/better-auth/better-auth) | бесплатно, открытый код | Данные остаются в вашей базе |
| [Firebase Auth](https://firebase.google.com/docs/auth) | 50 000 польз. бесплатно | Мобильные приложения |

**Вход через Google:** [Google Cloud Console](https://console.cloud.google.com/auth/clients) → OAuth client → скопируйте адрес возврата из панели сервиса входа. Просите только `email` и `profile`.

## Оплата

```mermaid
flowchart TB
  A{ Где компания? } -->|Азербайджан| B{ Кому продаёте? }
  A -->|Страна со Stripe| S[Stripe]
  B -->|Местным, AZN| E[Epoint или эквайринг банка]
  B -->|ПО по всему миру| P[Paddle / Polar]
```

| Сервис | Комиссия | Особенности |
| --- | --- | --- |
| [Epoint](https://epoint.az) | по договору | Местные карты, Apple Pay, Google Pay, рекуррентные и раздельные платежи, QR и ссылки, API |
| [Stripe](https://stripe.com) | 2.9% + 30¢ | Лучшая документация, но Азербайджана и Грузии в списке нет |
| [Paddle](https://www.paddle.com) | 5% + 50¢ | Продавец — он (merchant of record): сам считает налоги |
| [Polar](https://polar.sh) | 5% + 50¢ | Та же модель, для разработчиков |

До регистрации письменно уточните, поддерживаются ли ваша страна и способ вывода. Налоги обсудите с бухгалтером.

### Золотое правило

О платеже сообщает **webhook, а не браузер**. На страницу «успех» можно попасть, просто набрав адрес.

- [ ] Подпись webhook проверяется. → [Webhook](../01-system-design/03-messaging-and-async/webhooks.md)
- [ ] Если событие пришло дважды, заказ открывается один раз. → [Идемпотентность](../01-system-design/02-reliability-and-resilience/idempotency.md)
- [ ] Сумму считает сервер и хранит целым числом копеек.
- [ ] Номер карты никогда не проходит через ваш сервер.

- ▶ [How to add Stripe payments to ANY Next.js 14 App! (Easy Tutorial for Beginners)](https://www.youtube.com/watch?v=fgbEwVWlpsI) — Sonny Sangha, 26:19 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
