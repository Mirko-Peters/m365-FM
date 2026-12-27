---
title: "Threat Analytics in Microsoft Defender: What It Is, How to Use It"
summary: "Threat analytics in Microsoft Defender shows which active threats affect your tenant. Learn where to find it, how to read a report and how to act on it."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [threat-analytics, mitre-attack, threat-hunting, token-theft, illicit-consent-grant, defender]
video: E3dW5-rozX8
video_title: "Mastering Microsoft Threat Analytics: Stop Skimming, Start Securing"
video_date: 2026-12-26
keypoints:
  - "Threat analytics is an in-product threat intelligence solution in Microsoft Defender, written by Microsoft security researchers and matched to your own incidents, assets and exposure."
  - "Microsoft's docs disagree on the license: the newer page says any Microsoft Defender product except Defender for Endpoint Plan 1, the older one says Defender for Endpoint Plan 2."
  - "The Recommended actions tab lists only mitigations tracked in Microsoft Secure Score; the analyst report can contain more."
  - "Microsoft states that resetting passwords or requiring MFA isn't effective against an illicit consent grant; disable the app and remove its permissions."
  - "Custom detection rules can be linked to a threat analytics report, so the incidents they create appear under Related incidents."
faq:
  - q: "Which license do you need for threat analytics?"
    a: "Microsoft's threat analytics page requires a license for at least one Microsoft Defender product; Defender for Endpoint Plan 1 doesn't grant access. The older Defender prerequisites page still says Defender for Endpoint Plan 2 is required, so check access in your tenant if you don't have Plan 2. With only Microsoft Sentinel, you get the Overview, Analyst report and Indicators sections. You see incidents, assets and exposure only for the products you use and have permission to view."
  - q: "Can you get an email when a new threat analytics report is published?"
    a: "Yes. In the Defender portal, go to Settings > Microsoft Defender XDR > Email notifications and open the Threat analytics tab. Create a notification rule for all new or updated reports, or only for those with a certain type or tag, and add at least one recipient."
  - q: "Why can't I see the Indicators tab in a threat analytics report?"
    a: "The Indicators tab is in preview, and only verified customers can access it. If its information is missing, Microsoft says you need to verify your tenant. You can still work from the MITRE ATT&CK techniques and the hunting guidance in the analyst report."
  - q: "Can you export a threat analytics report?"
    a: "Yes. Select Download as PDF in the report, then print to PDF or save it as a PDF. The file includes the threat context, the analyst report and related intelligence. Record your own hunting results and changes separately, for example in the incident or ticket."
---

Threat analytics in Microsoft Defender is an in-product threat intelligence solution written by Microsoft security researchers. It shows which active threats affect your tenant, which assets are involved and which protections are missing. To use it, pick one relevant report, hunt for its techniques, fix the gaps it reveals, and check that the fix worked.

## What is threat analytics in Microsoft Defender?

Threat analytics is a library of threat reports connected to your own security data. They cover threat actors, campaigns, attack techniques, critical vulnerabilities and malware.

To open it in the newer Defender portal layout, go to **Threat intelligence** > **Overview**. The page ranks reports in three ways:

- **Latest threats:** recently published or updated reports.
- **High-impact threats:** most active and resolved alerts in your organization.
- **Highest exposure threats:** ranked by vulnerability severity and number of exploitable devices.

