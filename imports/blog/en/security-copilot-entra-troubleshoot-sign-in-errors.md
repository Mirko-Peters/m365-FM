---
title: "Security Copilot in Entra: Troubleshoot Sign-In Errors"
summary: "Troubleshoot Entra sign-in errors with Security Copilot: the license, role and SCUs it needs, the prompts that work and what you still check by hand."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [microsoft-security-copilot, microsoft-entra-sign-in-logs, conditional-access, microsoft-entra-id-protection, security-compute-unit]
video: Kpmzy47XNCk
video_title: "Microsoft Entra ID Copilot: Troubleshooting Sign-In Errors with AI"
video_date: 2026-10-21
keypoints:
  - "Security Copilot in Microsoft Entra answers natural-language questions about sign-in logs, audit logs, Conditional Access and risky users."
  - "The sign-in logs scenario needs Microsoft Entra ID P1 or P2 and a role such as Reports Reader, Security Reader, Security Administrator or Global Reader."
  - "Security Copilot is included with Microsoft 365 E5 and E7: 400 SCUs per month for every 1,000 paid user licenses, up to 10,000 SCUs per month."
  - "Tenants without Microsoft 365 E5 or E7 must provision Security Compute Units before Security Copilot works."
  - "Security Copilot uses on-behalf-of authentication, so it never sees more data than the signed-in admin's roles allow."
  - "Microsoft states that AI-generated content might be incorrect, so verify the named policy or device state before you change anything."
faq:
  - q: "Can Security Copilot fix a failed sign-in for me?"
    a: "Treat it as an investigation tool. It explains which policy or condition caused the failure and suggests next steps, but you make the change yourself, for example making the device compliant or adjusting a Conditional Access policy. If an action needs a role you don't have, Copilot shows the recommended role."
  - q: "Does Security Copilot in Entra work in GCC or GCC High tenants?"
    a: "No. Microsoft's getting-started guide says Security Copilot isn't currently designed for US government clouds, including GCC, GCC High, DoD and Microsoft Azure Government. The documentation targets commercial cloud tenants."
  - q: "Why don't I see Copilot chat in the Microsoft Entra admin center?"
    a: "Your tenant may not have it yet. Eligible E5 and E7 customers get Security Copilot through automatic activation, but Microsoft rolls it out in stages, and customers are notified of their eligibility. Without E5 or E7 you need provisioned Security Compute Units. Also check that you sign in with at least Security Reader."
  - q: "What happens when the included E5 SCUs run out?"
    a: "Microsoft says the monthly allocation resets each month and doesn't roll over. Usage beyond it will be throttled at a future date, with an option to scale on a pay-as-you-go basis. Customers get 30 days' notice before that option is available."
  - q: "Can a help desk agent use it for any user in the tenant?"
    a: "Only for data their own roles cover. Security Copilot uses on-behalf-of authentication, and each plugin keeps its own role requirements. A help desk agent without access to sign-in logs gets no sign-in answers from Copilot either."
---

Security Copilot in Microsoft Entra lets you troubleshoot sign-in errors by asking plain-language questions instead of filtering sign-in logs by hand. It reads the sign-in logs, Conditional Access results and risk data your role can see and explains why a sign-in failed. You need Entra ID P1 or P2, a role that can read sign-in logs and a tenant with Security Copilot provisioned.

Where admins get stuck is licensing, roles and how far to trust the answer. This guide covers the requirements per scenario as Microsoft Learn lists them, the prompts that work for sign-in failures and the checks I still do by hand.

## What is Security Copilot in Microsoft Entra?

