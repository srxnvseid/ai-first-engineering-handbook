[Azərbaycanca](../../az/03-ai-systems/fine-tuning.md) · [English](../../en/03-ai-systems/fine-tuning.md) · **Русский**

# Дообучение (fine-tuning)

> Немного дообучить готовую модель на ваших примерах, чтобы изменить стиль и поведение.

## Простыми словами

Вы нанимаете опытного повара. Меню даёте на листке (промпт), список склада показываете (RAG). И только если нужен особый стиль вашего дома, месяц учите рядом с собой (fine-tuning).

## Как это работает

1. Собирают сотни пар «вопрос → идеальный ответ».
2. Обучают небольшую добавочную часть модели (LoRA), а не всю.
3. Результат проверяют на новых примерах.
4. Для фактов это плохой способ: факт изменился — нужно переобучать, а в RAG меняют документ.

```mermaid
flowchart LR
A[Промпт] -->|не хватает фактов| B[RAG]
A -->|формат нестабилен| C[Примеры + схема]
C -->|всё ещё мало| D[Fine-tuning]
```

## Реальный сценарий

Компания хочет «обучить» модель каталогу, тратит 3 недели и 2 000 $. Через месяц цены меняются, а модель называет старые. RAG делается за два дня. Дообучение окупается в другом: маленькая модель для 200 000 коротких классификаций в день.

## Когда это нужно

- **Нужно:** узкая, много раз повторяемая работа, особый стиль, усиление маленькой модели
- **Пока не нужно:** факты меняются или примеров меньше 500.

## Где здесь ошибается ИИ

- Советует «обучите модель на своих данных», когда нужен RAG.
- Подмешивает тестовые примеры в обучение, и результат кажется хорошим.
- Не говорит, что с новой моделью всё придётся повторить.

## Чек-лист

- [ ] Сначала попробовали промпт и RAG
- [ ] Есть отдельный проверочный набор
- [ ] У переобучения есть владелец и бюджет

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Fine-tuning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): show what a good prompt with examples, a schema and RAG already reach on the eval and what exactly still fails
2. PLAN (wait for my approval): only if the failure is style, format or a narrow repeated task with 500 or more good examples, plan data cleaning, a small LoRA trial, cost and who retrains it
3. TEST: compare the tuned model and the best prompt on cases neither has seen

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [RAG vs Fine-Tuning vs Prompt Engineering: Optimizing AI Models](https://www.youtube.com/watch?v=zYGDpG-pTho) — IBM Technology, 13:10 (EN)

**Связанные темы:** [RAG (ответы по документам)](rag.md) · [Evals (проверка ИИ)](evals.md) · [Промпт-инжиниринг](prompt-engineering.md) · [Локальные модели](local-models.md) · [Бесплатные датасеты](../12-open-source/datasets.md)

---

← [Потоковый ответ](streaming-ux.md) · [ИИ-системы](README.md) · [Запуск модели на сервере](inference-serving.md) →
