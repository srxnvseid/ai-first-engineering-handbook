[Azərbaycanca](../../az/07-skills-and-workflows/write-a-skill.md) · **English** · [Русский](../../ru/07-skills-and-workflows/write-a-skill.md)

# Write your own skill

> If you have written the same explanation three times, it is time to make it a file.

## Structure

```text
.agents/skills/price-check/       (for Claude Code: .claude/skills/price-check/)
├─ SKILL.md            name, description, steps
├─ references/         long material, read only when needed
└─ scripts/            the part that must run the same way each time
```

## Example

```markdown
---
name: price-check
description: Checks the current price and free limits of a cloud service on its official page. Use when the user
  asks what a service costs, compares services, or adds a new paid dependency.
---

# Price check

1. Open the official pricing page. Never use memory or a blog post.
2. Record: free limit, first paid plan (month and year), what is billed by usage, the date you looked.
3. Calculate the monthly cost for the user's numbers. If they gave none, ask for users per month.
4. Check the last release of the service's SDK and whether a shutdown was announced.

## Output
One table row per service, then one sentence of advice. Mark anything you could not confirm.

## Common mistakes
- Yearly price shown as monthly. Look for "billed annually".
- "Unlimited" with a fair use limit in the small print.
```

## 6 rules of a good skill

1. **The description is the most important line.** Say what it does and **when** to use it: the agent chooses by it alone.
2. Do not write what the model already knows. Only your rule, your path, your traps.
3. Keep it under 500 lines and move long material to `references/`.
4. Give the reason: "...because old customers still use v1".
5. A script for exact work, text for judgement.
6. No secrets, personal paths or customer data: the file may be shared.

## Test it

- [ ] Ask 5 real questions without naming the skill: does it start when it should?
- [ ] Ask 5 questions where it does not fit: does it stay quiet?
- [ ] Compare the result with and without the skill. If there is no difference, delete it.

You can turn the checklist of any lesson in this handbook into a skill: [Train your AI](../00-start-here/train-your-ai.md).

- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
