---
title: "Teams Governance Audit: 8 Controls You Can Actually Prove"
summary: "A Teams governance audit should test controls, not scores. Use this checklist of 8 Microsoft Teams controls with the evidence to collect and the traps to avoid."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [teams, governance, compliance-theater, audit-readiness, access-reviews, microsoft-purview-audit]
video: M0Ogt-z6Qz4
video_title: "Microsoft Teams governance   why maturity scores, dashboards, and readiness reviews create false con"
video_date: 2026-12-05
keypoints:
  - "A Teams governance audit checks whether each control is configured, takes effect on a real team and leaves a record. A score shows none of the three for a single team."
  - "Microsoft says Compliance Manager recommendations should not be interpreted as a guarantee of compliance."
  - "Microsoft says Secure Score isn't an absolute measurement of how likely your system or data could be breached."
  - "If team membership is changed through Microsoft Entra ID or the Microsoft 365 admin portal, Teams audit messages show an existing owner as the initiator, not the person who made the change."
  - "An access review without auto-apply changes nothing until someone selects Apply, so a completed review is not proof that access was removed."
  - "Visiting a Teams channel is enough to renew a group automatically, so a renewed group is not proof that an owner reviewed it."
  - "My rule of thumb: if you can't name the team, the date and the record behind a control, report it as not proven instead of amber."
faq:
  - q: "How often should you run a Teams governance audit?"
    a: "Microsoft doesn't prescribe an interval on the pages used here. I recommend checking the eight controls every quarter with a small sample, plus an extra run after changes to group settings or labels. Audit records for users without an E5-level license are kept for 180 days, so a yearly audit can miss half the evidence."
  - q: "Which roles do you need to collect the evidence?"
    a: "Searching the audit log requires the Audit Logs or View-Only Audit Logs role in the Microsoft Purview portal. Microsoft lists Groups Administrator as the minimum role for managing the group expiration settings. Use read-only roles where you can, so that the person who tests a control is not the person who changes it."
  - q: "Can Compliance Manager store the evidence for a Teams audit?"
    a: "Yes. Each improvement action has an Evidence tab where users with editing rights can add documents or links. Accepted files include PDF, Office documents, images and ZIP files. Storing a file there doesn't validate it, so an assessor still has to examine the evidence and choose the test status."
  - q: "Should you stop reporting a governance maturity score?"
    a: "Not necessarily. A score can help you prioritize work and show a trend. I recommend putting the list of proven, failed and unproven controls first and the score second, so that nobody approves a budget or a rollout on the number alone."
  - q: "How many teams should you sample?"
    a: "There is no Microsoft number for this. I start with ten teams: the three newest, three with guests, two with sensitive content and two nobody has used lately. If one control fails in more than one team, stop sampling and run a full export for that control."
---

A Teams governance audit tests whether your Microsoft Teams controls work in practice. For each control you need three pieces of evidence: the setting, a real team it applied to and a dated record. The checklist below covers eight controls, with the evidence to collect and the trap to avoid. Maturity scores can't replace that evidence.

## What should a Teams governance audit checklist include?

A useful checklist has one row per control:

| # | Control | Evidence that counts | Trap |
|---|---|---|---|
| 1 | Audit logging is on | `UnifiedAuditLogIngestionEnabled` is `True` in Exchange Online PowerShell | The same property is always `False` in Security & Compliance PowerShell |
| 2 | Only approved people create teams | Failed creation attempt by a normal test user | Several admin roles can still create groups |
| 3 | Naming policy | A new team created by a normal user carries the enforced name | Existing groups keep old names until an owner edits them; two admin roles are exempt |
| 4 | Every team has an owner | Dated record of the Ownerless groups filter, with zero or assigned cases | An owner on paper may not know about the role |
| 5 | Guest access is reviewed | Results CSV plus review status **Result applied** in Microsoft Entra | Completed doesn't mean access was removed |
| 6 | Sensitivity labels on teams | Label plus actual privacy and guest setting on sampled teams | The label doesn't pass to the files inside |
| 7 | Unused teams expire | Policy scope plus a list of groups that expired or renewed | Renewal can be automatic |
| 8 | Membership changes are traceable | One change followed to the real person | Teams can show the wrong initiator |

Setup steps for controls 2, 3, 6 and 7 are in [Microsoft 365 governance for Teams](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-governance-teams-lifecycle-naming-sprawl/).

## How do you audit Microsoft Teams governance step by step?

Test each control in three steps:

1. Read the setting. A screenshot covers only this step.
2. Trigger the control.
3. Find the dated record.

### Creation limits and naming policy

Sign in as a user who should not be able to create groups. Microsoft's own check is to open Planner and select **New Plan**; the user should see a message that plan and group creation is disabled.

