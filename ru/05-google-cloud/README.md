[Azərbaycanca](../../az/05-google-cloud/README.md) · [English](../../en/05-google-cloud/README.md) · **Русский**

# Google Cloud и Gemini

> 20 самых полезных API, их бесплатные лимиты и разница между AI Studio и корпоративной платформой.

Проверено: 23 декабря 2026. [Бесплатные лимиты](https://cloud.google.com/free) · [Цены](https://cloud.google.com/pricing)

## 20 самых полезных API

| # | API | Для чего | Бесплатный лимит |
| --- | --- | --- | --- |
| 1 | [Gemini API](https://ai.google.dev) | Модель для текста, картинок, звука, видео | Бесплатный план для моделей Flash |
| 2 | [Maps JavaScript API](https://developers.google.com/maps/documentation/javascript) | Карта на сайте | 10 000 загрузок в месяц |
| 3 | [Places API](https://developers.google.com/maps/documentation/places/web-service) | Подсказка адреса, данные о местах | 1 000–10 000 в месяц по типу |
| 4 | [Routes API](https://developers.google.com/maps/documentation/routes) | Маршрут, расстояние, время | 5 000–10 000 в месяц |
| 5 | [Google Sign-In (OAuth)](https://developers.google.com/identity) | «Войти через Google» | бесплатно |
| 6 | [Gmail API](https://developers.google.com/workspace/gmail/api) | Чтение и отправка писем | бесплатно, с квотами |
| 7 | [Calendar API](https://developers.google.com/workspace/calendar) | Запись в календарь | бесплатно, с квотами |
| 8 | [Sheets API](https://developers.google.com/workspace/sheets/api) | Таблица как простая админка | бесплатно, с квотами |
| 9 | [Drive API](https://developers.google.com/workspace/drive/api) | Файлы и папки | бесплатно, с квотами |
| 10 | [YouTube Data API](https://developers.google.com/youtube/v3) | Поиск, загрузка, статистика | 10 000 единиц, 100 поисков, 100 загрузок в день |
| 11 | [Cloud Translation](https://cloud.google.com/translate) | Массовый перевод | 500 000 знаков в месяц |
| 12 | [Speech-to-Text](https://cloud.google.com/speech-to-text) | Речь в текст | далее $0,016/мин |
| 13 | [Text-to-Speech](https://cloud.google.com/text-to-speech) | Озвучка текста | зависит от голоса |
| 14 | [Vision API](https://cloud.google.com/vision) | Текст, объекты, опасный контент | 1 000 в месяц |
| 15 | [Document AI](https://cloud.google.com/document-ai) | Чтение сканов, счетов, форм | OCR $1,50/1 000 страниц |
| 16 | [Cloud Run](https://cloud.google.com/run) | Контейнер без сервера | 2 млн запросов в месяц |
| 17 | [Cloud Storage](https://cloud.google.com/storage) | Хранение файлов | 5 ГБ (регионы США) |
| 18 | [Firebase + FCM](https://firebase.google.com) | Мобильные push, вход, база | FCM бесплатно |
| 19 | [BigQuery](https://cloud.google.com/bigquery) | SQL-аналитика больших данных | 1 ТиБ запросов, 10 ГиБ в месяц |
| 20 | [Pub/Sub](https://cloud.google.com/pubsub) | Сообщения между системами | 10 ГиБ в месяц |

Новый аккаунт получает $300 кредита на 90 дней. Нужна карта.

## AI Studio или корпоративная платформа?

**Vertex AI** переименован: теперь это **Gemini Enterprise Agent Platform**. В старой документации и SDK слово «Vertex» ещё встретится.

| | Google AI Studio + Gemini API | Agent Platform (Vertex AI) |
| --- | --- | --- |
| Кому | Один человек, стартап, проба | Компания, регулируемая сфера |
| Доступ | API-ключ, 2 минуты | Проект Cloud, IAM, сервисный аккаунт |
| Бесплатно | Есть для Flash | Кредит $300 |
| Данные | На бесплатном плане может использоваться для улучшения | Выбор региона, контроль компании |
| Дополнительно | Песочница промптов, звук и картинки | Каталог моделей, агенты, дообучение, оценка |

**Совет:** Начните с AI Studio. Переходите, когда потребуют договор, регион или IAM: библиотека `@google/genai` работает с обоими.

## Первый проект: 6 шагов

1. [console.cloud.google.com](https://console.cloud.google.com) → создайте проект (на каждое приложение свой).
2. **Billing → Budgets & alerts** → например, бюджет $10 и оповещения на 50%, 90%, 100%. **Он только предупреждает, но не останавливает расходы.**
3. **APIs & Services → Library** → включите только нужный API.
4. **Credentials → API key** → **Application restrictions** (адрес сайта) и **API restrictions** (только этот API).
5. **Quotas** → снизьте дневной предел: утечка ключа обойдётся дешевле.
6. Храните ключ в секретах сервера. В браузере допустим только ключ Maps с ограничением по адресу.

## Пример: Gemini с ключом AI Studio

```ts
// npm install @google/genai      key: aistudio.google.com -> Get API key -> GEMINI_API_KEY
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});
const res = await ai.models.generateContent({
  model: process.env.GEMINI_MODEL!,      // copy the current name from ai.google.dev/gemini-api/docs/models
  contents: "Перескажи отзыв одним предложением: ...",
});
console.log(res.text);
```

## Пример: контейнер в Cloud Run

```powershell
gcloud auth login
gcloud config set project MY_PROJECT_ID
gcloud run deploy my-api --source . --region europe-west3 --allow-unauthenticated --max-instances 3
```

`--max-instances 3` ограничивает счёт при атаке или ошибке. `--allow-unauthenticated` открывает сервис всем: для внутренних сервисов не пишите.

## Частые ошибки

- Ключ без ограничений попал на GitHub. Сразу удалите его и создайте новый: удалить коммит недостаточно.
- Запрашивать в Places API все поля. Просите только нужные: цена зависит от полей.
- Оставить OAuth-приложение в режиме «Testing»: войти смогут только добавленные вами люди.
- Просить полный доступ к чтению Gmail: проверка Google бывает долгой и платной. Для отправки проще [Resend](../04-services/email-sms-whatsapp.md).

- ▶ [Google AI Studio for Beginners](https://www.youtube.com/watch?v=IHOJUJjZbzc) — Google Cloud Tech, 2:34 (EN)
- ▶ [Introduction to Vertex AI Agent Engine](https://www.youtube.com/watch?v=NrgoZLcY3Kk) — Google Cloud Tech, 5:26 (EN)
- ▶ [Google Maps JavaScript API Tutorial](https://www.youtube.com/watch?v=Zxf1mnP5zcw) — Traversy Media, 27:27 (EN)

---

[Главная](../../README.ru.md)
