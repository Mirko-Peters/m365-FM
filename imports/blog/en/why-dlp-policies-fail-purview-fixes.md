---
title: "Why DLP Policies Fail: 6 Design Mistakes and the Purview Fix"
summary: "Why DLP policies fail: they block too early, match too loosely and never get tested. Fix them in Microsoft Purview with simulation, policy tips and overrides."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [dlp, purview, dlp-simulation-mode, sensitive-information-types]
video: jGIpxovOJJo
video_title: "Why Most DLP Policies Fail (And How to Fix Them)"
video_date: 2026-12-04
keypoints:
  - "Most DLP policies fail by design, not by tooling: they block on day one, fire on low-confidence matches and skip testing, so users move data to channels nobody monitors."
  - "Microsoft Purview offers four policy states: Keep it off, Run the policy in simulation mode, simulation mode with policy tips, and Turn it on right away."
  - "A DLP simulation runs for up to 15 days, and its data is kept for 30 days. Simulation alerts stay in the simulation alerts tab and don't reach the DLP alerts console."
  - "Sensitive information type confidence levels have fixed values: low is 65, medium is 75 and high is 85."
  - "Instance count, which Microsoft calls leakage tolerance, sets how many matches a rule needs before it fires. Higher counts cut false positives for low-risk data."
  - "A block with override lets users continue with a business justification or report a false positive, and Purview logs both for DLP reports."
faq:
  - q: "Should a new DLP policy start in audit or block mode?"
    a: "Start in simulation mode. Microsoft's deployment guidance is to move incrementally from the least impactful state, simulation, through simulation with policy tips, to full enforcement. Block only after the matches you saw in simulation look like real risk, and start with the narrowest, highest-confidence rule."
  - q: "Can users override a DLP policy while it runs in simulation mode?"
    a: "No enforcement happens in simulation mode, so there is nothing to override. With simulation and policy tips, users see the tips and notification emails, but no action is enforced. Microsoft also notes that overrides in Outlook on the web only appear when the policy is in the Turn it on state and the action is block with override."
  - q: "Where do I see the business justifications users enter?"
    a: "Microsoft logs override justifications and false positive reports, and you can view them in the DLP reports in the Reports section of the Microsoft Purview portal. Read them in clusters: repeated reasons from the same team usually point to a rule scope or exception that needs work."
  - q: "How long should a DLP simulation run before I enforce?"
    a: "A single simulation run covers up to 15 days. If your sensitive data peaks at month or quarter end, run a second simulation that covers that period. For Exchange, Teams and devices, only new items are evaluated, so a quiet two weeks can hide your busiest workflows."
  - q: "Why don't my users see a policy tip for a complex DLP rule?"
    a: "In the Word, Excel and PowerPoint desktop apps, policy tips only appear for documents on SharePoint or OneDrive when the policy uses a small set of conditions and actions, such as Content contains sensitive information types, content shared internally or externally, notify user and block everyone. If any other condition or action is present, the tip doesn't appear in those desktop apps. Test the tip in the clients your people actually use before you rely on it for coaching."
---

DLP policies fail when they are built as walls instead of guides. A rule that blocks every nine-digit number on day one stops normal work, and users route around it through personal email, phone photos or USB drives. The fix in Microsoft Purview is order: simulate first, coach with policy tips, allow justified overrides, and block only high-confidence, high-volume matches.

The dashboard rarely shows this failure. Blocked events climb, which looks like protection, while the data leaves through channels your tenant can't see. This article lists the six design mistakes behind that pattern and the Purview settings that fix each one.

## Why do DLP policies fail in practice?

DLP policies fail because they treat every pattern match as a threat. A bank account number sent to a customer's payment team and the same number sent to a personal address look identical to a rule that only reads content.

| Mistake | What users experience | Purview fix |
|---|---|---|
| Block on day one, tenant-wide | Bounces with no explanation | Simulation mode, then a pilot group |
| Low confidence on a blocking rule | Order IDs and phone numbers get blocked | High confidence plus an instance count |
| One rule for every volume | One card number treated like an export of 500 | Separate rules for low and high volume |
| No explanation at the moment of sending | Trial and error, then a workaround | Policy tips with plain, custom text |
| Hard block with no way out | Escalations and broad exceptions | Block with override and business justification |
| No owner after go-live | Exceptions pile up, rule drifts | Read justifications and alerts on a schedule |

My rule of thumb: if your first week of enforcement produces more help desk tickets than real incidents, the policy is guarding a pattern, not a risk.

## What does a DLP policy need before it blocks anything?

