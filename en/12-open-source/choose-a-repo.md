[Azərbaycanca](../../az/12-open-source/choose-a-repo.md) · **English** · [Русский](../../ru/12-open-source/choose-a-repo.md)

# How to choose an open source repo

> A 10-minute check protects you from a dependency you would carry for years.

| Check | Good | Bad |
| --- | --- | --- |
| Last release | within 6 months | over a year or archived |
| Licence | MIT, Apache-2.0, BSD | none, AGPL (for a closed product), "personal only" |
| Replies | Issues answered within a week | hundreds unanswered |
| Who maintains it | several people or a company | one person, silent for a year |
| Installing | clear, no scripts | an unknown script wants admin rights |
| Way out | data can be exported | its own format |

## Prompt to check with AI

```text
Evaluate this repository for my project: [link]. My use: [what, commercial or not, team size].
Check from the repo itself: last release, open and closed issues in 90 days, number of active maintainers, licence and
what it forbids, install scripts, permissions it asks for, known vulnerabilities, and how I would leave it later.
Name two alternatives. Finish with: use it, use it with limits, or avoid it, and the one fact that decided it.
Reply in English.
```

## Licences at a glance

- **MIT, Apache-2.0, BSD:** free for commercial use, keep the author's notice.
- **GPL:** if you distribute the program you must open your code.
- **AGPL:** the same applies even when it only runs on your server.
- **BSL, FSL, Sustainable Use:** fine for your own work, not for selling a competing service.
- **No licence:** all rights stay with the author, do not use it.

---

[← Section](README.md) · [Home](../../README.en.md)
