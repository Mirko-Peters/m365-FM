---
title: "Entra ID Governance Best Practices: Why It Fails, How to Fix It"
summary: "Entra ID Governance best practices: fix bad identity data, name real owners, pick safe review defaults, keep reviews small and automate movers and leavers."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [entra-id-governance, access-packages, access-reviews, identity-lifecycle, guest-access]
video: 79aEkPZiWug
video_title: "Why Your Entra ID Governance is Failing (and How to Fix It)"
video_date: 2026-12-04
keypoints:
  - "Entra ID Governance rarely fails for lack of features. It fails when the design depends on people remembering, reading long lists and acting on time."
  - "Lifecycle workflows trigger on user attributes such as employeeHireDate and employeeLeaveDateTime, so wrong or empty HR data silently stops them."
  - "Access reviews offer four outcomes if reviewers don't respond: No change, Remove access, Approve access or Take recommendations."
  - "Access package assignments can expire after a set number of days, and users with extension rights get an email 14 days and one day before expiry."
  - "By default, an external user with no remaining access package assignments is blocked from signing in and removed from the directory after 30 days."
  - "Lifecycle workflows and automatic assignment policies need Entra ID Governance or Entra Suite. Basic access reviews work with Entra ID P2; ML-assisted and catalog reviews need Governance."
faq:
  - q: "Should the default for unanswered access reviews be Remove access?"
    a: "Only where a wrong removal is cheap to undo, for example guest access to a project team. For business-critical groups, Take recommendations or No change plus a fallback reviewer is safer. Choose per review, not once for the whole tenant."
  - q: "How many users should one access review contain?"
    a: "Microsoft sets no fixed number. My rule of thumb: a reviewer should know every name on the list. Scope reviews per group, per access package or per guest sponsor so each reviewer sees a short list they can actually judge."
  - q: "Do I need HR-driven provisioning before I can use lifecycle workflows?"
    a: "No, workflows run on whatever the user attributes say, including manually entered values. But if hire dates, leave dates and departments are typed in by hand, they are often late or wrong, and the workflow then runs late or not at all."
  - q: "Can an automatic assignment policy replace a mover workflow?"
    a: "Often, yes. An automatic assignment policy adds and removes access package assignments based on a membership rule, for example on department. When the department changes, the old package goes and the new one arrives. Microsoft recommends one automatic assignment policy per access package."
---

Entra ID Governance best practices: keep HR-driven identity data clean, give every package a real owner, pick a safe default for unanswered reviews, keep reviews small and let access expire on its own. Most tenants fail not for lack of features, but because the design assumes people will comply. This article, based on Mirko Peters' video, maps each fix to concrete Microsoft Entra settings.

**Entra ID Governance best practices at a glance:**

1. Make HR the source of truth for hire date, leave date, department and manager.
2. Package access by role or project, not by application, and name an owner who can say no.
3. Set an expiration on every access package assignment and let users request extensions.
4. Scope access reviews per group, package or sponsor, and turn on reviewer recommendations.
5. Decide on purpose what happens when reviewers don't respond, and auto-apply results.
6. Automate joiners, movers and leavers with lifecycle workflows and automatic assignment policies.

## Why does Entra ID Governance fail in practice?

It fails when every control depends on a person acting on time. Three design gaps cause most failures:

- **No real owner.** A package owned by a shared mailbox or a dissolved team has nobody who can say no.
- **Unsafe defaults.** What happens when nobody answers decides whether governance protects you or quietly approves everything.
- **Tasks too big to finish.** Reviewers facing hundreds of names fall back on bulk approve.

Near 100% approval with decisions submitted within seconds is a warning sign: reviews happened, but nobody judged anything.

## Which identity data does Entra ID Governance depend on?

If user attributes are wrong, every feature works and still produces the wrong result. Lifecycle workflows can trigger on a time-based attribute: `employeeHireDate`, `employeeLeaveDateTime` and `createdDateTime` are always available, with an offset of 0 to 365 days. Scoping uses user attributes such as department. Approvals and reviews often go to the manager.

| Attribute | What governance uses it for | What happens when it's wrong |
|---|---|---|
| employeeHireDate | Starts joiner workflows | Empty date: onboarding never runs |
| employeeLeaveDateTime | Starts leaver workflows | Late date: access outlives the employee |
| department | Scopes workflows and automatic assignment rules | Stale value: wrong bundle, old access stays |
| manager | Approver and reviewer | Departed manager: requests stall or fall back |
| employeeType | Separates employees, contractors, interns | Contractors get employee packages |

