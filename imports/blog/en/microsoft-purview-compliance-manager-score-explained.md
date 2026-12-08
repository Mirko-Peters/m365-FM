---
title: "Microsoft Purview Compliance Manager: How the Score Works"
summary: "Microsoft Purview Compliance Manager turns regulations into assessments and improvement actions, and its compliance score tracks progress, not compliance."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [compliance-manager, compliance-score, compliance-manager-assessment, purview, secure-score, microsoft-defender-for-cloud]
video: V2zQpmsBuJA
video_title: "Microsoft Purview Compliance Manager: The Ultimate Beginner's Guide"
video_date: 2026-11-27
keypoints:
  - "Compliance Manager is a Microsoft Purview solution that assesses and manages compliance across a multicloud environment with controls, assessments, templates and improvement actions."
  - "Your first score comes from the Microsoft 365 data protection baseline, which draws mainly on NIST CSF and ISO, plus FedRAMP and GDPR."
  - "A preventative mandatory action is worth 27 points, a detective or corrective discretionary action only 1 point."
  - "Action status updates on the dashboard within 24 hours; automatic testing needs about seven days to collect data the first time."
  - "A5, E5 and G5 customers can pick three premium regulations for free in addition to the data protection baseline."
  - "Microsoft states that Compliance Manager recommendations are not a guarantee of compliance; you must validate your own controls."
faq:
  - q: "Do I need an E5 license to use Compliance Manager?"
    a: "No. Microsoft Learn says Compliance Manager is available to organizations with Office 365 and Microsoft 365 licenses, and the data protection baseline is included at every subscription level. E5, A5 and G5 add the choice of three premium regulations at no extra cost. Other premium templates can be purchased."
  - q: "Why did my compliance score not change after I fixed a setting?"
    a: "Action status updates on the dashboard within 24 hours of a change, and control status typically updates the next day. If automatic testing has just been switched on for the first time, it takes about seven days to collect data and reflect it in the score."
  - q: "Can I give an external auditor access to only one assessment?"
    a: "Yes. Compliance Manager supports assessment-level roles (Reader, Contribution, Assessor, Administration). A role scoped to one assessment gives access to just that assessment, and a role scoped to a regulation covers every assessment built from it."
  - q: "What happens if I upload my own evidence to an automatically tested action?"
    a: "Microsoft Learn says automatic testing is turned off for that action, so Compliance Manager doesn't overwrite your data. From then on you own the test status and must keep it current yourself."
  - q: "Is Compliance Manager the same as Microsoft Secure Score?"
    a: "No. Secure Score measures security posture, while Compliance Manager maps controls to regulations and standards. Secure Score is one of the sources Compliance Manager uses for automatic testing of improvement actions."
---

Microsoft Purview Compliance Manager is a solution in Microsoft Purview that maps regulations to concrete controls and recommended actions, then rolls your progress into one compliance score. The score measures how many weighted improvement actions are implemented and tested. It does not certify that you are compliant. Microsoft says so directly, and that distinction decides how you should use the tool.

## What is Microsoft Purview Compliance Manager?

Compliance Manager is a solution in the Microsoft Purview portal that helps you assess and manage compliance across your multicloud environment. It helps you take inventory of data protection risks, implement controls, keep up with regulations and report to auditors.

Four terms explain the whole tool:

- **Control:** a requirement of a regulation, standard or policy.
- **Assessment:** a grouping of controls from one regulation, standard or policy, with its own score.
- **Template (regulation):** a ready-made blueprint for an assessment. Microsoft provides more than 360 regulatory templates, and you can build custom ones.
- **Improvement action:** a recommended task with guidance that you can assign, document with evidence and test.