Security Copilot in Microsoft Entra is the Entra plugin of [Microsoft Security Copilot](https://www.m365.fm/entity/microsoft-security-copilot/), embedded in the Microsoft Entra admin center. It uses data from users, groups, sign-in logs and audit logs to investigate identity risks and answer access questions.

You open it through **Copilot chat** in the left navigation of the admin center. That opens the Entra Copilot panel with New chat, Agent chat and Recent sessions. You can switch between sidecar mode and fullscreen mode, and the sidecar stays open when you navigate to another page of the admin center. Microsoft's overview asks you to sign in as at least a Security Reader.

## What do you need to use Security Copilot for sign-in troubleshooting?

You need three things: Security Copilot provisioned in the tenant, the right Entra license for the scenario and a role that can read the data.

| Scenario | Entra license (per Learn) | Roles listed on Learn |
|---|---|---|
| Sign-in logs | Entra ID P1 or P2 | Reports Reader, Security Reader, Security Administrator, Global Reader |
| Conditional Access | Entra ID P1 | Security Administrator, Global Reader, Security Reader |
| Audit logs | Free Entra ID | Reports Reader, Security Reader, Security Administrator, Global Administrator |
| Risky users (ID Protection) | Entra ID P2 | Identity Governance Administrator |

**Tenant capacity.** Security Copilot is included with Microsoft 365 E5 and E7. Microsoft allocates 400 Security Compute Units (SCUs) per month for every 1,000 paid user licenses, up to 10,000 SCUs per month. The allocation scales down for smaller tenants: 400 licenses give 160 SCUs per month. Unused SCUs don't roll over. Eligible customers don't provision SCUs manually; Security Copilot is activated automatically. The rollout started on November 18, 2025, for existing Security Copilot customers with Microsoft 365 E5 and continues in stages for all eligible E5 and E7 customers.

Tenants without Microsoft 365 E5 or E7 must provision SCUs to enable Security Copilot. Microsoft also states that Security Copilot isn't currently designed for US government clouds such as GCC, GCC High and DoD.

## How do you troubleshoot a failed sign-in with Copilot?

Start with the user and the symptom, then let Copilot narrow it down to the policy or condition that blocked the sign-in. For sign-in logs, Security Copilot also suggests follow-up questions to guide your next steps.

A typical help desk flow:

1. Open Copilot chat in the Entra admin center.
2. Ask for the user's recent activity, for example *"Show sign-in activity for the user Casey Jensen."*
3. Narrow it down: *"Show sign-ins with unsatisfied Conditional Access Policies"* or *"Show sign-in failures due to a specific Conditional Access policy."*
4. Check the device side: *"Show sign-ins from non-compliant devices."*
5. Follow one of Copilot's suggested follow-up questions.

These sample prompts come from Microsoft's monitoring and operations guide. Microsoft groups them into three areas: application and authentication analysis, device and location analysis, and user activity and security monitoring.

If the answer points at a Conditional Access block, my earlier guide on [AADSTS53003 blocked by Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/aadsts53003-blocked-by-conditional-access-how-to-fix/) covers the fix side. For the meaning of common sign-in error codes, see [AADSTS900561 and AADSTS50126 explained](https://www.m365.fm/community/u/mirko-p/blog/aadsts900561-and-aadsts50126-sign-in-errors-explained/).

## Which Conditional Access questions can Copilot answer?

Copilot can tell you which policies apply to a user and which policies use certain controls. That covers the two questions behind most "why was I blocked" tickets.

In the sign-in event, the Conditional Access tab lists each policy and its result, but you have to open the details one by one. Asking Copilot which policies apply to the user is often faster. For [Conditional Access](https://www.m365.fm/entity/conditional-access/) itself you need Entra ID P1. Agent chat also lists the Conditional Access Optimization Agent, which reviews your policies rather than single sign-ins.

## Can Copilot explain why a user is flagged as risky?

Yes. Microsoft Entra ID Protection uses Security Copilot to summarize a user's risk level, give insights on the incident and recommend steps for mitigation. Microsoft calls this risky user summarization. It requires Entra ID P2.

My rule of thumb: when a sign-in failure comes with a risk flag, treat it as a possible compromise first and a help desk ticket second. Read the risk summary before you unblock anyone.

## Does Copilot see more data than the admin?

No. Security Copilot uses on-behalf-of authentication, so the signed-in user must have permissions to the plugin's data. Microsoft states that Security Copilot doesn't go beyond the access you have.

The Security Copilot owner and contributor roles only control access to the Copilot platform; they grant no access to security data by themselves. If an action is blocked by insufficient permissions, Copilot shows a recommended role. If you have an eligible role assignment, you can ask it to activate that role, for example *"Activate the {required role} so that I can perform {the desired task}."*

## Where does Copilot fall short for sign-in troubleshooting?

Microsoft says that AI-generated content might be incorrect. Learn also doesn't document limits on log time ranges or record counts for the sign-in logs scenario, so don't assume Copilot saw every event.

My recommendation:

- Verify the policy name and device state Copilot reports in the sign-in event itself before you change a policy.
- Don't create Conditional Access exclusions based on a single answer. Test changes in report-only mode first, as described in my article on [report-only Conditional Access and legacy authentication](https://www.m365.fm/community/u/mirko-p/blog/conditional-access-report-only-not-applied-legacy-authentication/).
- Use the thumbs up and thumbs down feedback when an answer is wrong.
- Watch SCU consumption if many help desk agents start using it. The included E5 and E7 capacity is finite.

For the raw data behind every answer, keep the [Microsoft Entra sign-in logs](https://www.m365.fm/entity/microsoft-entra-sign-in-logs/) in your toolkit. Copilot speeds up reading them; it doesn't replace them.

## Sources

- [Microsoft Security Copilot in Microsoft Entra (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/fundamentals/copilot-security-entra)
- [Microsoft Entra scenarios in Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/security-copilot/entra-security-scenarios)
- [Microsoft Entra ID scenarios: roles and licenses (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/security-copilot/entra-id-scenarios)
- [Understand monitoring and operations with Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/security-copilot/entra-monitoring-operations)
- [Microsoft Entra ID Protection scenarios (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/security-copilot/entra-id-protection-scenarios)
- [Get started with Microsoft Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/security-copilot/get-started-security-copilot)
- [Security Copilot inclusion in Microsoft 365 E5 and E7 (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)
- [Understand authentication in Microsoft Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/security-copilot/authentication)
