**Azərbaycanca** · [English](../../../en/01-system-design/06-deployment-and-cicd/docker.md) · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/docker.md)

# Docker

> Tətbiqi bütün ehtiyacları ilə bir qutuya yığıb hər yerdə eyni işlətmək.

## Sadə izah

Yük konteyneri kimi: içində nə olursa olsun, ölçüsü standartdır. Gəmi, qatar və yük maşını onu eyni cür daşıyır.

## Necə işləyir

1. `Dockerfile` resept yazır: hansı əsas, hansı paketlər, hansı əmr.
2. `docker build` reseptdən şəkil (image) hazırlayır.
3. `docker run` şəkildən işləyən konteyner yaradır.
4. Konteyner silinəndə içindəki məlumat da gedir, ona görə baza və fayllar volume-da və ya kənarda saxlanır.

### Kod nümunəsi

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

## Real ssenari

"Məndə işləyir" problemi: sizdə Node 24, serverdə 18, dostunuzda isə `ffmpeg` yoxdur. Eyni konteyner üçündə də eyni işləyir. Yeni proqramçı bir gün quraşdırma əvəzinə `docker compose up` yazır.

## Nə vaxt lazımdır

- **Lazımdır:** öz serveriniz, xüsusi alətlər (ffmpeg, Python + Node) və ya komanda var
- **Hələ lazım deyil:** Next.js saytını Vercel-ə qoyursunuz: orada lazım deyil.

## AI burada nəyi səhv edir

- Konteyneri `root` ilə işlədir.
- `.env` faylını şəklin içinə kopyalayır.
- Bütün kodu paketlərdən əvvəl kopyalayır və hər dəyişiklikdə hər şey yenidən yüklənir.

## Yoxlama siyahısı

- [ ] Versiya dəqiqdir, `latest` deyil
- [ ] Şəkildə açar yoxdur
- [ ] Son şəkil kiçikdir və root ilə işləmir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Docker" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the Dockerfile and .dockerignore for root user, latest tags, secrets in layers, large images and poor layer order
2. PLAN (wait for my approval): propose a multi-stage file with a pinned version and a non-root user
3. TEST: build twice, compare size and time, and check that no secret appears in the image history

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Docker Crash Course for Absolute Beginners (NEW)](https://www.youtube.com/watch?v=pg19Z8LL06w) — TechWorld with Nana, 1:07:39 (EN)
- ▶ [Docker - Полный курс Docker Для Начинающих (3 ЧАСА)](https://www.youtube.com/watch?v=_uZQtRyF6Eg) — Bogdan Stashchuk, 3:01:51 (RU)

**Əlaqəli mövzular:** [Build keşi](build-caching.md) · [Kubernetes](kubernetes.md) · [Asılılıq xaosu](dependency-hell.md)

---

← [CI/CD](ci-cd.md) · [Yerləşdirmə və CI/CD](README.md) · [Kubernetes](kubernetes.md) →