Some report types also have new names ("Technique" is now "Attack patterns"), so the portal may not match older screenshots. To look up domains and IP addresses, use **Intel explorer** in the same area; see our guide to [Microsoft Defender Threat Intelligence](https://www.m365.fm/community/u/mirko-p/blog/microsoft-defender-threat-intelligence-explained/).

## How do you read a threat analytics report?

Read the sections about your own tenant first. The order below is my recommendation.

| Order | Section | Question it answers | What to do next |
|---|---|---|---|
| 1 | Related incidents | Has this already happened here? | Assign an owner to every open incident |
| 2 | Impacted assets | Which devices, users or apps are involved? | Check active alerts first |
| 3 | Endpoints exposure | Are devices vulnerable to it? | Plan security updates |
| 4 | Recommended actions | Which tracked protections are missing? | Turn each gap into a ticket |
| 5 | Analyst report | How does the attack work? | Take techniques and hunting queries |

Two limits are easy to miss. **Recommended actions** shows only mitigations tracked in Microsoft Secure Score, so also read the analyst report's recommendations. "Not available" for vulnerable or misconfigured devices means Microsoft hasn't linked a vulnerability or action to the report, not that you are safe.

## Which threat analytics reports should you handle first?

Handle a report first if its techniques appear in your data and the matching protection is missing. Reports map techniques to [MITRE ATT&CK](https://www.m365.fm/entity/mitre-attack/), a public catalog of attacker behavior. Techniques are better hunting targets than IP addresses, which attackers swap quickly. My rule of thumb:

| Technique found in your data? | Protection missing? | Priority |
|---|---|---|
| Yes | Yes | Handle as an incident today |
| Yes | No | Investigate why the control didn't stop it |
| No | Yes | Fix it as a planned change with a deadline |
| No | No | Save the query and move on |

Copy technique IDs from the report rather than from memory. The video uses T1055 for stolen tokens, which is wrong: **T1055 is Process Injection**.

## How do you turn threat analytics reports into action?

Work through one report at a time: read, test, act, verify. Plan about an hour for triage; policy rollouts take longer.

1. **Choose.** Pick a report with related incidents, impacted assets or high exposure.
2. **Read.** Write down three to five techniques, and one sentence for each: what would prove this happened here?
3. **Test.** Run the report's hunting queries in [advanced hunting](https://www.m365.fm/community/u/mirko-p/blog/get-started-advanced-hunting-microsoft-defender-xdr/). Native Defender data goes back up to 30 days by default, or 90 days for eligible licenses and supported tables.
4. **Connect.** Use **Link to incident** on relevant results.
5. **Act.** Give every missing protection an owner, a deadline and a rollback plan. Pilot blocking policies first.
6. **Verify.** Rerun the same queries and check the setting on affected devices or accounts.

Turn useful queries into custom detection rules and link them to the report.

Zero results don't prove that you are protected. The `CloudAppEvents` table, for instance, stays empty until Microsoft Defender for Cloud Apps is deployed.

## Example: how do you act on a phishing report?

Check which technique the report describes, because phishing can steal a signed-in session or trick the user into authorizing a malicious app. Each needs a different fix.

| Aspect | Token theft | Consent abuse |
|---|---|---|
| What happens | A fake sign-in page relays the login and captures the token | The user approves permissions for a malicious app |
| MITRE ATT&CK | T1539 Steal Web Session Cookie, T1550.004 Web Session Cookie | T1528 Steal Application Access Token, T1550.001 Application Access Token |
| Where to look | Entra ID Protection: anomalous token, unfamiliar sign-in properties | Audit log: **Consent to application** |
| First response | Block the user, revoke tokens, reset the password | Disable the app, remove its permissions |
| Prevention | Phishing-resistant MFA, compliant devices, risk policies | Restricted user consent |

**[Token theft](https://www.m365.fm/entity/token-theft/)** means an attacker replays a token issued to a user who may already have completed MFA. Revoking refresh tokens doesn't end access at once: Microsoft says an access token can stay valid for up to an hour. Continuous access evaluation shortens that in supported apps.

Token Protection in Conditional Access doesn't fully cover stolen browser sessions: it targets native apps, and browser support is in preview and limited to selected web apps.

**Consent abuse:** Microsoft states that resetting passwords or requiring MFA isn't effective, because the app is external to your organization. Disable the app instead of deleting it: a deleted app might return if another user consents again.

Review your user consent setting, because older tenants may not use the stricter Microsoft-managed default. Microsoft recommends allowing user consent only for apps from verified publishers.

## How do you check that the fix worked?

Rerun the hunting queries, retest the control, and track whether incidents are detected and triaged faster. I recommend two metrics:

| Metric | Calculation in the Sentinel `SecurityIncident` table | A high value points to |
|---|---|---|
| Time to detect | `CreatedTime` minus `FirstActivityTime` | Missing detections or data |
| Time to triage | `FirstModifiedTime` minus `CreatedTime` | Staffing, routing or alert noise |

The triage formula is Microsoft's; the detection formula is my addition. Check that "first modified" means a person, not automation. Without Sentinel, use the first activity time in the incident details and the analyst's first action on the **Activities** tab.

For each gap, track technique ID, control, owner, date and proof. My recommendation: close an entry only when:

- The control is enforced, not in audit or report-only mode.
- The saved query shows no new unexplained hits for a week, and its data source is still delivering.
- A safe test in a lab or pilot group was blocked.

Review one report weekly and recheck closed entries monthly; a changed exclusion can reopen a gap.

## Sources

- [Threat analytics in Microsoft Defender (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/threat-analytics)
- [Microsoft Defender prerequisites (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/prerequisites)
- [Threat analytics for Microsoft Sentinel customers (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/threat-analytics-sentinel)
- [Analyst reports in threat analytics (Microsoft Learn)](https://learn.microsoft.com/defender-xdr/threat-analytics-analyst-reports)
- [Email notifications for threat analytics updates (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/m365d-threat-analytics-notifications)
- [Transition to the new Threat intelligence experience (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/threat-intelligence-transition)
- [Intel explorer (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/threat-intelligence-explorer)
- [Advanced hunting overview (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview)
- [Link query results to an incident (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-link-to-incident)
- [CloudAppEvents table (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudappevents-table)
- [Investigate incidents in the Defender portal (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/investigate-incidents)
- [Token theft playbook (Microsoft Learn)](https://learn.microsoft.com/security/operations/token-theft-playbook)
- [Protecting tokens in Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/devices/protecting-tokens-microsoft-entra-id)
- [Token tactics: cloud token theft (Microsoft Security Blog)](https://www.microsoft.com/en-us/security/blog/2022/11/16/token-tactics-how-to-prevent-detect-and-respond-to-cloud-token-theft/)
- [Token Protection in Conditional Access (Microsoft Learn)](https://learn.microsoft.com/entra/identity/conditional-access/concept-token-protection)
- [Detect and remediate illicit consent grants (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants)
- [App consent incident response playbook (Microsoft Learn)](https://learn.microsoft.com/en-us/security/compass/incident-response-playbook-app-consent)
- [Manage app consent policies (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies)
- [Configure user consent (Microsoft Learn)](https://learn.microsoft.com/en-gb/entra/identity/enterprise-apps/configure-user-consent)
- [Incident metrics in Microsoft Sentinel (Microsoft Learn)](https://learn.microsoft.com/en-au/azure/sentinel/manage-soc-with-incident-metrics)
- [T1055 Process Injection (MITRE ATT&CK)](https://attack.mitre.org/techniques/T1055/)
- [T1528 Steal Application Access Token (MITRE ATT&CK)](https://attack.mitre.org/techniques/T1528/)
- [T1550.001 Application Access Token (MITRE ATT&CK)](https://attack.mitre.org/techniques/T1550/001/)
- [T1550.004 Web Session Cookie (MITRE ATT&CK)](https://attack.mitre.org/techniques/T1550/004/)