Controls fall into three types under a shared responsibility model: Microsoft managed, customer managed and shared. Microsoft actions count toward the score. Compliance Manager also calculates an initial score from your first visit, so a new tenant does not start from a blank slate. You can open the tool by signing in to the [Microsoft Purview portal](https://www.m365.fm/entity/purview/) and selecting **Compliance Manager** in the left navigation. For how it fits next to DLP, labels and eDiscovery, see [What Is Microsoft Purview?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-purview-data-security-governance-compliance/)

## How is the Compliance Manager score calculated?

The [compliance score](https://www.m365.fm/entity/compliance-score/) is built from points awarded for completed improvement actions, weighted by type. Each action is either mandatory (can't be bypassed) or discretionary (relies on users following a policy), and either preventative, detective or corrective.

| Action type | Points |
|---|---|
| Preventative mandatory | 27 |
| Preventative discretionary | 9 |
| Detective mandatory | 3 |
| Corrective mandatory | 3 |
| Detective discretionary | 1 |
| Corrective discretionary | 1 |

The gap between 27 and 1 is the useful part. One enforced preventative setting outweighs a stack of monitoring tasks, so the score already ranks your priorities.

Points are awarded per action per assessment. An action worth 10 points that appears in two assessments is worth 20 points for your tenant. The exception is technical actions scoped to your tenant: they count once, no matter how many groups they belong to. As a result, your overall score can differ from the average of your assessment scores.

My rule of thumb: never compare scores between tenants or business units. Two organizations with identical settings can show different numbers simply because they track different assessments.

## Why do I already have a score on day one?

Your initial score comes from the Microsoft 365 data protection baseline, a default assessment included at every subscription level. It draws mainly from NIST CSF and ISO, and also from FedRAMP and GDPR. On your first visit Compliance Manager is already collecting signals from your Microsoft 365 solutions, so you see a score before you set up your own assessments.

Timing matters when you judge progress. Action status updates on the dashboard within 24 hours of a change, and control status typically updates the next day. The first time you use Compliance Manager, automatic testing is on by default and needs about seven days to collect data and factor it into the score.

## What does the compliance score not tell you?

The score tracks progress on recommended actions. Microsoft states that Compliance Manager recommendations "should not be interpreted as a guarantee of compliance" and that it is up to you to validate the effectiveness of customer controls for your regulatory environment.

Three practical blind spots follow from that:

1. **Microsoft points inflate the number.** Microsoft actions count toward the score, even though your team did not implement them.
2. **Manual actions are only as good as the evidence.** A manually tested action marked as passed reflects what someone entered, not what an auditor will verify.
3. **Scope is what you chose.** A regulation you never added as an assessment does not lower the score at all.

My recommendation: report the score internally as a progress indicator per assessment, and give auditors the exported assessment with evidence, not the headline percentage.

## Which licenses and templates does Compliance Manager need?

Every organization gets the data protection baseline. Customers at A5, E5 or G5 levels can additionally choose any three premium regulations for free. GCC Moderate, GCC High and DoD customers also get CMMC levels 1 through 5. Other premium regulatory templates can be purchased, and availability depends on your licensing agreement.

Compliance Manager itself is available to organizations with Office 365 and Microsoft 365 licenses. Users with Microsoft Entra identities but no Office 365 or Microsoft 365 subscription can't access it.

## How does automatic testing affect the compliance score?

Automatic testing checks many actions for you, using three primary sources: built-in signals, [Microsoft Secure Score](https://www.m365.fm/entity/secure-score/) and [Microsoft Defender for Cloud](https://www.m365.fm/entity/microsoft-defender-for-cloud/).

Technical actions are implemented by changing a configuration. Nontechnical actions are documentation or operational work. When you assign an action, the owner receives an email with a direct link, and evidence can be uploaded as documents or links.

The trade-off is control. You can't edit test status and notes for automatically tested actions. If you add your own testing data or evidence, automatic testing is turned off for that action so Compliance Manager doesn't overwrite it. From that point the status is your responsibility.

## Who can do what in Compliance Manager?

Access is role-based, and a user holds one role at a time. A new role replaces the old one.

| Compliance Manager role | Can do | Matching Microsoft Entra roles |
|---|---|---|
| Reader | Read, not edit | Global reader, Security reader |
| Contribution | Edit data, create assessments | Compliance Administrator |
| Assessor | Edit data, can't create assessments | Compliance Administrator |
| Administration | Manage assessments, templates, tenant data; assign actions | Compliance Administrator, Compliance Data Administrator, Security Administrator |

Roles can also be scoped to a single assessment or to a regulation, which is the clean way to give an external auditor exactly one report card.

## How should you use the score as a beginner?

Review the baseline assessment first, then add one assessment for the regulation that actually applies to you. The step-by-step setup of assessments, groups and action workflows is a separate how-to topic; this article is about reading the score.

Start with the highest-point preventative actions, set up alert policies for score changes, and export the assessment to Excel when someone asks for proof. Keep the export with your audit records, alongside [Purview Audit searches](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/) that show who changed what.

## Sources

- [Microsoft Purview Compliance Manager overview (Microsoft Learn)](https://learn.microsoft.com/purview/compliance-manager)
- [Compliance score calculation (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/compliance-score-calculation)
- [Get started with Compliance Manager: setup, roles, automated testing (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/compliance-manager-setup)
- [Working with improvement actions (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/compliance-manager-improvement-actions)
- [List of regulations and included regulations (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/compliance-manager-regulations-list)
- [Build and manage assessments (Microsoft Learn)](https://learn.microsoft.com/purview/compliance-manager-assessments)