A DLP policy needs a business intent you can state in one sentence. Microsoft's design guidance asks for a policy intent statement that links each policy to a business purpose, for example detecting documents with health information in OneDrive and SharePoint and preventing them from being shared with unauthorized third parties.

That sentence forces the questions a rushed policy skips: which data, which locations, which users, and what counts as acceptable sharing. The triggering threshold is set through confidence levels and instance counts; Microsoft calls the instance count "leakage tolerance".

## How do confidence levels and instance counts cut false positives?

Confidence levels and instance counts are the two settings that decide how often a rule fires. A sensitive information type returns matches at low (65), medium (75) or high (85) confidence. High confidence produces the fewest false positives but misses more real cases.

Microsoft's guidance is to keep the instance count higher when small or trivial occurrences don't need action, and to use a lower count, down to a single match, when the data demands tight protection. In practice, that leads to a tiered policy:

- **Audit only:** low confidence, any count. Nobody is interrupted, and you learn what normal looks like.
- **Policy tip with override:** medium confidence or a handful of matches leaving the organization.
- **Block:** high confidence and a high instance count, such as a file with many card numbers going outside.

When content matches several rules in one policy, Purview applies the most restrictive action, but it records matches for all rules in the audit logs and DLP reports. The tiers don't hide data from you.

My recommendation: never pair a low confidence condition with a block action. Wrong blocks cost trust; extra audit events only cost log space.

## How should you roll out a DLP policy without breaking work?

Roll out in stages through the four policy states. Microsoft's guidance is to always take an incremental approach, from simulation mode to full enforcement:

1. **Keep it off** while you review the design with stakeholders.
2. **Run the policy in simulation mode.** No actions are enforced, and matches appear in the simulation overview and Activity explorer.
3. **Run the policy in simulation mode and show policy tips.** Users see tips and notification emails, but nothing is blocked. Narrow the scope to a pilot group here.
4. **Turn it on right away** once the pilot meets your control objectives.

A simulation runs for up to 15 days, and its data is kept for 30 days. For SharePoint and OneDrive, existing and changed items are evaluated. For Exchange, Teams and devices, only new items count. If finance peaks at month end, make sure a simulation window covers it. For a worked SharePoint example, see [your first DLP policy for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-dlp-policy/).

## How do policy tips and overrides stop users from working around DLP?

Policy tips explain the rule while the person is still writing. In Outlook on the web and Outlook 2013 and later, the tip appears above the recipients during composition. Custom tip text is plain text with a 256-character limit, so write it like a colleague: name the data, say why it matters, suggest the approved route.

An override lets a user continue after a block. Purview can require a business justification or let the user report a false positive, and both are logged for the DLP reports. The override is set per rule and overrides all actions in that rule. Tips don't render the same in every client; our guide on [policy tips that show in OWA but not in Outlook desktop](https://www.m365.fm/community/u/mirko-p/blog/dlp-policy-tip-shows-in-owa-but-not-in-outlook-desktop-or-mobile/) explains why.

Treat justifications as tuning data. After two weeks, pull them and sort them by reason. Repeated reasons from one team mean the rule scope is wrong for that team. One-word answers like "ok" mean the tip is so routine that people stopped reading it.

## How do you stop a DLP policy from failing after go-live?

A DLP policy stays accurate only if someone owns its alerts and exceptions. Use aggregate alerts for volume-based risk: Microsoft's example triggers an alert when 10 emails, each with one card number, leave the organization over 48 hours. That catches slow leaks that single matches miss.

Review every exception on a schedule, check allow lists against current contracts, and send each rule change back through simulation before it reaches production. The same discipline applies on devices; see [configure Endpoint DLP without false-positive blocks](https://www.m365.fm/community/u/mirko-p/blog/configure-endpoint-dlp-without-false-positive-blocks/).

Track the override rate per rule as well. A sudden jump usually means the business changed (a new partner, a new process) and the rule didn't.

## Sources

- https://learn.microsoft.com/purview/dlp-learn-about-dlp
- https://learn.microsoft.com/purview/dlp-policy-design
- https://learn.microsoft.com/purview/dlp-create-deploy-policy
- https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn
- https://learn.microsoft.com/purview/sit-sensitive-information-type-learn-about
- https://learn.microsoft.com/en-us/purview/dlp-use-notifications-and-policy-tips
- https://learn.microsoft.com/en-us/purview/dlp-policy-reference
- https://learn.microsoft.com/purview/dlp-alerts-get-started
- https://learn.microsoft.com/purview/dlp-policy-tips-reference
- https://learn.microsoft.com/purview/deploymentmodels/depmod-reduce-false-positives
- https://learn.microsoft.com/training/modules/implement-data-loss-prevention-policies-microsoft-365/7-configure-policy-tips
