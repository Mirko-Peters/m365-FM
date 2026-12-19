---
title: "Microsoft Secure Score Limitations: Is a High Score Enough?"
summary: "Microsoft Secure Score limitations: a high score shows which controls are on, not how likely a breach is. Where the number misleads and what to check next."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [secure-score, microsoft-security-exposure-management, attack-path-analysis, defender]
video: sRmaecBD1Js
video_title: "Why a High Microsoft Secure Score Doesn’t Mean You’re Safe"
video_date: 2026-11-22
keypoints:
  - "Microsoft Learn says Secure Score isn't an absolute measurement of breach likelihood and shouldn't be read as a guarantee against a breach."
  - "Secure Score counts security controls in use. The percentage alone doesn't show which accounts or devices a configured policy leaves out."
  - "Resolved through third party and Resolved through alternate mitigation give full points, but Microsoft has no visibility into whether the control is complete."
  - "Risk accepted gives no points, so a team chasing the number has a reason to mark risks as covered rather than accepted."
  - "Attack paths in Microsoft Security Exposure Management show routes from an entry point to critical assets, which a percentage can't show."
  - "My rule of thumb: report Secure Score as a work list with owners and dates, never as a security grade with a target percentage."
faq:
  - q: "What is a good Microsoft Secure Score?"
    a: "Microsoft doesn't publish a target number. The Metrics & trends tab lets you define your own good, okay and bad ranges, and you can compare with the average of organizations with a similar seat count. Read that comparison as context, not as proof that your tenant is safe."
  - q: "Why did my Secure Score drop when nobody changed anything?"
    a: "Learn describes a regression trend for points lost through configuration, user or device changes, so new users or devices that aren't covered can lower the score. Check the History tab, which lists the actions in a time range with their resulting points, before you assume someone broke a policy."
  - q: "Can I see Secure Score without an E5 license?"
    a: "Yes. Microsoft lists Microsoft 365 E3, Microsoft 365 A3 and Defender for Office 365 Plan 1 as licenses that give access to the Secure Score experience only. Full Exposure Management features, including attack paths, need licenses such as Microsoft 365 E5 or Microsoft 365 Business Premium."
  - q: "Should I set Secure Score as a KPI for my security team?"
    a: "Use it as one input, not the goal. A percentage target rewards cheap points and third-party credits. My recommendation is to track owned and dated actions, coverage of critical accounts, and closed attack paths alongside the score."
---

Microsoft Secure Score limitations start with what it measures: the share of recommended security controls you have in place, not how likely you are to be breached. A high score is useful evidence of good configuration, but it is not enough on its own. Microsoft says the score shouldn't be read as a guarantee against a breach.

The number often lands in a report with a target, and the team starts moving the percentage instead of the risk. The main limitations: the score doesn't show which users or devices a policy leaves out, it gives full points for third-party claims Microsoft can't verify, it compares you with averages instead of attackers, and it can't show attack paths to critical assets. For how the score is calculated step by step, see the [Secure Score entity page](https://www.m365.fm/entity/secure-score/).

## What does Microsoft Secure Score actually measure?

Secure Score is a numerical summary of your security posture based on system configurations, user behavior and other security measurements. It reflects how far you use the security controls Microsoft recommends. It does not count blocked attacks, detection speed or incidents.

Each recommended action is worth 10 points or less. Most are binary: create the policy or turn on the setting and you get all the points. Others give points as a percentage of the configuration, so partial coverage earns partial points. Learn also says the recommendations "don't cover all the attack surfaces associated with each product, but they're a good baseline."

## Why doesn't a high Secure Score mean you're safe?

Because posture and risk are different things. Posture is the state of your controls. Risk is the chance that something bad happens and how much it would hurt. Secure Score reports the first and leaves the second to you.

Four Secure Score limitations explain most of the distance between the two:

| What the score shows | What it can't show | What to check instead |
|---|---|---|
| A policy exists and covers a share of users or devices | Which users or devices are outside that share | Exclusions and scope of the policy, especially admins and delegated mailboxes |
| An action is marked Resolved through third party | Whether the other product still covers every user | Test the third-party control itself |
| Points rise after many small actions | Whether the actions sit on a real attack route | Attack paths and choke points in Exposure Management |
| You are above the comparison line | Whether your tenant can withstand an attack | Your own sign-in, alert and incident data |

### Partial coverage hides who is missing

