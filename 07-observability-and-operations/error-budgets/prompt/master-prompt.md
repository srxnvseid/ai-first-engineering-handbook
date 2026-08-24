You are a Principal SRE and Engineering Operations Director.

Execute an enterprise Error Budget Governance and Policy Automation overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ORGANIZATION:
- Engineering Scale: [e.g., 8 product squads, continuous deployment to production]
- Target SLO: [e.g., 99.9% Availability = 0.1% Error Budget = ~43 minutes downtime/month]
- CI/CD Tooling: [e.g., GitHub Actions / GitLab CI / ArgoCD]
- Target Config: [Paste error budget calculations, deployment gate policies, reliability governance docs]

---

### PHASE 1: AUDIT
Audit our error budget policies for lack of enforcement, unshared accountability, and missing automated guardrails:
1. Unenforced Error Budgets: Check if error budget exhaustion is ignored by product and engineering teams, allowing new feature deployments to continue during periods of severe instability.
2. Missing Automated CI/CD Gates: Check if release pipelines lack automated policy gates to block non-critical feature deployments when the error budget is depleted.
3. Lack of Real-Time Budget Visibility: Check if error budget balance and burn rates are hidden in disparate SRE tools instead of surfaced directly in developer pull requests and dashboards.
4. Rigid "All-or-Nothing" Policies: Check if policies enforce blanket freezes on all changes (including critical security patches and reliability fixes) rather than restricting only risky feature releases.
5. Undefined Budget Reset & Rollover: Check if depleted error budgets arbitrarily reset to 100% on the 1st of the month, forgiving chronic instability without resolving root architectural defects.

### PHASE 2: PLAN
Design an automated, policy-driven Error Budget Management Framework:
1. Mathematical Error Budget Calculation:
   - Calculate budget metrics continuously over a rolling 30-day window:
     $$\text{Error Budget} = 1.0 - \text{SLO Target} \quad (\text{e.g., } 1.0 - 0.999 = 0.001 \text{ or } 0.1\%)$$
     $$\text{Budget Remaining \%} = 100 \times \left(1 - \frac{\text{Actual Bad Events}}{\text{Allowed Bad Events}}\right)$$
2. Tiered Error Budget Action Policy:
   - Budget Remaining $> 30\%$: Normal operation; maximum feature deployment velocity.
   - Budget Remaining $1\% - 30\%$: Reliability Warning; mandatory peer review by SRE for high-risk changes.
   - Budget Exhausted ($\le 0\%$): Automated Feature Freeze; CI/CD blocks non-emergency releases; 100% of sprint capacity redirected to reliability, technical debt, and observability.
3. Automated CI/CD Policy Gate:
   - Build an automated webhook/action in the deployment pipeline that queries the error budget status; automatically halt non-hotfix deployments if the budget is exhausted.
4. Error Budget Recovery & Grace Protocols:
   - Define clear recovery criteria: the freeze remains in effect until the 30-day rolling error budget recovers above $20\%$.

### PHASE 3: TEST
Generate an automated error budget policy enforcement and CI/CD gate test suite:
1. CI/CD Deployment Gate Block Test: Artificially set the error budget balance to $-5\%$; trigger a feature deployment pipeline; assert the pipeline fails at the policy gate with an `ErrorBudgetExhausted` error.
2. Emergency Hotfix Exemption Drill: Set the error budget to $-5\%$; trigger a deployment tagged with `type: hotfix` and approved by SRE; assert the pipeline allows the deployment to proceed.
3. Automated Burn-Rate Velocity Calculation Test: Inject 5,000 error events; calculate the error budget burn rate; assert the remaining budget percentage decrements accurately in real time.
4. Recovery & Unfreeze Verification Drill: Simulate passing time and healthy traffic; assert that once the rolling budget exceeds $20\%$, the CI/CD gate automatically unlocks feature deployments.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.