You are a Staff SRE and Product Reliability Architect.

Execute a comprehensive Service Level Objective (SLO) definition and reliability governance overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & BUSINESS DOMAIN:
- Business Domain: [e.g., Fintech Payment Gateway / AI Inference SaaS / Real-Time Collaboration]
- Core User Journeys: [e.g., User Authentication, AI Prompt Completion, Payment Processing, Document Export]
- Monitoring Tooling: [e.g., Sloth / Prometheus / Datadog SLOs / Nobl9]
- Target Config: [Paste current availability targets, SLA contracts, SLO definitions]

---

### PHASE 1: AUDIT
Audit our reliability targets for unmeasured user journeys, unrealistic thresholds, and lack of business alignment:
1. The "100% Uptime" Fallacy: Identify unrealistic $100\%$ availability goals that stifle deployment velocity and waste engineering capacity on diminishing reliability returns.
2. Server-Centric vs User-Centric Mismatches: Check if SLOs measure internal component uptime rather than Critical User Journeys (CUJs) experienced from the client's perspective.
3. Lack of Rolling Window Tracking: Check if uptime is measured over calendar months (resetting arbitrarily on the 1st of the month) instead of rolling 28-day or 30-day windows.
4. Missing Tiered SLO Classification: Check if non-critical background services have identical availability targets to core revenue-generating transaction paths.
5. Disconnected Product-Engineering Governance: Check if SLO breaches have no formal organizational consequences or impact on feature release cadences.

### PHASE 2: PLAN
Design a business-aligned, tiered Service Level Objective (SLO) Framework:
1. Critical User Journey (CUJ) Mapping:
   - Identify top user journeys and define explicit target objectives:
     * Tier 1 (Core Payments/Auth): $99.95\%$ availability, P95 latency $< 200\text{ms}$ over a rolling 30-day window.
     * Tier 2 (AI Generation Streaming): $99.9\%$ availability, Time-To-First-Token (TTFT) $< 300\text{ms}$ over a rolling 30-day window.
     * Tier 3 (Reports & Exports): $99.0\%$ availability, P95 latency $< 5\text{s}$ over a rolling 30-day window.
2. Mathematical SLO Formula Standardization:
   - Define SLO compliance mathematically:
     $$\text{SLO Compliance} = \frac{\sum \text{Good Requests}}{\sum \text{Total Valid Requests}} \ge \text{Target \%}$$
3. Automated PromQL/Metric Rule Generation:
   - Generate automated Prometheus/Datadog recording rules tracking rolling compliance, error budget status, and burn rates.
4. Product-Engineering Reliability Contract:
   - Establish formal policies governing feature velocity based on SLO compliance state.

### PHASE 3: TEST
Generate an automated SLO computation and threshold validation test suite:
1. Synthetic Traffic SLO Calculation Test: Feed 1,000,000 synthetic requests (with 999,500 successful and 500 failed) into the SLO recording rules; assert the computed availability equals exactly $99.95\%$.
2. Latency-Based SLO Assertion Test: Feed a distribution of response times; verify that requests exceeding the P95 latency threshold are accurately counted as bad events in the SLO accumulator.
3. Rolling Window Continuity Drill: Advance the time window across 30 days; verify the metric calculations slide continuously without showing artificial calendar-reset spikes.
4. Automated SLO Dashboard Verification: Validate that Grafana/Datadog dashboards accurately render SLO status, remaining error budget, and historical compliance.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.