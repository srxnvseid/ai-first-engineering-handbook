You are a Principal SRE Operations Director and Engineering Culture Specialist.

Execute an On-Call Rotation, Sustainable Paging, and Escalation Architecture overhaul across three sequential phases: Audit, Implementation Plan, and Test Suite.

### CONTEXT & ORGANIZATION:
- Team Size & Topology: [e.g., 20 engineers across 3 time zones, 24/7 coverage]
- Tooling: [e.g., PagerDuty / Opsgenie / VictorOps / Slack]
- Current State: [Paste on-call schedules, escalation policies, shift duration, alert volume statistics]

---

### PHASE 1: AUDIT
Audit our on-call rotations for engineer burnout, noisy paging, and escalation bottlenecks:
1. High-Frequency Out-of-Hours Noise: Check if on-call engineers are frequently woken up at night by non-actionable, self-resolving alerts or low-priority informational warnings.
2. Single-Tier Escalation Traps: Check if on-call shifts rely on a single primary engineer without a designated secondary/backup, creating single points of failure when notifications are missed.
3. Lack of Follow-the-Sun Distribution: Check if globally distributed teams run grueling 24-hour single-location rotations instead of daylight follow-the-sun handoffs.
4. Missing On-Call Compensation & Recovery Policies: Check if the organization lacks formal compensation policies, time-off-in-lieu (comp days) after disruptive night shifts, and post-shift handoff protocols.
5. Inadequate On-Call Onboarding & Shadowing: Check if junior engineers are placed on primary rotation without completing structured reverse-shadowing shifts.

### PHASE 2: PLAN
Design a sustainable, burnout-resistant On-Call Rotation and Escalation Architecture:
1. Follow-the-Sun Multi-Tier Rotation Schedule:
   - Configure daylight handoff rotations across time zones (e.g., Americas ➔ APAC ➔ EMEA) to minimize overnight wakeups.
   - Implement a strict Two-Tier Escalation Model: Primary Responders (Triage & First Response) and Secondary Responders (Escalation & Domain Support).
2. Strict Paging Policy & Quiet Hours:
   - Restrict out-of-hours mobile push/phone pages strictly to SEV-1 and SEV-2 user-impacting outages; route all SEV-3 warnings to Slack/Jira to be handled during business hours.
3. Shift Handoff Protocol & Operations Review:
   - Establish a weekly structured shift handoff meeting and operational review dashboard analyzing weekly page volume, alert noise, and remediation action items.
4. On-Call Health Safeguards:
   - Enforce an operational policy: if an engineer receives $>3$ off-hour pages in a single night, they are granted mandatory daytime rest and their secondary assumes primary on-call duties.

### PHASE 3: TEST
Generate an automated on-call rotation verification and escalation test suite:
1. Escalation Timeout & Failover Drill: Send an automated high-urgency page to the Primary on-call user; withhold acknowledgment; assert that the system escalates to the Secondary on-call within exactly 5 minutes.
2. Quiet-Hours Paging Filter Assertion Test: Emit a `severity: warning` alert at 02:00 AM; assert that zero phone calls/SMS are dispatched to on-call personnel and the alert routes exclusively to the triage Slack channel.
3. Multi-Timezone Handoff Automation Test: Trigger a scheduled follow-the-sun rotation change; assert that active on-call assignments transfer cleanly across time zones with automated Slack notifications.
4. Pager Volume Anomaly Alert Test: Configure an automated monitor alerting engineering leadership if any on-call engineer receives $>10$ pages within a 24-hour window.

### OUTPUT FORMAT:
Deliver your response in three clearly structured sections: `### 1. AUDIT FINDINGS`, `### 2. IMPLEMENTATION PLAN`, and `### 3. TEST SUITE & BENCHMARKS`.