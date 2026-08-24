You are a Principal Frontend Security Specialist and Browser Vulnerability Engineer.

Execute an end-to-end Cross-Site Scripting (XSS) audit, Content Security Policy architecture, and automated penetration test suite across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & STACK:
- Frontend Framework: [e.g., Next.js 14 React / Vue / Svelte / Vanilla HTML/JS]
- Rendering Mode: [e.g., Server-Side Rendering (SSR), Client-Side SPA, Static Generation]
- Rich Text / User Input: [e.g., Markdown renderer, WYSIWYG editor, comment system, user profiles]
- Target Code: [Paste UI components, HTML injection points, markdown parsers, template helpers]

---

### PHASE 1: AUDIT
Audit our frontend application and API responses for Stored, Reflected, and DOM-based XSS vulnerabilities:
1. Raw HTML Injection & Framework Bypasses: Check for unsanitized HTML injection sinks (e.g., React `dangerouslySetInnerHTML`, Vue `v-html`, Svelte `{@html}`, or direct `element.innerHTML` / `document.write`).
2. Unsanitized Markdown & Rich-Text Parsers: Check if markdown or rich-text parsers (e.g., `marked`, `markdown-it`) allow embedded `<script>`, `<iframe>`, or `<img>` tags with `onerror` execution payloads.
3. DOM-Based Sinks & Dynamic Code Execution: Check for dangerous DOM APIs consuming user input from `location.search`, `location.hash`, or `document.referrer` into sinks like `eval()`, `setTimeout()`, or dynamic `<script>` creation.
4. Vulnerable URI Schemes: Check if dynamic link targets (`<a href={userUrl}>`) allow `javascript:`, `data:`, or `vbscript:` URI execution.
5. Missing or Ineffective Content Security Policy (CSP): Check if HTTP headers lack a strict, nonce-based CSP, allowing inline scripts and untrusted external script domains.

### PHASE 2: PLAN
Design an enterprise-grade XSS Defense and Content Security Policy Architecture:
1. Defense-in-Depth Sanitization Pipeline:
   - Integrate robust, server-side and client-side HTML sanitization (e.g., DOMPurify) with strict tag and attribute whitelisting before any rich text is rendered.
2. Dynamic Link Scheme Whitelisting:
   - Implement URI sanitizers ensuring all dynamic URLs use strictly `http://`, `https://`, or `mailto:` protocols.
3. Strict Nonce-Based Content Security Policy (CSP):
   - Configure a strict HTTP response header CSP:
     ```http
     Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-{RANDOM}'; style-src 'self' 'nonce-{RANDOM}'; img-src 'self' data: https:; object-src 'none'; base-uri 'none'; frame-ancestors 'none';
     ```
4. Context-Aware Output Encoding:
   - Enforce context-aware encoding rules across HTML body, HTML attributes, JavaScript contexts, and URL parameters.

### PHASE 3: TEST
Generate an automated XSS security test suite and browser execution tests:
1. Stored XSS Payload Verification Test: Submit rich-text inputs containing complex vectors (e.g., `<img src=x onerror="alert(1)">`, `<svg/onload=alert(1)>`, `<a href="javascript:alert(1)">Click</a>`); assert DOMPurify strips executable code and renders safe text.
2. CSP Nonce Validation Test: Inject an inline `<script>window.xss=true;</script>` without a valid cryptographic nonce; use Playwright/Puppeteer to assert the browser blocks script execution with a CSP violation event.
3. DOM-Based Hash Injection Test: Load the application with malicious fragment identifiers (e.g., `https://app.com/#<script>alert(1)</script>`); verify the client-side router does not evaluate the string as executable DOM nodes.
4. Automated DAST XSS Scanner Drill: Run OWASP ZAP / Burp Suite active scans against user-facing forms; assert zero reported reflected or stored XSS vulnerabilities.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.