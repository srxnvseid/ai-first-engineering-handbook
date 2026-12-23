[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/reverse-proxies.md) · **English** · [Русский](../../../ru/01-system-design/01-traffic-and-scalability/reverse-proxies.md)

# Reverse proxies

> A middleman in front of your servers that receives every request first.

## In plain words

Like a company's reception desk: a visitor does not walk straight into the accountant's office. Reception checks who they are and sends them to the right room. The visitor never knows how many rooms there are.

## How it works

1. The browser connects only to the proxy; the app's own ports are closed to the internet.
2. The proxy manages the HTTPS certificate and decrypts traffic.
3. It forwards by URL: `/api` to the API, the rest to the site.
4. On the way it can compress, limit size and time, and cache.

```mermaid
flowchart LR
B[Browser] -->|HTTPS 443| N[Reverse proxy]
N -->|/| W[Web :3000]
N -->|/api| A[API :4000]
N -->|/files| F[Storage]
```

### Code example

```text
# Caddyfile: HTTPS certificates are issued and renewed automatically
example.az {
  encode zstd gzip
  handle /api/* {
    reverse_proxy localhost:4000
  }
  handle {
    reverse_proxy localhost:3000
  }
}
```

## Real scenario

One Hetzner server runs a site, an API and an admin panel, each on its own port. All ports are open and a bot finds the admin one. You install Caddy: only 443 stays public, the admin panel gets its own domain and login, and certificates renew themselves.

## When you need it

- **You need it:** you run several services on your own server (VPS)
- **Not yet:** your site is on Vercel, Cloudflare Pages or Netlify: the proxy already exists.

## What AI gets wrong here

- It ignores the real IP behind the proxy, so all users look like one IP.
- It blindly trusts `X-Forwarded-For`, although anyone can write that header.
- It forgets a body size limit, and a 5 GB file fills the server.

## Checklist

- [ ] Only 80 and 443 are open from outside
- [ ] HTTP redirects to HTTPS
- [ ] Logs show the real user IP
- [ ] Request size and time limits are set

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Reverse proxies" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find app ports open to the internet, missing HTTPS redirect, wrong client IP handling (X-Forwarded-For) and missing body size limits
2. PLAN (wait for my approval): propose one proxy config with TLS, timeouts, compression and size limits
3. TEST: check that only 80 and 443 answer from outside and that the app logs the real client IP

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Proxy vs Reverse Proxy (Real-world Examples)](https://www.youtube.com/watch?v=4NB0NDtOwIQ) — ByteByteGo, 5:17 (EN)

**Related topics:** [Load balancing](load-balancing.md) · [TLS](../08-security/tls.md) · [API gateways](api-gateways.md) · [CDN](cdn.md)

---

← [Load balancing](load-balancing.md) · [Traffic and scalability](README.md) · [API gateways](api-gateways.md) →
