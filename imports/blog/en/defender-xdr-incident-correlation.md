---
title: "Defender XDR Incident Correlation: How Alerts Get Merged"
summary: "Defender XDR incident correlation groups alerts that share entities, artifacts and timing. See when incidents don't merge and which settings you control."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [defender, microsoft-sentinel, defender-for-identity, microsoft-defender-for-endpoint, microsoft-defender-for-cloud-apps, security-operations-center]
video: wahVViu8xLs
video_title: "Defender XDR: Turning Security Chaos into a Single Incident Story"
video_date: 2026-12-28
keypoints:
  - "Defender XDR correlates alerts by shared entities, shared artifacts, time frames and sequences of events that point to a multistage attack."
  - "When two incidents merge, the alerts of the source incident move to the target incident, and Defender alone decides the direction."
  - "Defender doesn't merge incidents that are closed, assigned to different people or classified differently."
  - "Microsoft Learn says the tenant default for correlating Sentinel analytics rules is off, so check each rule's correlation state."
  - "The tags #INC_CORR# and #DONT_CORR# at the start of an analytics rule's description include or exclude that rule from correlation."
  - "Only alerts from the primary Microsoft Sentinel workspace are correlated with Defender XDR alerts."
faq:
  - q: "Can I turn off incident correlation for all of Defender XDR?"
    a: "I found no documented switch for that. The tenant-wide setting covers analytics rules only, and custom detections are included or excluded one rule at a time. Alerts from the built-in Defender products follow Microsoft's own correlation logic."
  - q: "What happens to the old incident after a merge?"
    a: "Defender closes the source incident, gives it the tag Redirected and no longer shows it in the Defender portal. Its alerts and tags move to the target incident. If you use Microsoft Sentinel in the Azure portal, the source incident is still accessible there."
  - q: "How long after an alert can another alert join the same incident?"
    a: "Microsoft doesn't publish a number. The documentation only says that alerts must be related within a particular time frame. Don't build a process or an SLA on an assumed correlation window."
  - q: "Does excluding a rule from correlation change existing incidents?"
    a: "No. For analytics rules, Microsoft says each alert keeps the correlation state it had when it was created. A change affects only alerts created afterward, so wrongly grouped older alerts have to be moved by hand."
  - q: "Do incident cases work the same way as incidents?"
    a: "Not in every detail. Incident cases are in preview and are Microsoft's recommended experience, while the older incident experience remains available. When cases merge, one case ID is kept and the others are removed. Resolved cases can't be merged."
---

Defender XDR incident correlation is the process that groups related alerts into one incident. It looks for shared users, devices, mailboxes, files or processes, overlapping time frames, and event sequences that suggest a multistage attack. You can't edit this logic, but you can exclude certain rules, merge incidents manually and move alerts.

## How does Defender XDR incident correlation work?

An alert is a signal from one detection. An incident is a container for related alerts. Every new alert either starts a new incident or joins an existing one. Microsoft Learn describes two outcomes:

- **The alert is sufficiently unique** within a time frame: Defender creates a new incident.
- **The alert is sufficiently related** to other alerts within a time frame: Defender adds it to their incident.

Correlation continues after that. If two existing incidents turn out to belong together, Defender merges them. The criteria are:

- **Entities:** the same user, device or mailbox
- **Artifacts:** the same file, process or email sender
- **Time:** activity in the same time frame
- **Sequence:** events that together point to a multistage attack

Microsoft calls the logic proprietary and publishes neither the time window nor a score.

### What is the incident graph?

The incident graph is the visual part of the **Attack story** tab. It connects suspicious entities with the affected users, devices and mailboxes, and it can replay the alerts over time. The **Alerts** tab shows why the alerts were linked. Look there first if a grouping seems wrong.

## When does Defender XDR not merge incidents?

Defender keeps two incidents apart if one of the documented blocking conditions applies, even when the correlation logic would merge them. Several of these conditions come from your team's own triage work.

| Situation | Automatic merge? | What you can do |
|---|---|---|
| One incident is closed | No, resolved incidents aren't reopened | Link to the old incident in a comment |
| Assigned to two different people | No | Remove one assignment, then merge manually |
| Different classification or determination | No | Align the values, then merge manually |
| Target would exceed the maximum number of entities | No, and the maximum isn't published | Keep both and cross-reference them |
| Devices in different device groups | Only blocked if your organization enabled this condition | Check the setting with your Defender admin |
| Alert from a secondary Sentinel workspace | Not correlated with Defender XDR or other workspaces | Review your choice of primary workspace |

My rule of thumb: assign related incidents to one analyst and classify them late. Two quick assignments can split one attack into two investigations.

### Why aren't my Sentinel alerts correlated with Defender alerts?

