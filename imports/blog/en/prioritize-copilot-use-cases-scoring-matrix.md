---
title: "Prioritize Copilot Use Cases: A Scoring Matrix for Pilots"
summary: "Prioritize Copilot use cases by frequency, effort and error risk, then check data readiness and workflow fit. A scoring matrix to pick the first pilots."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [copilot-adoption, copilot, champions-network, copilot-analytics]
video: BmC4yWVGp90
video_title: "Why Copilot Fails Most Businesses   Data, Adoption and Use Cases You Need for Real Productivity in M"
video_date: 2026-12-08
keypoints:
  - "Microsoft's change management guidance for Teams recommends no more than three business scenarios for initial pilots, with users and business professionals from those areas."
  - "Microsoft's own internal rollout ranked roles by enthusiasm, readiness, number of people in the role and fit for repetitive, context-rich or communication-intensive tasks."
  - "A strong first Copilot use case is frequent, takes real effort or carries error risk, and runs on content with one agreed source of truth."
  - "Microsoft's adoption guidance says high Copilot usage does not necessarily mean the work or the business results have improved."
  - "A baseline per use case records the workflow, the metric, the starting point and the target, taken from the system that already tracks the work."
  - "My rule of thumb: a use case that scores high on value but low on data readiness goes on the backlog, not into the pilot."
faq:
  - q: "How many Copilot use cases should a first pilot include?"
    a: "Microsoft's change management guidance for Teams recommends no more than three business scenarios for initial pilots. Microsoft's internal rollout used three hero scenarios per role. My recommendation: start with one team and one to three use cases, so you can still measure each one cleanly."
  - q: "Are email drafting and meeting recaps bad Copilot use cases?"
    a: "They are fine for getting people started, but weak as proof of value. The time saved per task is small and hard to measure, so they rarely convince a budget owner. Use them for onboarding and pick a heavier recurring process as the pilot that you report on."
  - q: "Where can I find ready-made Copilot scenarios?"
    a: "The Microsoft Scenario Library on adoption.microsoft.com lists AI scenarios by function, such as Finance, Human Resources, IT, Legal and Sales, and by industry. It also links to downloadable scenario kits and day-in-the-life guides. Treat them as a long list and score them against your own processes."
  - q: "Who should score the use cases, IT or the business?"
    a: "The business owns the scores for frequency, effort and risk, because only the team knows how often a task happens and what an error costs. IT scores data readiness and access. A champion from the pilot team should join both, since they test the prompts later."
  - q: "What if a high-value use case fails the data readiness check?"
    a: "Do not pilot it yet. Fix the source first: agree on one authoritative location, archive old versions and correct permissions. Otherwise Copilot gives confident answers from mixed versions, and users lose trust in the tool rather than in the data."
---

To prioritize Copilot use cases, score each candidate task on how often it happens, how much effort it takes and how costly an error is, then check whether its data is clean and whether Copilot can sit inside the existing workflow. Pilot the one to three tasks that score high on value and readiness, and measure them against a baseline.

Many Copilot rollouts that stall did not pick the wrong tool. They picked the wrong first tasks, such as a nicer email or a tidier meeting recap. Those look good in a demo, but nobody can prove they paid for the license. This guide gives you a scoring matrix and the checks that decide which use cases go first.

## What makes a good Copilot use case?

A good Copilot use case is a recurring task with measurable effort or risk, built on content that Copilot can find in one reliable place. It removes real work, not just a few keystrokes.

Microsoft's Inside Track team described how Microsoft chose roles for its own role-based rollout. The rubric used enthusiasm for adoption, readiness for deeper engagement, the number of people in the role and how applicable Copilot is, especially for repetitive, context-rich or communication-intensive tasks. Each role got three hero scenarios, each with six steps and six Copilot prompts.

Typical candidates that meet this bar:

- Monthly finance reporting packages that pull from the same sources every month.
- Recurring compliance or regulatory summaries.
- First-level IT ticket triage, where many requests follow the same pattern.
- Status reports built from existing project lists in SharePoint.

## How do you score and prioritize Copilot use cases?

Score each candidate from 1 to 3 on five criteria and add the points, for a maximum of 15. The first three criteria measure value; the last two measure readiness. This matrix is my own method, built on the selection criteria Microsoft publishes, not a Microsoft framework.

| Criterion | 1 point | 3 points | Who scores it |
|---|---|---|---|
| Frequency | Quarterly or ad hoc | Daily or weekly | Business team |
| Effort | Minutes per occurrence | Hours per occurrence | Business team |
| Error risk | Typo-level impact | Compliance, financial or customer impact | Business owner |
| Data readiness | Sources scattered, versions unclear | One agreed source of truth, permissions correct | IT and content owner |
| Workflow fit | Users must switch apps to use Copilot | Copilot sits in the app where the work happens | Champion and team lead |

