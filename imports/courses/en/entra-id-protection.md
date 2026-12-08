# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Entra ID Protection: User and Sign-in Risk Guide (58 characters) |
| Meta description | How Entra ID Protection scores user and sign-in risk, which risk policies to build in Conditional Access, how users remediate and what P2 adds (Dec 2026). (154 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/` |
| Main keyword | Microsoft Entra ID Protection |
| Search intent | Informational with a practical follow-up: "What does Entra ID Protection do, what is the difference between user risk and sign-in risk, and how do I set up risk-based policies safely?" Audience: identity admins and security analysts in Microsoft 365 tenants |
| Secondary keywords | user risk vs sign-in risk, risk-based Conditional Access, require risk remediation, risky users report, risk detections, ID Protection license P2, self-remediation, confirm compromised vs dismiss risk, legacy risk policy retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,523 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra ID Protection user risk sign-in risk policies". Page one is dominated by Microsoft Learn: "Risk-based access policies", "Configure and enable risk policies", a Microsoft Learn training unit on user risk policies, the Conditional Access template "Require MFA for elevated sign-in risk", plus a CIS benchmark audit item on Tenable and a Microsoft Q&A thread.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Risk-based access policies" (November 3, 2026) | grant controls, adaptive remediation, legacy policy retirement | no rollout plan, no investigation workflow, licensing on another page |
| learn.microsoft.com "Configure and enable risk policies" (October 8, 2026) | exact policy steps and Microsoft's recommended levels | assumes MFA registration and hybrid prerequisites are already solved |
| Microsoft Learn training unit | step-by-step exercise | older portal paths and legacy policy screens |
| CIS benchmark item (Tenable) | audit view of "enable sign-in risk policies" | checks presence, not design or user impact |

**Gaps this article fills:** No single page explains the whole loop in practitioner order: what is detected, how risk levels work, which two policies to build, how users fix risk themselves, what admins do with the rest and what each license tier actually shows. This article does that with a pre-flight checklist, a worked rollout for a 2,000-user tenant, an investigation routine and a licensing table as of December 2026. Conditional Access design in general is unit 8 and Defender for Identity is unit 15; both are only linked.

---

# Microsoft Entra ID Protection: User Risk, Sign-in Risk and Risk-Based Policies

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Entra ID Protection "helps organizations detect, investigate, and remediate identity-based risks" [1]. It scores every sign-in (sign-in risk) and every account (user risk) as low, medium or high, and passes those levels to Conditional Access [2][4]. There you build two policies: require MFA for medium and high sign-in risk, and require risk remediation for high user risk [5]. Users then fix most risk themselves, and admins investigate the rest. Full features need Microsoft Entra ID P2, as of December 2026 [1][11].

> **Key takeaways**
> - Sign-in risk asks "is this sign-in really the account owner?". User risk asks "is this account compromised?" [2]. They are fixed differently: MFA for sign-in risk, a secure password change or session revocation for user risk [4][6].
> - Risk policies now live in Conditional Access. The legacy policies in ID Protection had a retirement date of October 1, 2026 [4][5].
> - Self-remediation only works if users have registered MFA before they need it. Unregistered users are blocked and need an admin [5].
> - Real-time detections show up in reports in 5 to 10 minutes, offline detections in up to 48 hours. Low risk ages out after six months; medium and high stay until someone acts [2].
> - Without P2 you see only medium and high risky users, no risk details and no risk policies [1][11].

> **About this unit:** This is unit 14 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/). This unit is about risk for people: how Entra decides a sign-in or account looks stolen and what happens next. The next unit covers [Microsoft Defender for Identity](https://www.m365.fm/learn/course/identity-access-professional/defender-for-identity/).

## What ID Protection watches and why

Most account takeovers do not start with a clever exploit. They start with a password that leaked somewhere else, a phishing page or a spray of common passwords across thousands of accounts. The video for this unit, "Stop Identity Attacks: How Microsoft Entra ID Protection Works", sums up Microsoft's message as "attackers don't break in, they log in".

ID Protection sits on top of every Entra sign-in. Microsoft says its detections come from "the analysis of trillions of signals each day from Active Directory, Microsoft Accounts, and in gaming with Xbox" [1]. The overview page quotes the Microsoft Digital Defense Report 2024: "78 trillion security signals analyzed per day" and "600 million attacks on Microsoft customers per day" [1].

Two numbers in the video ("over 97%" of identity attacks are password attacks, "38 million identity risk detections" a day) could not be confirmed in Microsoft sources, so treat them as background only. What Microsoft does state today is that MFA makes an account "more than 99% less likely to be compromised" [15].

ID Protection does three jobs [1]:

| Job | What it means | Where you see it |
|---|---|---|
| Detect | Real-time and offline detections create a sign-in risk level per sign-in and a user risk level per account | Risk detections report |
| Investigate | Three reports for admins: risk detections, risky sign-ins, risky users | **ID Protection** in the Microsoft Entra admin center, Microsoft Graph, Microsoft Defender XDR |
| Remediate | Automatic (risk-based Conditional Access) or manual (admin actions) | Risk state changes to Remediated, Dismissed or Confirmed compromised |

Data can also leave ID Protection: through Microsoft Graph APIs, the Microsoft Sentinel connector, or diagnostic settings that send risk data to Log Analytics, a storage account or Event Hubs [1].

## User risk vs sign-in risk

This is where most people stumble, and the video spends good time on it. ID Protection asks two different questions.

| | Sign-in risk | User risk |
|---|---|---|
| Question | Is this authentication request really from the account owner? | Is this account compromised, so that someone can come back at any time? |
| Scope | One sign-in | The account |
| Typical detections | Anonymous IP address, atypical travel, unfamiliar sign-in properties, password spray, malicious IP | Leaked credentials, anomalous user activity, attacker in the middle, suspicious credential addition, user reported suspicious activity |
| Typical fix | Pass MFA | Secure password change, or session revocation for passwordless users |

Detection lists from Microsoft's catalog [3]. Microsoft defines sign-in risk as "the probability that a given authentication request isn't the authorized owner of the account" [2]. A user is listed as risky when "the user has one or more Risky sign-ins" or "one or more risk detections are reported" [1].

The two are connected. Offline sign-in risk that is not remediated "might escalate into user risk if more risks are detected and aggregated into user risk" [2]. That is why a person can appear in the risky users report even when their latest sign-ins look clean. It is also why self-remediation of sign-in risk matters: "Sign-in risks that aren't remediated impact the user risk" [6].

The video's example makes the split clear: a sign-in at 3 a.m. from a country the person never visited is sign-in risk. The same account using a password found in a breach is user risk, because the credential itself is in someone else's hands.

## Risk levels and timing

ID Protection has three levels: low, medium and high. Microsoft explains them as confidence levels, calculated by machine learning, that "one or more of the user's credentials are known by an unauthorized entity" [2]:

- **High:** Microsoft "is highly confident that the account is compromised".
- **Medium:** "one or more moderate-severity anomalies were detected, but there's less confidence".
- **Low:** anomalies are present, but with even less confidence.

Some detections can fire at any level. Unfamiliar sign-in properties, for example, "might fire at high, medium, or low" depending on how unfamiliar the sign-in is. Leaked credentials and verified threat actor IP are "always delivered as high risk" [2].

Timing matters for troubleshooting [2]:

| Detection type | Shows in reports | Can be fixed during sign-in? |
|---|---|---|
| Real-time | 5 to 10 minutes | Yes, through a Conditional Access policy |
| Offline | Up to 48 hours | No; the user is challenged at the next sign-in |

Because offline detections arrive later, "risk levels can change" after a sign-in [2]. When a user says "I was fine yesterday and now I'm blocked", an offline detection is a likely reason.

Retention: "Low level risk detections and users persist in the product for six months, after which they're automatically aged out." Medium and high "persist until remediated or dismissed" [2]. The risky sign-ins report holds up to 30 days of data and the risk detections report up to 90 days [7]. If you need longer history for investigations, export the data [1].

### Trusted locations reduce noise

Location comes from IP lookup. Sign-ins from trusted named locations "improve the accuracy" of risk calculation and lower a user's sign-in risk [2]. Marking your office egress IPs and VPN ranges as trusted is one of the cheapest ways to cut false positives. The video calls this teaching the system what a safe sign-in looks like.

## From risk to decision: risk-based Conditional Access

A risk score alone does nothing. During each sign-in, "ID Protection sends the detected risk levels to Conditional Access, and the risk-based policies apply if the policy conditions are satisfied" [4]. Conditional Access offers two conditions, **Sign-in risk** and **User risk**, and each can trigger on low, medium, high or no risk [2][4].

Grant controls for each condition, as of December 2026 [4]:

| Sign-in risk policy | User risk policy |
|---|---|
| Block access | Block access |
| Allow access | Require password change |
| Require multifactor authentication (or an authentication strength) | Require risk remediation |
| Require reauthentication (sign-in frequency) | Require identity verification (preview) |
| Require identity verification (preview) | |

### Require risk remediation: the adaptive control

The video calls **Require risk remediation** the clever option, and the documentation agrees. ID Protection "manages the appropriate remediation flow based on the threat observed and the user's authentication method" [4]:

- **Password users** with a password-related risk (leaked credential, password spray) must do a secure password change; their previous sessions are revoked.
- **Passwordless users** with risk that does not involve a password (anomalous token, impossible travel, unfamiliar properties) have their sessions revoked and must sign in again.
- **Attacker-added device:** the Entra device object is disabled, sessions are revoked, and the user signs in again.

When you select it, **Require authentication strength** and **Sign-in frequency - Every time** are added automatically [4][5]. Three rules to remember [4]:

1. It "remediates user risk, not sign-in risk".
2. Precedence: "Require risk remediation overrides Require password change, and Block overrides all others." Assign each user to only one of these policies.
3. It "is not supported for external and guest users", because session revocation is not supported for them.

### Microsoft's recommended policies

Microsoft recommends exactly two policies [5]:

| Policy | Condition | Grant | Session |
|---|---|---|---|
| User risk | User risk **High** | Require risk remediation (with authentication strength) | Sign-in frequency: every time (automatic) |
| Sign-in risk | Sign-in risk **Medium** and **High** | Require authentication strength: Multifactor authentication | Sign-in frequency: every time |

For passwordless users, Microsoft suggests a separate sign-in risk policy that requires **Passwordless MFA** or **Phishing-resistant MFA** strength [5]. And one warning from the documentation that you must not skip: "Don't combine sign-in risk and user risk conditions in the same Conditional Access policy" [5].

How strict should you be? Applying controls only at **High** "reduces the number of times a policy is triggered and minimizes friction", but leaves low and medium risk without a response. Medium and low "usually" introduce more interruptions [5]. The video's framing fits: a cautious company challenges medium risk, a more relaxed one reacts only at high. Microsoft's recommendation sits in the middle: medium for sign-in risk, high for user risk.

General Conditional Access design (naming, exclusions, report-only, what-if) is covered in [unit 8, Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).

### Check for Microsoft-managed risk policies

Before you build anything, open **Entra ID > Conditional Access > Policies** and look for Microsoft-managed policies. In P2 tenants without security defaults, Microsoft creates risk policies itself: **Multifactor authentication and reauthentication for risky sign-ins** (high sign-in risk), **Block access for high-risk users** and **Require remediation for high-risk users** [16]. They start in report-only mode and Microsoft turns them on no less than 30 days later unless you turn them off. You can exclude users and change the state, but you cannot rename or delete them [16]. Decide deliberately: adopt them, or turn them off when your own policies cover the same users, so that two policy sets do not overlap.

### Legacy policies: migrate if you still have them

Older tenants configured user risk and sign-in risk policies directly in ID Protection. Microsoft announced that "the legacy risk policies configured in Microsoft Entra ID Protection are retiring on October 1, 2026" [4]. That date has passed. If you still see enabled policies under **ID Protection > Dashboard**, rebuild them in Conditional Access in report-only mode, switch them on, then set the old ones to **Disabled** [5]. Conditional Access gives you report-only mode, Graph APIs, combination with other conditions, several risk policies for different groups and better sign-in log diagnostics [4].

## Pre-flight checklist before you enforce

Self-remediation is the whole point, and it fails silently if the prerequisites are missing. Check these before you switch any risk policy to **On**:

1. **Licenses.** Users in scope need Microsoft Entra ID P2 (or a plan that includes it) [1][11].
2. **MFA registration.** "Users must register for Microsoft Entra multifactor authentication before they face a situation requiring remediation." Users not registered "are blocked and require administrator intervention" [5]. The ID Protection MFA registration policy (**ID Protection > Dashboard > Multifactor authentication registration policy**) prompts users at the next interactive sign-in and gives them 14 days to register [15].
3. **Hybrid users.** For users synced from on-premises, password writeback must be enabled [5]. If they change passwords on domain-joined PCs, enable password hash sync and the opt-in setting **Allow on-premises password change to reset user risk** under **ID Protection > Settings** [6].
4. **Emergency access accounts.** Exclude break-glass accounts from both policies [5]. The video lists this first, because a misconfiguration should never lock out everyone.
5. **Trusted locations.** Mark known corporate IP ranges [2][5].
6. **Existing risk.** Microsoft says to "investigate and remediate any active risks" before you enable the policies [5]. Otherwise you switch on enforcement and half the company is challenged on day one.
7. **Report-only first.** Create both policies in report-only mode and review the impact. The Impact analysis workbook shows where risk-based policies would apply [8].
8. **Notifications.** Configure the "users at risk detected" alert (default trigger: high) and the weekly digest. By default, Global Administrators, Security Administrators and Security Readers are recipients if they have an email address [9].

## What users experience: self-remediation

When a risk policy fires, the user does not see a security warning. They simply have to prove who they are.

**Sign-in risk.** The user is asked for MFA. If they pass, the risk state changes from "At risk" to "Remediated", with the detail "User passed multifactor authentication" [6].

**User risk with a password.** The user completes MFA and then changes the password. This is a secure password change, not self-service password reset: the user knows the current password and replaces it [6]. Microsoft notes that the risk detail label "User performed secured password reset" is misleading; it actually means a secure password change [6]. A password change made outside the risk policy flow does not count as a secure password change [5]. A reset through SSPR, by contrast, does remediate user risk [6].

**User risk without a password.** With **Require risk remediation**, sessions are revoked and the user signs in again [4].

**System-based remediation.** ID Protection can also dismiss risk by itself when the user provides a second factor or later analysis finds the sign-in safe. The detail then reads "Microsoft Entra ID Protection assessed sign-in safe" [6].

Two exceptions that surprise admins [6]:

- **Token theft detections are not auto-remediated by MFA.** For Microsoft Entra threat intelligence, anomalous token, attacker in the middle, verified threat actor IP and token issuer anomaly, ID Protection "no longer autoremediate[s] sessions with MFA claims". Passing MFA in a stolen session would prove nothing.
- **Built-in blocking.** ID Protection "automatically blocks sign-ins that have a very high confidence of being risky", most often with legacy authentication. Users get error 50053 and the log says "Sign-in was blocked by built-in protections due to high confidence of risk." This is one more reason to retire legacy protocols.

## What admins do: investigate and remediate

Everything the policies do not handle lands with an admin. The three reports are the starting point [1]:

- **Risk detections:** every single detection.
- **Risky sign-ins:** sign-ins with one or more detections. It shows interactive and non-interactive sign-ins [7].
- **Risky users:** accounts with risky sign-ins or detections.

### Roles

| Role | Can do |
|---|---|
| Security Reader, Global Reader | View reports, no changes |
| Security Operator | View reports; dismiss user risk, confirm safe, confirm compromise |
| Security Administrator | Full access to ID Protection, but no password resets |
| User Administrator | Reset passwords (needed together with Security Operator to reset from the risky users report) |
| Conditional Access Administrator | Create or edit risk-based Conditional Access policies |

Source: ID Protection overview and remediation article [1][6].

### A triage routine

Microsoft's investigation guidance suggests this order [8]:

1. Check the ID Protection dashboard for the number of attacks and high-risk users.
2. Open the risk reports for recent risky users, sign-ins and detections.
3. Check the sign-in logs for other accounts with the same characteristics, such as the same IP address. The video's example: five accounts failing from one IP in the same hour is a pattern that matters more than any single event.
4. Contact the user, keeping in mind "that email or Teams might be compromised" [8].
5. Decide: confirm compromised, confirm safe or dismiss risk.

In the Microsoft Defender portal you can filter alerts with **Product name = AAD Identity Protection** to see ID Protection alerts next to other signals [8].

### Admin actions and what they mean

| Action | When to use it | Effect |
|---|---|---|
| Generate temporary password | You need the account safe now | Risk "Remediated"; user must change password at next sign-in [6] |
| Require password change | User should replace a likely known password | Cloud users change after MFA; hybrid users via Ctrl+Alt+Delete if on-premises change reset is enabled [6] |
| Dismiss user risk / dismiss risky sign-in | The alert was correct but harmless, for example a planned test | Risk "Dismissed"; the password is not changed [6] |
| Confirm safe | False positive | Tells the system the detection was wrong [1] |
| Confirm compromised | You have evidence of takeover | Risk "Confirmed compromised"; take the containment steps below [6] |

The video explains the difference between "confirm safe" and "dismiss" well: confirm safe says the alarm was wrong, dismiss says the alarm was right but not dangerous.

When you confirm a compromise and no policy has remediated it, Microsoft lists the next steps: request a password change, block the user if the attacker may be able to reset the password or do MFA, revoke refresh tokens, disable compromised devices and, with continuous access evaluation, revoke all access tokens [6]. The video stresses that session revocation is the step people forget, and it is often the one that actually locks the attacker out.

One limit: users deleted from the directory keep showing in the risk report, and admins cannot dismiss their risk. That needs a Microsoft support case [6].

## Worked example: rolling out risk policies in a 2,000-user tenant

**Situation.** A professional services firm with 2,000 users on Microsoft 365 E5, so Entra ID P2 is included [11]. About 300 users are hybrid with domain-joined laptops. 150 executives and partners already use passkeys. Nobody has looked at ID Protection, and an old legacy sign-in risk policy from 2021 is still enabled.

**Week 1: Look before you touch.** The security team opens **ID Protection > Risky users** and finds 112 users at risk, 9 of them high. Most medium risk users are leaked-credential cases from an old breach. The team resets those 9 high-risk accounts with temporary passwords, revokes sessions and dismisses stale low-risk entries after checking them [6].

**Week 2: Prerequisites.** The MFA registration report shows 140 users without a registered method. The MFA registration policy goes live for all users, excluding the two break-glass accounts [15]. Password writeback and the on-premises password change setting are enabled for the hybrid users [5][6]. Office and VPN egress IPs become trusted named locations [2].

**Week 3: Report-only.** The tenant already has the Microsoft-managed risk policies in report-only mode [16]. The team turns them off for clarity and creates three own Conditional Access policies in report-only mode [5]:

- User risk High, Require risk remediation, all users except break-glass.
- Sign-in risk Medium and High, MFA authentication strength, all users except passwordless users and break-glass.
- Sign-in risk Medium and High, phishing-resistant MFA strength, passwordless users only.

**Week 4: Enforce in waves.** After a week of report-only data, the policies go to **On** for IT and a pilot department, then for everyone a week later. The legacy policy in ID Protection is set to **Disabled** on the same day the new sign-in policy is enforced [5]. Alerts for high-risk users go to the security mailbox, plus the weekly digest [9].

**Outcome after a month.** Most risky sign-ins are now remediated by the users themselves through MFA. The analysts handle the remaining cases: guest accounts (not covered by risk remediation [4]), deleted users and token theft detections that MFA no longer clears [6].

Microsoft also documents how to test before production: a sign-in through the Tor Browser to myapps.microsoft.com creates an anonymous IP detection that shows up within 10 to 15 minutes [10]. Use a test account, never a real user.

## Licensing: what each tier shows (as of December 2026)

ID Protection needs Microsoft Entra ID P2 for full use [1]. The table summarizes the license matrix [1][11]:

| Capability | Entra ID Free | Entra ID P1 | Entra ID P2, Entra Suite, Microsoft 365 E7 |
|---|---|---|---|
| Risk policies (via Conditional Access) | No | No | Yes |
| Overview dashboard | No | No | Yes |
| Risky users report | Medium and high only; no details or history | Medium and high only; no details or history | Full |
| Risky sign-ins report | No risk detail or level | No risk detail or level | Full |
| Risk detections report | No | Limited, no details drawer | Full |
| Alerts and weekly digest | No | No | Yes |
| MFA registration policy | No | No | Yes |
| Microsoft Graph risk reports | No | No | Yes |

Without P2, premium detections appear only as "Additional risk detected" with no details [3]. The video's memory hook is right: Conditional Access is in P1, but risk-based Conditional Access needs P2.

Which plans include P2? Microsoft lists Microsoft 365 E5 and E7, Microsoft Defender Suite (formerly Microsoft 365 E5 Security), Enterprise Mobility + Security E5, and for small businesses the Defender Suite and Defender and Purview Suites for Business Premium. Microsoft 365 E3 and Business Premium include P1 only [11]. Many tenants already pay for P2 and never built risk policies; Microsoft-managed policies may now do it for them [16].

Two more license notes [1][11][14]:

- Some detections come from Microsoft Defender for Cloud Apps, Defender for Office 365 and Defender for Endpoint and need those licenses too. Microsoft 365 E5 covers all of them [1]. An empty report does not always mean all is well.
- Risky workload identities need Workload ID Premium [14]; see [unit 13](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/). Microsoft says that "starting soon, ID Protection for agents will require a Microsoft Agent 365 license" [11][13].

## New in 2026: agents and AI help

The video mentions in passing that newer reports also cover risky agents. As of December 2026, the **Risk detections** report has an **Agent detections** tab for agents with Microsoft Entra Agent ID identities [2]. All agent risk detections are offline. In on-behalf-of flows, risky activity is attributed to the user, not the agent [13].

The **Identity Risk Management Agent** (preview) uses Security Copilot to investigate risky users. It needs P2 and security compute units, investigates up to 100 risky users per run, covers user identities only, and every suggestion needs manual admin approval. Microsoft warns that its summaries "might be incomplete or incorrect" [12].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Enforcing before MFA registration | Risky users without MFA are blocked and flood the help desk [5] | Run the MFA registration policy first |
| Combining user risk and sign-in risk in one policy | Unpredictable results | Separate policies [5] |
| Stacking block, password change and remediation on the same user | Only the strongest control applies [4] | One user risk policy per user |
| Forgetting break-glass exclusions | A bad policy locks out admins | Exclude emergency access accounts [5] |
| Dismissing risk instead of fixing it | The known password stays valid [6] | Reset or require a password change first |
| Ignoring Microsoft-managed risk policies | They switch on by themselves after at least 30 days [16] | Adopt them or turn them off on purpose |
| Leaving the legacy policies enabled | Two policy sets with different behavior | Migrate to Conditional Access and disable the old ones [5] |
| Expecting guests to self-remediate | Risk remediation is not supported for them [4] | Handle guest risk manually or with the home tenant |

## FAQ

### What is the difference between user risk and sign-in risk in Entra ID?

Sign-in risk is the probability that one authentication request is not from the account owner. User risk is the probability that the account itself is compromised [2]. Sign-in risk is usually fixed with MFA, user risk with a secure password change or session revocation [4][6].

### Does Entra ID Protection need a P2 license?

Yes, for risk policies, full reports, alerts and Graph access. With Free or P1 you only see a limited risky users list and limited risky sign-ins, as of December 2026 [1][11].

### Is ID Protection included in Microsoft 365 E3 or Business Premium?

Not fully. They include Entra ID P1. P2 comes with Microsoft 365 E5 and E7, Microsoft Defender Suite, EMS E5 and the Defender add-on suites for Business Premium [11].

### Why is a user still risky after they passed MFA?

MFA remediates sign-in risk, not user risk. User risk needs a secure password change or **Require risk remediation** [4][6]. Token theft detections are also no longer auto-remediated by MFA [6].

### What happened to the risk policies in the ID Protection blade?

They are legacy policies with a retirement date of October 1, 2026. Microsoft wants risk policies in Conditional Access [4][5].

### How long does it take for a risk detection to show up?

Real-time detections appear in 5 to 10 minutes, offline detections in up to 48 hours [2].

### Can guest users self-remediate risk?

Not with **Require risk remediation**, because session revocation is not supported for external and guest users [4].

## Conclusion and next steps

ID Protection turns sign-in telemetry into two simple signals, sign-in risk and user risk, and lets Conditional Access act on them. The value comes from the loop: detect, let users fix their own risk, and spend analyst time only on what is left. That loop only works with P2 licenses, registered MFA, a clean starting state and policies built in Conditional Access rather than the retired legacy blade.

Next steps: open **ID Protection > Risky users** today and look at what is already there. Check MFA registration coverage and hybrid prerequisites. Then build the two recommended policies in report-only mode and enforce them in waves.

Continue with [unit 15, Microsoft Defender for Identity](https://www.m365.fm/learn/course/identity-access-professional/defender-for-identity/), which adds on-premises Active Directory signals, and look back at [unit 5, MFA fatigue and bypass attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/), for the attacks risk detections help you catch. All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/). Related m365.fm topics: [Microsoft Entra ID Protection](https://www.m365.fm/entity/microsoft-entra-id-protection/), [Microsoft Entra ID P2](https://www.m365.fm/entity/microsoft-entra-id-p2/), [Conditional Access](https://www.m365.fm/entity/conditional-access/), [Conditional Access report-only mode](https://www.m365.fm/entity/conditional-access-report-only-mode/), [self-service password reset](https://www.m365.fm/entity/self-service-password-reset/) and [password hash synchronization](https://www.m365.fm/entity/password-hash-synchronization/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. What is Microsoft Entra ID Protection? (last updated October 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection (S)
2. Risk detection types and levels (last updated June 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-risk-detection-types (S)
3. What are risk detections? (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-risks (S)
4. Risk-based access policies (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-policies (S)
5. Configure and enable risk policies (last updated October 8, 2026; includes the user risk and sign-in risk policy steps). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies (S)
6. Remediate risks and unblock users (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-remediate-unblock (S)
7. Microsoft Entra ID Protection risk reports (last updated November 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-risk-reports (S)
8. Investigate risk with Microsoft Entra ID Protection (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-investigate-risk (S)
9. Configure Microsoft Entra ID Protection notifications (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-notifications (S)
10. Simulate risk detections in Microsoft Entra ID Protection (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-simulate-risk (S)
11. Microsoft Entra licensing (last updated October 7, 2026; ID Protection section and Microsoft Entra plan definitions). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/licensing (S)
12. Identity Risk Management Agent (preview; last updated December 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/identity-risk-management-agent-get-started (S)
13. ID Protection for agents (last updated June 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-risky-agents (S)
14. Securing workload identities with Microsoft Entra ID Protection (last updated August 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/concept-workload-identity-risk (S)
15. Configure the multifactor authentication registration policy (last updated August 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-mfa-policy (S)
16. Microsoft-managed policies (Conditional Access; last updated May 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/managed-policies (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training unit "Implement and manage user risk policy", Conditional Access template "Require MFA for elevated sign-in risk", Tenable CIS Microsoft 365 Foundations audit item "Enable Identity Protection sign-in risk policies", Microsoft Q&A thread "Identity protection".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 14 "Entra ID Protection". Video: 4m9gBbFE3yk "Stop Identity Attacks: How Microsoft Entra ID Protection Works" (14:45). No English summary in `data/video_seo/en.json.gz`; German transcript read in full. Confirmed from sources: two risk types, three levels, 5 to 10 minutes vs 48 hours, six-month aging of low risk, policy precedence, no risk remediation for guests, 30/90-day report windows, roles, P1/P2 split and plans, built-in blocking of legacy authentication. Not confirmed and flagged in the text: "over 97%" of identity attacks are password attacks and "38 million" risk detections per day. Not in the video but added: legacy risk policy retirement (October 1, 2026), Require identity verification (preview), token theft detections no longer auto-remediated by MFA, Identity Risk Management Agent (preview).
- Boundaries: Conditional Access basics (unit 8), MFA methods and fatigue (units 4 and 5), workload identity risk (unit 13), Defender for Identity (unit 15) only linked.
- Our recommendation, not from a source: pre-flight checklist order, worked example (illustrative numbers), common mistakes table, the separate passwordless policy split in the example (based on [5]).
- Volatile: legacy policy retirement status, identity verification preview, agent licensing via Microsoft Agent 365 ("starting soon"), Identity Risk Management Agent preview, plan names including P2. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of 4m9gBbFE3yk and 15 Microsoft Learn sources. All sources were read today from the MicrosoftDocs/entra-docs GitHub source files (main branch, including the shared include files for policy steps and licensing), which back the cited learn.microsoft.com pages; dates are the `ms.date` values in those files.
- Competitive analysis: one web search on December 8, 2026.
- Internal links: course page (3x), unit 13 (previous), unit 15 (next), units 5 and 8 (slugs from `artikel-slugs.txt`; neighbouring articles are written in parallel); entities microsoft-entra-id-protection, microsoft-entra-id-p2, conditional-access, conditional-access-report-only-mode, self-service-password-reset, password-hash-synchronization, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,362.
- Open: the source pages still describe the October 1, 2026 legacy retirement in future tense; the text says the date has passed and advises migration, without claiming that the legacy blade is already removed.

### Round A: fact check 2026-12-08

- Verified against MicrosoftDocs/entra-docs source files: legacy risk policy retirement date October 1, 2026 (both pages still use future tense; no Microsoft confirmation found that the legacy blade is removed, text unchanged); grant controls incl. Require identity verification (preview) and Require risk remediation rules [4]; 5 to 10 minutes vs 48 hours, six-month aging, always-high detections [2]; SSPR remediates user risk, misleading label, 50053, token theft no longer auto-remediated [6]; MFA registration 14 days and "more than 99%" [15]; P2 plan list incl. Defender Suite, EMS E5, E7 [11]; Agent 365 "starting soon" [13]; 78 trillion / 600 million signals [1].
- No corrections needed. Plan names consistent with the other units (Microsoft Defender Suite, formerly Microsoft 365 E5 Security).
- Open: watch for Microsoft confirming completion of the legacy policy retirement.
- Word count (`wc -w`, H1 to end of conclusion): 4,362.

### Round B: critic/SEO/expert 2026-12-08

- Meta description shortened to 154 characters (was 156); meta title count corrected (58).
- Expert addition: Microsoft-managed Conditional Access risk policies (risky sign-ins MFA, block high-risk users, require remediation for high-risk users) that Microsoft creates in P2 tenants in report-only mode and turns on after at least 30 days. New subsection, worked example step, common mistakes row and source [16] (Microsoft-managed policies, May 28, 2026, read from the MicrosoftDocs/entra-docs source file).
- Shortened the paragraph on the video's unconfirmed numbers.
- Checked: short answer answers the search intent before the first H2; FAQ 7 questions; course page linked 2x; prev (unit 13) and next (unit 15) links correct; plan names consistent with unit 15 (Microsoft Defender Suite, formerly Microsoft 365 E5 Security).
- Open: watch for Microsoft confirming completion of the legacy policy retirement.
- Word count (`wc -w`, H1 to end of conclusion): 4,523.