Check two things: the workspace and the rule. Only the primary workspace is correlated with Defender XDR data. In addition, Microsoft Learn says the **Incident correlation default setting** for analytics rules is off by default. While it is off, Defender excludes every analytics rule that isn't explicitly included.

## How do you control which alerts are correlated?

You control correlation per detection rule, not per alert. Analytics rules have a tenant default and a setting in each rule. Custom detections have only a setting per rule, which is in public preview.

**For the tenant default:** go to **System** > **Settings** > **Microsoft Defender XDR** > **Rules** > **Incident correlation**.

**For one analytics rule:** you need the Microsoft Sentinel Contributor role.

1. Open the rule in the analytics rule wizard.
2. Go to **Incident settings**.
3. Set **Incident correlation** to **Tenant default**, **Enabled** or **Disabled**.
4. Save the rule and check the correlation state column in the rule list.

The portal writes the choice as a tag at the start of the rule's description: `#INC_CORR#` includes the rule and `#DONT_CORR#` excludes it. The state always follows the tag, so if someone rewrites the description and deletes the tag, the rule's correlation state can change too.

**For a custom detection:** open the rule's details page and select **Include or exclude from correlation**. Custom detections are included by default. If you exclude one, its alerts create single-alert incidents, unless a matching incident alert-grouping rule applies.

### When should you exclude a rule from correlation?

Exclude a rule only if a process needs its alerts to stay separate, for example a playbook that starts when an incident is created or a compliance escalation. Microsoft also recommends exclusion only for a specific business or operational need. Alerts from an excluded analytics rule are grouped only by that rule's own grouping configuration, so you lose the wider attack context.

Noise is a different problem. If a rule fires too often, use the steps to [reduce false positive alert storms](https://www.m365.fm/community/u/mirko-p/blog/reduce-false-positive-alert-storms-defender-xdr-sentinel/) instead.

## How do you fix a wrong incident grouping?

Merge incidents that belong together, and move alerts that don't belong there. These steps apply to the older incident experience, not to incident cases (preview).

- **Merge:** select the incidents in the queue and choose **Merge incidents**. You need read and write permissions on all of them. Owner, classification and determination must match or be empty. Microsoft currently allows five incidents at a time.
- **Move:** select the alerts, choose **Move alerts to another incident** and pick an existing or a new incident. An alert can't exist without an incident.

If you only suspect a connection, use the **Recommended correlations** filter in the attack story. It shows related incidents together without merging them.

## Why do identity signals need endpoint and app context?

A risky sign-in shows that an account may be compromised, but not how it happened or what the attacker left behind. A correlated incident can put the phishing email, the sign-in, the device and the cloud app next to each other. It can do that only for products you license and onboard, as described in [what Defender XDR includes](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-defender-xdr/).

This matters for cleanup, because cleaning a device doesn't clean the account:

- **Sessions:** revoke them in Microsoft Entra ID. Access tokens last one hour by default, so access may not end immediately.
- **App consent:** remove the malicious app's permission. Microsoft says password resets and MFA aren't effective against illicit consent grants.
- **Mailbox rules:** check for [hidden forwarding rules](https://www.m365.fm/community/u/mirko-p/blog/investigate-mailbox-forwarding-rules-with-mailitemsaccessed-audit/).
- **Device:** isolate and clean it before the user signs in there again.

The video says automation can also roll back mailbox rules. Microsoft's list of automatic attack disruption actions includes revoking user sessions, isolating devices and acting on compromised OAuth apps, but not removing mailbox rules. My recommendation: keep that check as a manual step in your runbook.

## Does incident correlation save money?

It can save analyst time, but measure it in your own environment. The video mentions a typical payback of 12 to 18 months. I found no Microsoft documentation for that figure, so don't use it in a business case.

My recommendation is to compare three numbers before and after a consolidation: alerts per incident, time from first alert to containment, and the number of manual merges and moves. If the last number stays high, check the workspace, rule settings and triage habits above before you buy another tool.

## Sources

- [Alert correlation and incident merging in the Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/alerts-incidents-correlation)
- [Manage detection rule correlation settings in Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/exclude-analytics-rules-correlation)
- [Investigate incidents in the Microsoft Defender portal](https://learn.microsoft.com/en-us/defender-xdr/investigate-incidents)
- [Merge incidents manually](https://learn.microsoft.com/en-us/defender-xdr/merge-incidents-manually)
- [Move alerts from one incident to another](https://learn.microsoft.com/en-us/defender-xdr/move-alert-to-another-incident)
- [Merge and split incident cases](https://learn.microsoft.com/en-us/defender-xdr/manage-incident-case-merging)
- [Multiple Microsoft Sentinel workspaces in the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/workspaces-defender-portal)
- [Automatic attack disruption](https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption)
- [Revoke user access in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)
- [Detect and remediate illicit consent grants](https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants)
