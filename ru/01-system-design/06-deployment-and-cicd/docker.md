[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/docker.md) · [English](../../../en/01-system-design/06-deployment-and-cicd/docker.md) · **Русский**

# Docker

> Упаковать приложение со всем нужным, чтобы оно везде работало одинаково.

## Простыми словами

Как грузовой контейнер: что бы ни было внутри, размер стандартный. Корабль, поезд и грузовик везут его одинаково.

## Как это работает

1. `Dockerfile` — рецепт: какая основа, какие пакеты, какая команда.
2. `docker build` делает по рецепту образ.
3. `docker run` запускает из образа контейнер.
4. Данные внутри контейнера исчезают вместе с ним, поэтому базу и файлы хранят в volume или снаружи.

### Пример кода

```dockerfile
FROM node:24-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci                 # cached until package files change
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:24-slim          # small final image without build tools
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node                  # not root
CMD ["node", "dist/server.js"]
```

## Реальный сценарий

«У меня работает»: у вас Node 24, на сервере 18, у друга нет `ffmpeg`. Один контейнер работает одинаково у всех. Новый разработчик пишет `docker compose up` вместо дня установки.

## Когда это нужно

- **Нужно:** свой сервер, особые инструменты (ffmpeg, Python + Node) или команда
- **Пока не нужно:** сайт на Next.js на Vercel: там не нужен.

## Где здесь ошибается ИИ

- Запускает контейнер от `root`.
- Копирует `.env` внутрь образа.
- Копирует весь код до пакетов, и при каждом изменении всё скачивается заново.

## Чек-лист

- [ ] Версия точная, не `latest`
- [ ] В образе нет ключей
- [ ] Итоговый образ маленький и работает не от root

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Docker" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the Dockerfile and .dockerignore for root user, latest tags, secrets in layers, large images and poor layer order
2. PLAN (wait for my approval): propose a multi-stage file with a pinned version and a non-root user
3. TEST: build twice, compare size and time, and check that no secret appears in the image history

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Docker - Полный курс Docker Для Начинающих (3 ЧАСА)](https://www.youtube.com/watch?v=_uZQtRyF6Eg) — Bogdan Stashchuk, 3:01:51 (RU)
- ▶ [Docker Crash Course for Absolute Beginners (NEW)](https://www.youtube.com/watch?v=pg19Z8LL06w) — TechWorld with Nana, 1:07:39 (EN)

**Связанные темы:** [Кэш сборки](build-caching.md) · [Kubernetes](kubernetes.md) · [Ад зависимостей](dependency-hell.md)

---

← [CI/CD](ci-cd.md) · [Развёртывание и CI/CD](README.md) · [Kubernetes](kubernetes.md) →
