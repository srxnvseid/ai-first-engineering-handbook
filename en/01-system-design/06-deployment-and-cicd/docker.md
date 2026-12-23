[Azərbaycanca](../../../az/01-system-design/06-deployment-and-cicd/docker.md) · **English** · [Русский](../../../ru/01-system-design/06-deployment-and-cicd/docker.md)

# Docker

> Packing an app with everything it needs so it runs the same everywhere.

## In plain words

Like a shipping container: whatever is inside, the size is standard. Ships, trains and trucks carry it the same way.

## How it works

1. A `Dockerfile` is a recipe: which base, which packages, which command.
2. `docker build` makes an image from the recipe.
3. `docker run` starts a running container from the image.
4. Data inside a container goes when it is removed, so databases and files live in a volume or outside.

### Code example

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

## Real scenario

"It works on my machine": you have Node 24, the server 18, and a friend has no `ffmpeg`. The same container runs the same on all three. A new developer types `docker compose up` instead of spending a day on setup.

## When you need it

- **You need it:** you have your own server, special tools (ffmpeg, Python + Node) or a team
- **Not yet:** you deploy a Next.js site to Vercel: not needed there.

## What AI gets wrong here

- It runs the container as `root`.
- It copies the `.env` file into the image.
- It copies all code before the packages, so every change downloads everything again.

## Checklist

- [ ] The version is exact, not `latest`
- [ ] There are no keys in the image
- [ ] The final image is small and does not run as root

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Docker" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the Dockerfile and .dockerignore for root user, latest tags, secrets in layers, large images and poor layer order
2. PLAN (wait for my approval): propose a multi-stage file with a pinned version and a non-root user
3. TEST: build twice, compare size and time, and check that no secret appears in the image history

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Docker Crash Course for Absolute Beginners (NEW)](https://www.youtube.com/watch?v=pg19Z8LL06w) — TechWorld with Nana, 1:07:39 (EN)

**Related topics:** [Build caching](build-caching.md) · [Kubernetes](kubernetes.md) · [Dependency hell](dependency-hell.md)

---

← [CI/CD](ci-cd.md) · [Deployment and CI/CD](README.md) · [Kubernetes](kubernetes.md) →