My recommendation: make HR the source of truth and let changes flow into Entra through inbound provisioning. With manual entry, data stays good only if someone gets it right every time. With HR-driven provisioning, it goes bad only if someone makes a mistake.

## How do you design access packages that match real work?

Package by role or project, not by application. A "Finance analyst" package bundles the groups, Teams, SharePoint site and app roles the job needs: one request, one approval, one end date.

Resources that are always needed together belong in one package. Riskier extras such as site owner rights get their own package with a stricter policy. For details on catalogs and policies, see [Entra access packages and entitlement management explained](https://www.m365.fm/community/u/mirko-p/blog/entra-access-packages-and-entitlement-management-explained/).

Then make access end by default. Assignments can expire on a date, after a number of days or hours, or never. With **Allow users to extend access** set to **Yes**, the user gets an email 14 days and then one day before expiry and can request an extension, with approval if you require it.

If almost everyone extends, the duration is too short or the package is a baseline. If almost nobody extends, much of that access was never needed.

## How do you design access reviews people actually complete?

Keep each review small, give reviewers context and choose on purpose what happens when nobody answers.

- **Scope small:** one review per group or access package, reviewed by **Group owner(s)** or **Managers of users**, with a fallback reviewer for users without a manager or groups without an owner.
- **Turn on decision helpers:** **No sign-in within 30 days** flags inactive users. **User-to-Group Affiliation**, the machine-learning helper that flags users who look out of place, requires Microsoft Entra ID Governance.
- **Pick the silence default:** under **If reviewers don't respond**, choose one of the four options in the table below.
- **Apply results:** without **Auto apply results to resource**, denied users keep access until someone applies the results manually.

| Silence default | Effect | Fits |
|---|---|---|
| Approve access | Silence becomes permission | Rarely a good choice |
| No change | Nothing happens, risk stays | Critical groups with an active fallback reviewer |
| Take recommendations | Inactive users lose access | Most groups and packages |
| Remove access | Silence ends access | Guests and short projects |

The step-by-step setup is in [Entra access reviews: set up, run and automate](https://www.m365.fm/community/u/mirko-p/blog/entra-access-reviews-set-up-run-and-automate/).

## How do you stop guest sprawl?

Give guest access an end date. Projects end quietly, so guest accounts outlive the work.

For guests with access packages, the external user lifecycle settings do the cleanup. By default, an external user with no remaining access package assignments is blocked from signing in, and the guest account is removed after 30 days. For guests invited directly, run reviews scoped to **Guest users only** and split them by sponsor or team, as described in [access reviews for guests](https://www.m365.fm/community/u/mirko-p/blog/access-reviews-for-guests/).

## How do you automate joiners, movers and leavers?

Use event-driven controls instead of a yearly cleanup.

- **Joiners:** a time-based workflow on `employeeHireDate` prepares the account before day one and notifies the manager.
- **Movers:** a workflow with the **Attribute changes** trigger fires when, for example, the department changes. Alternatively, an automatic assignment policy on department adds and removes assignments as users enter or leave the rule. Microsoft recommends one automatic assignment policy per package, with up to 15,000 identities per rule.
- **Leavers:** a time-based workflow on `employeeLeaveDateTime` removes access and disables the account.

Movers are the gap in most tenants: nothing blocks them, so access from former jobs piles up. If you build only one workflow beyond onboarding, build the mover path.

Scheduled workflows are evaluated every three hours by default; the interval can be set from 1 to 24 hours. A tenant can hold up to 100 workflows. New workflows are enabled, but scheduling must be enabled manually per workflow.

## What does Entra ID Governance require for licensing?

Lifecycle workflows and automatic assignment policies require Microsoft Entra ID Governance or Microsoft Entra Suite licenses. For access reviews, capabilities that were generally available in Microsoft Entra ID P2, such as group and app reviews with the inactive-user helper, still work with P2. Machine-learning assisted reviews (User-to-Group Affiliation), reviews scoped to inactive users only, catalog reviews and reviews of PIM for Groups need Entra ID Governance or Entra Suite.

## Sources

- https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals
- https://learn.microsoft.com/en-us/entra/id-governance/create-access-review
- https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
- https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-execution-conditions
- https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows
- https://learn.microsoft.com/en-us/entra/id-governance/customize-workflow-schedule
- https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-lifecycle-policy
- https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy
- https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-external-users