Never run the naming test with a Global Administrator or User Administrator account. Both roles are exempt from the naming policy.

### Ownership

Record the result of the **Ownerless groups** filter in the Microsoft 365 admin center with the date. Then ask the owners of your sampled teams whether they know they own them. The repair steps are in [Teams with no owner](https://www.m365.fm/community/u/mirko-p/blog/teams-with-no-owner/).

### Guest access reviews

In Microsoft Entra, [access reviews](https://www.m365.fm/entity/access-reviews/) have two settings that decide whether a review does anything:

- **Auto apply results to resource.** If it is off, someone has to apply the results manually after the review ends.
- **If reviewers don't respond.** The options are No change, Remove access, Approve access and Take recommendations. With No change, a review that everyone ignored leaves every guest in place.

Download the results as CSV, pick three denied guests and check that they are gone from the team. Also check the scope: the **All Microsoft 365 groups with guest users** option leaves out dynamic groups, role-assignable groups and B2B direct connect users in shared channels.

### Sensitivity labels

Compare the label with the team's real privacy and guest settings. Then open a file in the team. Microsoft states that items in a labeled container do not inherit the label, so a "Confidential" team can be full of unlabeled documents.

### Expiration

`Get-MgGroupLifecyclePolicy` returns the current expiration settings. The list of automatically renewed groups is in the Microsoft Entra audit logs. Activity such as visiting a Teams channel renews a group about 35 days before it expires, and the owner gets no notification. Renewal proves use, not an owner's review.

## Can the Teams audit log prove who changed what?

Only partly. The audit log is your best evidence source for control 8, but it has three documented limits.

1. **The initiator can be wrong.** When membership is changed through Microsoft Entra ID, the Microsoft 365 admin portal or the Microsoft 365 Groups Graph API, Teams audit messages show an existing owner of the team, not the person who acted. Microsoft tells you to check the Entra ID or Microsoft 365 group audit logs instead.
2. **History is limited.** Audit data exists only from the moment auditing was turned on. Users without an E5-level license get 180 days. For E5 users, the one-year default covers Microsoft Entra ID, Exchange and SharePoint activity; for other services, you can create audit log retention policies.
3. **Results can be cut off.** If a search returns 5,000 results, Microsoft says there are probably more.

Teams records typically appear 60 to 90 minutes after the event, but Microsoft doesn't guarantee it. Search and export steps are in the [Microsoft Purview Audit guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/).

## Is a governance score enough for an audit?

No. A governance score is a weighted summary of recommended actions, not a test of outcomes. Microsoft limits both of its own scores.

- **Compliance Manager:** the score measures your progress in completing recommended improvement actions. Microsoft adds that its recommendations "should not be interpreted as a guarantee of compliance" and that you have to validate the effectiveness of your controls.
- **Microsoft Secure Score:** Microsoft calls it a numerical summary of your security posture and says it "isn't an absolute measurement of how likely your system or data could be breached".

There is also a mechanical reason. In Compliance Manager, actions set to manual testing get their implementation and test status from a person, and an action that an assessor passes receives the full points. The number can rise while the tenant stays the same.

A rising score that says nothing about changes in access or sharing is called [compliance theater](https://www.m365.fm/entity/compliance-theater/).

## How should you report the results without a score?

Use three states: proven, failed and not proven. Amber hides the difference between "we tested it and it broke" and "nobody looked".

| State | Meaning | What must follow |
|---|---|---|
| Proven | Setting, sample and record all match | Date of the next test |
| Failed | The control did not act on a real team | Named owner and due date |
| Not proven | No test or no record | A test, or a written decision to accept the risk |

List exceptions separately, each with a reason, an owner and an end date.

Start with controls 1, 4 and 5. Without audit logging, you can't search for who changed what. Then count the failed and unproven controls and compare the counts with the last audit. If the score went up and those counts didn't go down, trust the counts.

## Sources

- [Search the audit log for events in Microsoft Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/audit-log-events)
- [Search the audit log (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-search)
- [Compliance score calculation (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/compliance-manager-scoring)
- [Compliance Manager improvement actions (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/compliance-manager-improvement-actions)
- [Microsoft Secure Score (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score)
- [Create an access review (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/create-access-review)
- [Complete an access review (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/complete-access-review)
- [Expiration policy for Microsoft 365 groups (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/groups-lifecycle)
- [Naming policy for Microsoft 365 groups (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/groups-naming-policy)
- [Manage who can create Microsoft 365 Groups (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/enterprise/manage-creation-of-groups?view=o365-worldwide)
- [Manage ownerless Microsoft 365 groups and teams (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/create-groups/ownerless-groups-teams?view=o365-worldwide)
- [Sensitivity labels for Teams, groups and sites (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites)