My rule of thumb: a use case needs at least two of the three value criteria at 3 points to be worth a pilot. If it scores high on value but 1 on data readiness, it goes on the backlog until the source is fixed.

Run the scoring in a one-hour workshop per team:

1. List ten candidate tasks.
2. Score each one on the five criteria.
3. Move anything with data readiness at 1 to the backlog.
4. Keep the top one to three for the pilot.

Microsoft's change management guidance for Teams recommends no more than three business scenarios for initial pilots, with users and business professionals from those areas.

## Why does data readiness decide the ranking?

Copilot surfaces any organizational data the user has at least view permissions to, outdated drafts included. If old and new versions sit side by side, Copilot can give confident but wrong answers. A use case on messy data damages trust faster than a weak use case on clean data.

Before a use case enters the pilot, check three points:

1. **One source of truth.** The team names one authoritative location for the content the task needs.
2. **Naming and lifecycle.** Old drafts are archived or deleted, so last quarter's numbers do not mix with this quarter's.
3. **Access.** The people in the pilot can reach the right version, and nobody else can reach what they should not.

For a structured check of permissions and ownership, use the [Microsoft 365 AI readiness assessment](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-ai-readiness-assessment/).

## Which Copilot use cases should you avoid first?

Avoid use cases that save a few minutes per person, happen rarely or require users to leave their normal tool. They create early curiosity and then fade, and the rollout ends up looking like a trial that never advanced.

| Weak first pilot | Why it fails | Stronger alternative |
|---|---|---|
| "Write better emails" for everyone | Small, scattered gains nobody can measure | Standard replies for one support queue |
| Meeting recaps for all staff | Useful, but no business metric moves | Weekly project status from existing lists |
| Ad hoc research questions | Rare, hard to baseline | Recurring monthly finance package |
| A Copilot step in a tool the team does not use | Extra context switch, quickly abandoned | Copilot in the app where approvals already happen |

Keep the light tasks for onboarding. Report on the heavy ones.

## How do you measure whether a prioritized use case works?

Record a baseline before the pilot starts and compare it with the result from the same source. Microsoft's guidance on measuring business impact lists four items per workflow: the workflow you tested, the metric, your starting point and the result you hoped to achieve. Baseline data should come from the business systems that already track the work.

Good metrics are tied to the process: report completion time, average time to approval, first response time in a ticket queue. Microsoft warns that high usage does not necessarily mean the work or the business results improved, so prompt counts and button clicks belong in the context column. The Microsoft Copilot Dashboard in Viva Insights shows how and where employees use Copilot, which helps you spot teams that never started. For the full method, see [how to measure Microsoft 365 Copilot ROI](https://www.m365.fm/community/u/mirko-p/blog/measure-microsoft-365-copilot-roi/).

## How do you roll out the prioritized use cases?

Give each prioritized use case a short playbook, a local champion and practice time during work hours. Without that, employees under time pressure stick with the method they trust.

- **Playbook:** one or two pages per role that cover the task, the prompt and how to check the answer.
- **Champion:** Microsoft describes champions as people willing to provide peer coaching who help translate Microsoft 365 into the reality of their department or team. One per pilot team is enough to start, and a [champions network](https://www.m365.fm/entity/champions-network/) scales it later.
- **Practice:** 15 to 30 minutes on a real task, not a generic slide deck.

Say clearly that people keep final sign-off. Role-specific training is covered in [Copilot training for employees by role](https://www.m365.fm/community/u/mirko-p/blog/copilot-training-for-employees-by-role/), and the full rollout sequence in the [90-day Copilot adoption plan](https://www.m365.fm/community/u/mirko-p/blog/copilot-adoption-plan-90-day-rollout/).

My recommendation: re-score the backlog every month. As sources get cleaned up, use cases that failed the readiness check move up, and the next pilot is already chosen.

## Sources

- [Microsoft Inside Track: Unlocking the potential of Microsoft 365 Copilot at the role level](https://microsoft.com/insidetrack/blog/unlocking-the-potential-of-copilot-for-microsoft-365-at-the-role-level)
- [Microsoft Learn: Create a change management strategy for Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/change-management-strategy)
- [Microsoft Adoption: Measure business impact of Copilot](https://adoption.microsoft.com/en-us/copilot/measure-business-impact/)
- [Microsoft Adoption: Microsoft Scenario Library](https://adoption.microsoft.com/en-us/scenario-library/)
- [Microsoft Learn: Data, privacy, and security for Microsoft 365 Copilot](https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy)
- [Microsoft: Copilot adoption guide](https://www.microsoft.com/en-my/microsoft-365-copilot/copilot-adoption-guide)
