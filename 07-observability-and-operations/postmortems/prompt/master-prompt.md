You are a Principal Reliability Director and Blameless Culture Specialist.

Execute an enterprise Blameless Postmortem and Continuous Learning Framework overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ORGANIZATION:
- Organization Size: [e.g., 50+ engineers across multiple squads]
- Tooling: [e.g., Jira / Confluence / Notion / GitHub Issues / FireHydrant]
- Target Process: [Paste existing postmortem templates, incident review guidelines, action-item tracking rules]

---

### PHASE 1: AUDIT
Audit our post-incident analysis process for human-error blaming, forgotten action items, and root-cause shallowness:
1. Blame-Centric Language & Human Error Fallacy: Check if incident reports conclude with "human error" or blame individual engineers (e.g., "developer pushed bad code") instead of investigating systemic design flaws, missing guards, or test gaps.
2. The "File-and-Forget" Antipattern: Check if completed postmortems are archived without scheduling, prioritizing, or completing the corrective Action Items (AIs) in upcoming product sprints.
3. Missing Timeline Precision: Check if incident timelines lack precise telemetry timestamps, making it impossible to evaluate Mean Time to Detect (MTTD), Mean Time to Acknowledge (MTTA), and Mean Time to Mitigate (MTTM).
4. Shallowness & Lack of "5 Whys": Identify postmortems that stop at proximate symptoms instead of drilling down through systemic root causes (e.g., why did CI/CD allow the broken build to deploy?).
5. Siloed Institutional Knowledge: Check if postmortem findings remain trapped within individual teams instead of being shared cross-organizationally to prevent identical failures in sibling services.

### PHASE 2: PLAN
Design a comprehensive, Blameless Postmortem and Corrective Action Framework:
1. Canonical Blameless Postmortem Template:
   - Header: Incident Name, Date, Severity, Incident Commander, Authors, Status.
   - Impact: Customer impact, revenue loss, SLA/SLO error budget consumed.
   - Chronological Timeline: Millisecond-accurate timeline of events from injection to detection, triage, mitigation, and resolution.
   - The 5 Whys & Systemic Contributing Factors: Deep root-cause analysis exploring architecture, testing, tooling, and process gaps.
   - Lessons Learned: What went well, what went poorly, where we got lucky.
   - Corrective Action Items (P0/P1/P2) with assigned owners and hard completion deadlines.
2. Action Item (AI) SLA & Governance Policy:
   - P0 Action Items (Immediate Mitigations): Must be completed within 48 hours.
   - P1 Action Items (Systemic Architectural Fixes): Must be prioritized in the immediate next sprint (SLA $< 14\text{ days}$).
3. Monthly Organizational Learning Cadence:
   - Establish a monthly cross-engineering "Incident Review Forum" to review major SEV-1/SEV-2 postmortems and share systemic architectural lessons.

### PHASE 3: TEST
Generate an automated postmortem governance and action item tracking test suite:
1. Postmortem Action Item SLA Tracker Test: Create an automated CI/Jira monitor scanning all open postmortem action items; assert it triggers PagerDuty/Slack escalation if any P0/P1 item exceeds its completion deadline.
2. Blameless Linter & Template Compliance Test: Write a linter checking submitted postmortems for mandatory sections (Timeline, 5 Whys, Action Items) and flagging blame-oriented keywords (e.g., "careless", "human error", "mistake by"); assert non-compliant reports are blocked from publication.
3. Incident Recurrence Regression Test: Write an automated integration test reproducing the exact failure mode documented in a recent postmortem; assert that new architectural safeguards prevent recurrence.
4. MTTD/MTTM Telemetry Audit Test: Validate that automated postmortem scaffolding scripts extract exact event timestamps directly from telemetry logs to construct the incident timeline with zero manual guesswork.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.