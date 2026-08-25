# 🔒 Domain 08: Security

> **The architectural discipline of defense-in-depth, zero-trust network boundaries, cryptographic identity verification, perimeter defense, and data protection at rest and in transit.**

---

## 📑 Table of Contents

| Concept | Architectural Role | Prompt Blueprint |
| --- | --- | --- |
| **[SQL Injection](https://www.google.com/search?q=./sql-injection/)** | Parameterized query enforcement, prepared statements, and ORM query hygiene | [`prompt/master-prompt.md`](https://www.google.com/search?q=./sql-injection/prompt/master-prompt.md) |
| **[XSS](https://www.google.com/search?q=./xss/)** | Contextual output encoding, DOM sanitization, and strict Content Security Policies (CSP) | [`prompt/master-prompt.md`](https://www.google.com/search?q=./xss/prompt/master-prompt.md) |
| **[SSRF](https://www.google.com/search?q=./ssrf/)** | Socket-level private IP blocklists, egress proxying, and cloud metadata (IMDSv2) protection | [`prompt/master-prompt.md`](https://www.google.com/search?q=./ssrf/prompt/master-prompt.md) |
| **[CSRF](https://www.google.com/search?q=./csrf/)** | SameSite cookie attributes, cryptographic anti-CSRF tokens, and Origin/Referer verification | [`prompt/master-prompt.md`](https://www.google.com/search?q=./csrf/prompt/master-prompt.md) |
| **[Secrets Management](https://www.google.com/search?q=./secrets-management/)** | KMS/Vault integration, envelope encryption, dynamic secret leases, and automated rotation | [`prompt/master-prompt.md`](https://www.google.com/search?q=./secrets-management/prompt/master-prompt.md) |
| **[IAM](https://www.google.com/search?q=./iam/)** | Principle of Least Privilege (PoLP), fine-grained RBAC/ABAC policies, and temporary session tokens | [`prompt/master-prompt.md`](https://www.google.com/search?q=./iam/prompt/master-prompt.md) |
| **[OAuth](https://www.google.com/search?q=./oauth/)** | OAuth 2.0 / OIDC identity delegation, PKCE authorization code grants, and scope enforcement | [`prompt/master-prompt.md`](https://www.google.com/search?q=./oauth/prompt/master-prompt.md) |
| **[JWT Rotation](https://www.google.com/search?q=./jwt-rotation/)** | Asymmetric key signing (RS256/ES256), JWKS endpoint caching, and refresh token family revocation | [`prompt/master-prompt.md`](https://www.google.com/search?q=./jwt-rotation/prompt/master-prompt.md) |
| **[TLS](https://www.google.com/search?q=./tls/)** | TLS 1.3 enforcement, secure cipher suite selection, and HTTP Strict Transport Security (HSTS) | [`prompt/master-prompt.md`](https://www.google.com/search?q=./tls/prompt/master-prompt.md) |
| **[Encryption at Rest](https://www.google.com/search?q=./encryption-at-rest/)** | AES-256-GCM disk encryption, Customer-Managed Keys (CMK), and column-level payload protection | [`prompt/master-prompt.md`](https://www.google.com/search?q=./encryption-at-rest/prompt/master-prompt.md) |
| **[Encryption in Transit](https://www.google.com/search?q=./encryption-in-transit/)** | Mutual TLS (mTLS) service-to-service communication, certificate rotation, and mesh encryption | [`prompt/master-prompt.md`](https://www.google.com/search?q=./encryption-in-transit/prompt/master-prompt.md) |
| **[WAF](https://www.google.com/search?q=./waf/)** | Layer 7 request inspection, OWASP Top 10 rule matching, and IP reputation filtering | [`prompt/master-prompt.md`](https://www.google.com/search?q=./waf/prompt/master-prompt.md) |
| **[DDoS Protection](https://www.google.com/search?q=./ddos-protection/)** | Volumetric Layer 3/4 edge mitigation, Anycast BGP routing, and SYN flood absorption | [`prompt/master-prompt.md`](https://www.google.com/search?q=./ddos-protection/prompt/master-prompt.md) |
| **[CORS](https://www.google.com/search?q=./cors/)** | Cross-Origin Resource Sharing governance, preflight caching, and origin whitelisting | [`prompt/master-prompt.md`](https://www.google.com/search?q=./cors/prompt/master-prompt.md) |

---

## 🔍 Domain Overview

In modern distributed and cloud-native systems, security cannot be treated as an isolated boundary or an afterthought applied before release. Perimeter-only security models (the "castle-and-moat" approach) fail completely against modern attack vectors involving credential theft, supply-chain vulnerabilities, and lateral network movement.

**Security engineering establishes a Zero-Trust Architecture across the entire application lifecycle:**

1. **Never Trust, Always Verify:** Every internal RPC, database query, and user interaction must be authenticated, authorized, and cryptographically verified regardless of network location.
2. **Defense-in-Depth:** Implementing overlapping layers of defense—combining Edge WAFs, API gateway rate limiting, socket-level egress firewalls, input sanitization, and database-level Row Level Security (RLS).
3. **Cryptographic Identity Governance:** Replacing long-lived static API keys with short-lived, asymmetric cryptographically signed tokens (OAuth 2.0 / JWT) paired with automated certificate and secret rotation engines.
4. **Data Privacy & Cryptographic Segregation:** Ensuring data is encrypted at rest using envelope encryption with hardware security modules (HSM) and in transit via strict TLS 1.3 / mTLS pipelines.

---

## ⚖️ Why Security Engineering Is Critical

A single unhandled input or exposed network interface can undermine an entire platform's scalability, reliability, and business survival:

* **The Cloud Metadata SSRF Exfiltration:** When an application provides URL-fetching functionality (e.g., fetching a user avatar or PDF webhook) without DNS/socket-level validation, an attacker can query internal link-local addresses (`[http://169.254.169.254/](http://169.254.169.254/)`) to steal IAM role credentials and compromise cloud infrastructure.
* **The Asymmetric-to-Symmetric JWT Algorithm Confusion:** A backend accepting JWTs without enforcing strict algorithm verification allows attackers to change the token header from `RS256` to `HS256`, signing arbitrary admin payloads using the server's public key as the HMAC secret.
* **Reflected CORS Credential Scraping:** Setting `Access-Control-Allow-Origin: request.headers.origin` while enabling `Access-Control-Allow-Credentials: true` allows malicious third-party websites to execute authenticated cross-origin API requests and exfiltrate sensitive user data.
* **Unbounded Secrets Sprawl:** Hardcoding API keys or storing unrotated database passwords directly in environment files or source code repositories leads to persistent unauthorized access following developer credential leaks.

---

## 💥 Real-World Case Studies & Production Outages

### 1. The Cloud Instance Metadata (IMDS) SSRF Breach

* **Failure Scenario:** A document management platform allowed users to import invoices by submitting a remote image URL for automated OCR processing.
* **Root Cause:** The image-downloading microservice accepted arbitrary URLs without validating the target IP address. An attacker supplied the AWS EC2 Instance Metadata Service address (`[http://169.254.169.254/latest/meta-data/iam/security-credentials/app-role](http://169.254.169.254/latest/meta-data/iam/security-credentials/app-role)`).
* **Impact:** The attacker extracted temporary IAM role credentials, bypassed perimeter network firewalls, and downloaded 3.2 million sensitive customer PDF documents from private Amazon S3 buckets.
* **Systemic Fix:** Enforced **AWS IMDSv2** (requiring session token headers to block blind SSRF), migrated fetchers to isolated egress proxies, and implemented low-level socket IP resolution checks that strictly reject requests resolving to private RFC 1918 or link-local (`169.254.0.0/16`) subnets before establishing TCP connections.

---

### 2. The JWT Algorithm Confusion Privilege Escalation

* **Failure Scenario:** An enterprise SaaS platform allowed unauthorized users to elevate their privileges to global system administrators.
* **Root Cause:** The authentication service used an unconstrained JWT library. The verification logic inspected the token header's `alg` parameter dynamically: if the header specified `HS256`, the library treated the server's public RSA verification key (a publicly accessible string) as the HMAC shared secret.
* **Impact:** An attacker created a forged token with `{ "role": "admin" }`, signed it with the public RSA certificate using HMAC-SHA256, and gained full administrative access to all customer tenant databases.
* **Systemic Fix:** Enforced strict **Algorithm Whitelisting**: hardcoded verification to strictly accept `RS256` or `ES256`, rejected tokens specifying dynamic or insecure algorithms (`none`, `HS256`), and configured automated public key fetching through a standardized JSON Web Key Set (JWKS) endpoint.

---

### 3. The Permissive CORS Wildcard Data Leak

* **Failure Scenario:** A fintech banking API allowed third-party phishing websites to scrape real-time user balances and transaction histories without user knowledge.
* **Root Cause:** To resolve local development CORS errors, developers configured the API gateway middleware to dynamically reflect the incoming `Origin` header into `Access-Control-Allow-Origin` while keeping `Access-Control-Allow-Credentials: true`.
* **Impact:** When authenticated banking customers visited a malicious site, hidden background JavaScript sent authenticated `fetch()` requests to the banking API. The browser included the user's session cookies and allowed the malicious site to read the JSON response.
* **Systemic Fix:** Replaced dynamic origin reflection with a strict, immutable whitelist of authorized domain origins, set cookie attributes to `SameSite=Lax` or `SameSite=Strict` with `Secure` and `HttpOnly` flags, and enforced anti-CSRF tokens on all mutating operations.

---

## 🛠️ Navigating This Domain

Every sub-concept inside this directory contains:

1. **A Technical Deep-Dive (`README.md`):** Complete attack trees, threat models, cryptographic handshakes, and architectural defense implementations.
2. **A Production Master Prompt (`prompt/master-prompt.md`):** A standardized 3-stage prompt (**Audit ➔ Plan ➔ Test**) to scan codebases for security vulnerabilities, architect zero-trust defenses, and generate automated penetration testing, fuzzing, and security regression scripts.