Partial points reward coverage, which is more honest than a yes/no check. But 70 percent of users with MFA doesn't tell you which 70 percent. If the missing 30 percent includes administrators or executive assistants with mailbox delegation, the score still looks healthy while the most attractive accounts stay exposed.

### Third-party credit is a claim, not a test

You can set an action to **Resolved through third party** or **Resolved through alternate mitigation**. Both give you the points the action is worth. Learn states that Microsoft "will have no visibility into the completeness of implementation" for these statuses. **Risk accepted**, by contrast, gives no points. If the team is measured on the percentage, that difference pushes people toward claiming coverage rather than writing down an honest risk decision.

My rule of thumb: pick one credited action each quarter and verify it in the other tool, not in the Secure Score page. Check coverage, licensing and whether the control still fires.

### Benchmarks compare averages, not exposure

The **Metrics & trends** and **History** views can show a line for the average score of organizations with a similar seat count. Being above that line says you configured more recommended controls than an average tenant. It doesn't say an attacker would fail against yours.

## Can your Secure Score change without a configuration change?

Yes, it can move without anyone touching a policy. Learn describes a **regression trend**, a timeline of points lost because of configuration, user or device changes. New users or devices outside a policy's scope lower the coverage share. Licensing also matters. Learn says that if you have a license for one of the supported products, you see recommendations for it, and you see the full set for that product regardless of license edition or plan. A newly licensed product therefore adds recommended actions, and with them possible points, so the percentage can move even though nothing got less secure.

When the score moves, ask three questions before anyone celebrates or panics: did we change something, did the user or device population change, or did the set of recommendations change? Annotate every movement in the report with its cause.

## Secure Score vs. Exposure Management: what's the difference?

Secure Score ranks configuration gaps. [Microsoft Security Exposure Management](https://www.m365.fm/entity/microsoft-security-exposure-management/) gives a unified view of posture across endpoints, cloud resources and external attack surfaces, and adds the question the score can't answer: which gaps connect into a route to your critical assets.

| | Secure Score | Exposure Management attack paths |
|---|---|---|
| Unit | Points per recommended action | End-to-end path from entry point to a critical asset |
| Question it answers | Which recommended controls are in place? | How could an attacker reach what matters most? |
| Prioritization | Points left, implementation cost, user impact | Choke points where several paths meet |
| Where | Microsoft Defender portal, Secure Score page | Microsoft Defender portal, **Attack surface** > **Attack path** |
| Licensing | Microsoft 365 E3, A3 and Defender for Office 365 Plan 1 give Secure Score only | Licenses such as Microsoft 365 E5 or Business Premium for full access |

[Attack paths](https://www.m365.fm/entity/attack-path-analysis/) only become reliable when you define your critical assets and when the workloads in the path are licensed. Learn warns that paths might not be fully representative otherwise.

My recommendation: fix the open actions that sit on a choke point first, even if they are worth fewer points than an easy device setting elsewhere.

## How should you use Secure Score instead?

Treat it as a prioritized work list built from what Microsoft sees across many tenants, then add your own judgment about what matters most in your tenant.

1. **Give every open action an owner or a documented acceptance.** Use the statuses honestly and add notes.
2. **Sort the open list by age.** High-impact, high-effort items such as retiring legacy protocols or redesigning admin roles often sit at the bottom for quarters.
3. **Check scope, not just existence.** For identity actions, read the policy's exclusions. The [three Conditional Access policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/) are a good baseline to compare against.
4. **Report outcomes next to the score.** Share of admins with strong sign-in, time to close flagged items, attack paths closed.
5. **Look for configuration drift.** The list in [Defender and Intune misconfigurations to check](https://www.m365.fm/community/u/mirko-p/blog/defender-and-intune-common-misconfigurations-to-check/) covers gaps a score rarely surfaces.

A score of 80 percent with every action owned and every credit tested is worth more than 90 percent built on cheap points and unverified claims.

## Sources

- [Microsoft Secure Score (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score)
- [Assess your security posture through Microsoft Secure Score (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score-improvement-actions)
- [Track your Microsoft Secure Score history and meet goals (Microsoft Learn)](https://learn.microsoft.com/en-gb/defender-xdr/microsoft-secure-score-history-metrics-trends)
- [What is Microsoft Security Exposure Management? (Microsoft Learn)](https://learn.microsoft.com/security-exposure-management/microsoft-security-exposure-management)
- [Overview of attack paths (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/work-attack-paths-overview)
- [Exposure Management integration and licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/security-exposure-management/integration-licensing)
