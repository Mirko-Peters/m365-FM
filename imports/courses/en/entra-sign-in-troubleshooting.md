# SEO metadata

| Field | Value |
|---|---|
| Meta title | Troubleshoot Microsoft Entra Sign-In Errors: Logs and Codes (59 characters) |
| Meta description | Read Entra sign-in logs, decode AADSTS error codes, use the sign-in diagnostic and Copilot, and keep enough log history to answer the next ticket. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/` |
| Main keyword | troubleshoot Microsoft Entra sign-in errors |
| Search intent | Practical: "A user, an app or a script can't sign in. Where do I look in Entra, what does the error code mean, and how do I find the root cause fast?" Audience: identity admins, help desk leads, security analysts |
| Secondary keywords | Entra sign-in logs, AADSTS error codes, AADSTS50126, AADSTS50053 account locked, AADSTS500121, non-interactive sign-in logs, sign-in diagnostic, correlation ID, Copilot in Microsoft Entra, SigninLogs KQL, Entra log retention |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,569 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "troubleshoot Microsoft Entra sign-in errors sign-in logs error codes". Page one is almost entirely Microsoft Learn: "How to troubleshoot Microsoft Entra sign-in errors" in many locales, the sign-in log activity details page, the sign-in diagnostic page, the Conditional Access troubleshooting page and the classic "Sorry, but we're having trouble signing you in" support article.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "How to troubleshoot Microsoft Entra sign-in errors" (November 11, 2024) | official path, failure reason and additional details, four example error codes | short, no triage order, nothing on non-interactive or app sign-ins, no Copilot |
| learn.microsoft.com "Learn about the sign-in log activity details" (March 4, 2026) | explains every tab and field, timestamps, CAE, cross-tenant values | a field reference, not a workflow |
| learn.microsoft.com "What is the Sign-in diagnostic" (April 2, 2026) | roles, three entry points, new Copilot investigation | does not say when the diagnostic is the wrong tool |
| support.microsoft.com "Sorry, but we're having trouble signing you in" | real user error screens | old, Microsoft 365 focus, no log method |

**Gaps this article fills:** Nobody combines the pieces into one triage method. This article gives a five-step workflow from the user's error screen to the root cause, a grouped table of the AADSTS codes help desks see most (credentials, lockout, MFA, Conditional Access, app configuration, tokens), the log types people forget (non-interactive and service principal sign-ins), when to use the sign-in diagnostic, Copilot or KQL, and what log retention you need before the next incident. Conditional Access policy design and the What If tool are covered in [unit 8](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/) and only linked here.

---

# Troubleshoot Microsoft Entra Sign-In Errors: Logs, Error Codes and Copilot

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** To troubleshoot a Microsoft Entra sign-in error, get the error code, correlation ID and time from the user, then open **Entra ID > Monitoring & health > Sign-in logs** in the Microsoft Entra admin center as at least Reports Reader [1][3]. Filter by user, application and **Status: Failure**, open the event and read the **Failure reason**, **Additional details** and the error code on the **Basic info** tab [3]. If that is not enough, launch the sign-in diagnostic or **Investigate with Copilot** from the same event [4], and look up the code in the AADSTS reference [5].

> **Key takeaways**
> - Every sign-in to your tenant is logged with who (user), how (client app) and what (resource) [2]. Those three questions narrow any search.
> - There are four sign-in log types: interactive, non-interactive, service principal and managed identity [1]. Many "random" failures hide in the non-interactive tab.
> - The error code tells you which layer failed: credentials (50126), lockout (50053), MFA (500121, 50074), Conditional Access (53003, 53000) or app configuration (50011, 700016) [3][5].
> - The sign-in diagnostic and the **Investigate with Copilot** button both start from a single event. The Copilot investigation is in preview and does not consume Security Copilot compute units, as of December 2026 [4].
> - Retention is short: 7 days on Entra ID Free, 30 days on P1 and P2 [7]. Send logs to Log Analytics if you need more history or want KQL [8][9].

> **About this unit:** This is unit 9 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 8 built your [Conditional Access policies](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/). This unit teaches you to find out why a sign-in failed, whatever the cause. Unit 10 then explains [SSO with SAML and OpenID Connect](https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/), the protocols behind many app sign-in errors.

## Why sign-in troubleshooting is harder than it looks

A user calls and says "Teams doesn't work". That sentence hides a lot. The password can be wrong, the account can be locked, MFA registration can be missing, a Conditional Access policy can require a compliant device, the app can be misconfigured, or a refresh token can have been revoked after a password change. Each cause lives in a different place in the admin center.

The video in this unit, "Microsoft Entra ID Copilot: Troubleshooting Sign-In Errors with AI", describes the manual path well: sign-in logs, then the Conditional Access tab, then device compliance, then audit logs, then Identity Protection. Each step is a separate blade, and connecting them takes 15 to 20 minutes. The video then shows how Copilot answers the same question in one sentence. We cover Copilot below. First, you need to know what the logs contain, because Copilot reads the same data and you still have to judge its answer.

Microsoft Entra "logs all sign-ins into a Microsoft Entra tenant" and the entries "can't be changed or deleted" [1]. That makes the log your evidence, not just a debugging aid.

## What the sign-in logs contain

### The four log types

Microsoft lists four types in the current sign-in log experience [1]:

| Log type | What it records | Typical troubleshooting case |
|---|---|---|
| Interactive user sign-ins | The user provides a factor: password, MFA response, passkey | "I can't sign in", lockouts, MFA prompts |
| Non-interactive user sign-ins | A client signs in on behalf of the user without a prompt, for example with a refresh token [6] | Outlook or Teams keeps disconnecting, token revoked after a password change |
| Service principal sign-ins | An app signs in as itself with a secret or certificate | A script or integration stopped working |
| Managed identity sign-ins | Azure resources sign in with a managed identity | An Azure function can't reach Key Vault or Graph |

The legacy view "only includes interactive user sign-ins" [1]. If someone on your team still uses old screenshots or runbooks, they may never look at the other three tabs. Microsoft also lists agent activity logs as a new log type for AI agent identities [1]; workload and agent identities are covered in [unit 13](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/).

Non-interactive sign-ins need special care. They are "performed by a client app or OS components on behalf of a user" and the user "perceives these sign-ins as happening in the background" [6]. Examples are a client using a refresh token to get an access token, or single sign-on on an Entra joined PC [6]. To keep the volume readable, Entra groups identical events into one row when application, user, IP address, status and resource ID match [6]. A row with "# sign-ins" of 400 is one problem repeated, not 400 problems. Two more details from Microsoft's page [6]:

- For confidential clients, the IP address in a non-interactive event "doesn't match the actual source IP" of the refresh request; it shows the IP of the original token issuance.
- Since April 11, 2025, new sign-ins that obtain a refresh token with FIDO2 keys are logged in the non-interactive log.

### Who, how and what

Microsoft suggests you investigate every sign-in with three questions [2]:

- **Who:** user, username, user ID, sign-in identifier, user type.
- **How:** authentication requirement, client app, client credential type, continuous access evaluation.
- **What:** application, application ID, resource, resource ID, resource tenant ID.

This prevents the most common triage error: the right user in the wrong app. "Can't open SharePoint" may be a failure in the Teams client or the OneDrive sync client.

### The identifiers you must collect

Three IDs connect a user's error screen to a log entry [2]:

| Identifier | What it is | Use |
|---|---|---|
| Correlation ID | Groups sign-ins from the same sign-in session; set from client parameters, so Entra "can't guarantee its accuracy" | Find all events of one attempt |
| Request ID | Corresponds to an issued token | Find the exact event; Microsoft support asks for it |
| Unique token identifier | Identifies the token passed during sign-in | Correlate the sign-in with a token request |

Teach your help desk one rule: when a user sees an error page, they select **More details** and send a screenshot. That page shows the troubleshooting information "helpful when searching the Microsoft Entra sign-in events for the specific failure event" [11].

### The tabs in an event

An event opens with the tabs **Basic info** (identifiers, error code, failure reason, diagnostic link), **Location**, **Device info** (browser, OS, compliant or hybrid joined), **Authentication details** (methods used and whether each step succeeded), **Conditional Access** (Success, Failure, Not Applied or Disabled per policy) and **Report-only** [2].

Two interpretation traps [2]. First, the time shown is "localized to the time zone for the person signed into the Microsoft Entra admin center, not the user who attempted the sign-in". Second, IP-based location is "a best effort"; mobile networks and VPNs hand out addresses "often far from where the client device is used". A sign-in "from Amsterdam" is not proof of travel.

The **Authentication details** tab can also show incomplete data at first. Microsoft names "satisfied by claim in the token" shown incorrectly and a missing **Primary authentication** row as known examples until aggregation finishes [2]. If something looks odd in a fresh event, wait and reload before you draw conclusions.

## The five-step triage workflow

This is our recommended order. It is built on Microsoft's troubleshooting steps [3] and moves from cheap to expensive.

### Step 1: Collect the facts from the user

Ask for four things: the exact error text or code (often "AADSTS" plus digits), the app and device, the approximate time with time zone, and the **More details** screenshot with correlation ID and request ID. Users can also check their own history at mysignins.microsoft.com [3], which helps when they are not sure which attempt failed.

### Step 2: Find the event

Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least Reports Reader and browse to **Entra ID > Monitoring & health > Sign-in logs** [3]. Then:

1. Set the date range to cover the reported time.
2. Filter by **Username** or **Application**.
3. Set **Status** to **Failure** [3].
4. Check both the **User sign-ins (interactive)** and **User sign-ins (non-interactive)** tabs.
5. If the request ID or correlation ID is known, add it as a filter.

Add error code, failure reason, client app and Conditional Access status to the columns; there are "over 30 column options" [12].

### Step 3: Read the failure reason and error code

On the **Basic info** tab, read **Failure reason** and **Additional details**. Microsoft notes that the additional details often "tells you how to resolve the issue" [3]. For example, the failure reason "Authentication failed during the strong authentication request" says little, but the additional details say the user did not complete the MFA prompt [3]. Then look up the error code in the next section, in the [error code lookup tool](https://login.microsoftonline.com/error) or in the AADSTS reference [3][5].

### Step 4: Check the layer the code points to

- **Credentials or lockout:** look at the number and source of failed attempts.
- **MFA:** open **Authentication details** to see which method was offered and where it stopped.
- **Conditional Access:** open the **Conditional Access** tab, find the policy with result **Failure**, and select the ellipsis to see why it applied [11]. Policy design is the topic of [unit 8](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).
- **App configuration:** compare the app's settings in **Enterprise apps** with what the error says (reply URL, identifier, assignment).

### Step 5: Use a diagnostic tool, then fix and confirm

If the cause is still unclear, launch the sign-in diagnostic or **Investigate with Copilot** from the event (both below). After the fix, confirm a **Success** event for the same app and client, and note both request IDs in the ticket.

## AADSTS error codes you will see most

Microsoft's reference lists hundreds of codes [5]. In practice a small set covers most tickets. The table groups them by the layer that failed. Descriptions are shortened from the reference [5] and the troubleshooting page [3].

| Layer | Code | Name or meaning | Typical next step |
|---|---|---|---|
| Credentials | 50126 | InvalidUserNameOrPassword: invalid username or password | Expected in small numbers; check for an app that caches an old password |
| Credentials | 50034 | UserAccountNotFound: account not in the directory or mistyped | Check the UPN and the tenant the app sends the user to |
| Account | 50053 | Account locked after too many attempts, or sign-in from a malicious IP blocked | Check smart lockout source IPs and Identity Protection |
| Account | 50057 | UserDisabled: account disabled | Check whether disabling was intended (leaver process, sync) |
| Password | 50055 / 50144 | Password expired (cloud / on-premises Active Directory) | Reset via SSPR or admin |
| Password | 50133 / 50173 | Session or grant revoked after password change or reset | User signs in again; expected after a reset |
| MFA | 500121 | User didn't complete the MFA prompt | Often unfinished MFA registration; guide the user |
| MFA | 50074 / 50076 | Strong authentication required / not passed | Normal interrupt; check the method offered |
| MFA | 50072 / 50079 | User must enroll for MFA | Registration campaign or Temporary Access Pass |
| Conditional Access | 53003 | BlockedByConditionalAccess | Read the Conditional Access tab |
| Conditional Access | 53000 / 53001 | Device not compliant / not domain joined | Check Intune compliance or join state |
| Conditional Access | 53002 | App isn't an approved app | User needs an approved client app |
| Conditional Access | 70043 | Refresh token expired due to sign-in frequency | Expected when a sign-in frequency control applies |
| App configuration | 50011 | InvalidReplyTo: reply address missing or doesn't match | Fix the reply URL in the app registration or SAML settings |
| App configuration | 700016 | Application not found in the tenant | Wrong identifier or app not added or consented |
| App configuration | 50105 | User isn't assigned to the app | Assign the user or group, or review **Assignment required** |
| App configuration | 65001 | No consent for the application | Consent flow; see [unit 11 on OAuth and consent](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/) |
| App credentials | 7000215 / 7000222 | Invalid client secret / client secret expired | Rotate the secret, prefer certificates |
| Token lifecycle | 700082 | Refresh token expired due to inactivity | Expected; user signs in again |

Three codes are not errors at all. 50140 is the "Keep me signed in" interrupt and "an expected part of the sign in flow" [5]. 50058 means the user "is authenticated but not yet signed in"; the user field may show a GUID because sign-in never completed [3]. 90025 means an internal service hit its retry allowance and "is usually resolved automatically" [3]. Filter these out of dashboards, or they will drown real failures.

### Lockouts: read the pattern, not the code

For 50053, the question is whether the attempts come from the user or from an attacker. Smart lockout locks an account after 10 failed attempts in Azure Public tenants, with a lockout period of one minute at first and longer after further failures [10]. It "tracks the last three bad password hashes", so the same wrong password repeated does not increase the counter [10]. That matters for an old phone that retries a stale password: it causes fewer lockouts than you might expect, but it still fills the log with 50126 events.

The sign-in diagnostic shows the apps, number of attempts, device, operating system and IP address for lockouts and invalid passwords, which helps decide "if the user entered incorrect credentials or if the application cached an old password and is resubmitting it" [4]. In hybrid tenants, the Entra lockout threshold must be lower than the Active Directory lockout threshold, and the Entra lockout duration longer, or on-premises lockouts will happen first [10]. Password spray and risk detections belong to [unit 14 on ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/).

## The sign-in diagnostic

The sign-in diagnostic analyzes "data from sign-in events and flagged sign-ins", displays "what happened" and gives "recommendations to resolve problems" [4]. You can start it in three ways [4]:

| Entry point | Path | Least privileged role |
|---|---|---|
| From a sign-in event | **Sign-in logs** > event > **Launch the Sign-in diagnostic** | Reports Reader (plus the role below) |
| From Diagnose and solve problems | **Diagnose & solve problems** > **Sign-in Diagnostic** tile > **Troubleshoot** | Billing Administrator; the walkthrough uses Global Reader |
| From a support request | During a sign-in or MFA support request | Billing Administrator |

The search form takes user, application, correlation ID or request ID, and a date and time; it finds events "within 48 hours" of that time [4]. Results show an authentication summary and diagnostic results for scenarios such as MFA from Conditional Access, MFA from per-user settings, MFA proof-up not finished, incorrect credentials, locked accounts, enterprise app configuration and security defaults [4].

One scenario is easy to overlook: the diagnostic also covers **successful** sign-ins that should have been interrupted [4]. Use it when an auditor asks why a user got in without MFA.

**Flagged sign-ins** help with intermittent problems: the user enables flagging, reproduces the problem, and you review the flagged events in the diagnostic [4].

## Copilot in Microsoft Entra for sign-in errors

There are two Copilot experiences that matter for this unit, and they have different licensing.

### Investigate with Copilot (single event)

On a failed sign-in event, the **Activity Details** pane shows an **Investigate with Copilot** button. Microsoft calls it a Copilot skill "that provides an AI-enhanced diagnostic for failed and interrupted sign-ins" [4]. It returns a summary of why the sign-in failed, the root cause and recommended remediation steps [4]. As of December 2026 it is in preview, runs side by side with the classic diagnostic, and "doesn't consume Security Copilot compute units (SCUs)". Microsoft also states: "You can use this skill without a Security Copilot license" [4].

### Copilot chat in the admin center

The broader experience is Security Copilot in Microsoft Entra. **Copilot chat** sits in the left navigation of the admin center and needs at least Security Reader [13]. It can draw on users, groups, sign-in logs, audit logs and more, and offers agents such as the Conditional Access Optimization Agent [13]. Example prompts from Microsoft include "List the recent risky sign-ins" for a user and a table of a user's sign-in logs for the past 48 hours [13]. Microsoft also warns that "AI-generated content might be incorrect" [13].

Licensing, as of December 2026: Security Copilot is included for Microsoft 365 E5 and E7 customers with 400 Security Compute Units per month per 1,000 paid user licenses, capped at 10,000 per month. Allocations reset monthly and do not roll over [14]. Microsoft started the rollout on November 18, 2025 and continues it for all eligible tenants [14]. Without E5 or E7, Security Copilot uses the existing pricing [14].

### What the video gets right, and what to check

The video's study numbers are real but dated. Admins using Copilot finished sign-in troubleshooting tasks 46% faster and were 46.8% more accurate; 95% said it improved their work and 96.7% wanted to keep using it. Microsoft published these figures in November 2024, when Security Copilot in Entra entered public preview [15]. A related Microsoft randomized controlled trial across three IT admin scenarios reported smaller overall gains: 34.53% more accurate and 29.79% faster [16]. Read the numbers as "clearly helpful for routine triage", not as a promise for your tenant.

The video also says all Copilot prompts and answers land in the standard Entra audit log. Microsoft's documentation says otherwise: Security Copilot activity is audited in the Microsoft Purview unified audit log, and prompt and response content is only available through Purview DSPM for AI, both of which must be enabled first [19].

**Our rule of thumb:** use Copilot to get to a hypothesis fast, then confirm it in the event itself. The log entry, not the chat answer, goes into the ticket.

## KQL and Log Analytics for patterns

For patterns across users you need Log Analytics. Prerequisites are an Entra ID P1 or P2 license, a Log Analytics workspace and diagnostic settings that send the logs there [8]. Reading needs Reports Reader, Security Reader or Global Reader; creating diagnostic settings needs Security Administrator, plus the matching Azure Monitor roles [8]. In the admin center the query window is at **Entra ID > Monitoring & health > Log Analytics** [8].

The **SigninLogs** table includes `ResultType` (the error code, where 0 means success), `ResultDescription`, `UserPrincipalName`, `AppDisplayName`, `ConditionalAccessStatus`, `IPAddress`, `CorrelationId` and `IsInteractive` [17]. A starting query of ours for the top failures of the last day:

```kusto
SigninLogs
| where TimeGenerated > ago(1d)
| where ResultType != "0"
| summarize Failures = count(), Users = dcount(UserPrincipalName)
    by ResultType, ResultDescription, AppDisplayName
| sort by Failures desc
```

Swap `AppDisplayName` for `IPAddress` to spot spray sources, or filter `ConditionalAccessStatus == "failure"` after a policy change. One detail from Microsoft: `TimeGenerated` is when Log Analytics ingested the event, `CreatedDateTime` is when the sign-in was processed, and they differ [2]. Use `CreatedDateTime` when you match a user's reported time. Also note that one MFA sign-in can appear as several rows in Azure Monitor with the same `correlationId`, while the portal shows one line [2].

If you use a SIEM other than Microsoft Sentinel, stream the logs to an event hub instead [9].

## Log retention: plan before you need it

Many investigations fail because the data is gone. Microsoft's retention table, as of December 2026 [7]:

| Data | Entra ID Free | Entra ID P1 | Entra ID P2 |
|---|---|---|---|
| Sign-in logs | 7 days | 30 days | 30 days |
| Audit logs | 7 days | 30 days | 30 days |
| Risky sign-ins | 7 days | 30 days | 90 days |
| MFA usage | 30 days | 30 days | 30 days |

Two rules from the same page [7]. Upgrading is not retroactive: after moving from Free to P1 you see at most the last seven days. And to keep data longer you route it with Azure Monitor to a storage account or analytics tool. Organizations with Microsoft 365 E5, Office 365 E5, Microsoft Purview Suite or the E5 eDiscovery and Audit add-on can also keep Entra audit logs longer with Purview Audit (Premium) [7]. For sign-in troubleshooting at scale, we recommend a Log Analytics workspace with at least 90 days of sign-in data.

## Worked example 1: "Outlook keeps asking me to sign in"

**Situation.** On Monday morning, a sales manager reports that Outlook on her laptop asks her to sign in again and again. She changed her password on Friday.

**Triage.**

1. The interactive log shows a **Success** event each time she answers the prompt. No error.
2. The non-interactive tab shows one aggregated row with 312 sign-ins from the same laptop and Office client, status **Failure**, error 50173: the grant was revoked because the password changed [5][6]. That error is expected once after a reset. Here it repeats after every successful interactive sign-in.
3. The client keeps retrying with a stale cached credential.

**Fix.** The help desk signs her out of all Office apps, removes the stored Office credentials on the laptop, and lets her sign in once. The failures stop within the hour.

**Lesson.** The interactive log looked clean. The problem was only visible in the non-interactive log, as one repeated problem, not 312.

## Worked example 2: a new SaaS app fails for everyone

**Situation.** The HR team enables SAML SSO for a new survey tool. The project lead tests it successfully. On rollout day every employee gets an error.

**Triage.**

1. The sign-in logs for the app show error 50105: the signed-in user isn't assigned to a role for the app [5].
2. In **Enterprise apps > [app] > Properties**, **Assignment required** is **Yes**, and only the project lead was assigned.
3. Why did the test work? The project lead tested with a Global Administrator account. Microsoft notes that "users with a Global Administrator role can sign in to applications, regardless of the assignment required settings" [18].

**Fix.** Assign the HR security group to the app. Test with a normal user account next time.

**Lesson.** Error codes in the 50xxx and 700xxx range often point to app configuration, not to the user. SAML settings themselves are the topic of the [next unit](https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/).

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Only checking the interactive tab | Token and client problems stay invisible | Check non-interactive and service principal sign-ins too [1][6] |
| Matching on the wrong time zone | The event "doesn't exist" | Times are in the admin's time zone [2]; use the correlation ID |
| Trusting IP location as fact | False alarms about "travel" | Treat location as best effort [2] |
| Testing apps with a Global Administrator | Assignment errors appear only at rollout | Test with a normal, assigned user [18] |
| Treating every 50126 as an attack | Alert fatigue | Look at volume, source and pattern; some failures are normal [5] |
| No log export | Last month's incident can't be investigated | Log Analytics or storage before the incident [7][8] |

## Limits and licensing (as of December 2026)

- Sign-in logs exist on every Entra ID edition; retention is in the table above [7]. Log Analytics needs P1 or P2 plus Azure workspace costs [8].
- The sign-in diagnostic searches within 48 hours of the time you enter [4].
- Investigate with Copilot is preview and free of SCUs [4]; Copilot chat and agents use Security Copilot capacity [14].

## FAQ

### How do I find out why a user can't sign in to Microsoft 365?

Open **Entra ID > Monitoring & health > Sign-in logs** as at least Reports Reader, filter by the user and **Status: Failure**, and open the event. The **Basic info** tab shows the error code, failure reason and additional details [3]. Check the non-interactive tab as well [1].

### What does AADSTS50126 mean?

Invalid username or password. Microsoft says you should "expect to see some number of these errors" because users make mistakes [5]. Many 50126 errors from one device usually mean an app with a cached old password; many from unknown IPs can mean password spraying.

### What is the difference between interactive and non-interactive sign-ins?

In an interactive sign-in the user provides a factor such as a password or MFA response. A non-interactive sign-in is done by a client on the user's behalf, for example with a refresh token, and the user doesn't see it [6]. Non-interactive events are grouped when app, user, IP, status and resource match [6].

### How long are Entra sign-in logs kept?

Seven days with Entra ID Free and 30 days with P1 or P2, as of December 2026 [7]. Route them to Log Analytics or a storage account to keep them longer [7][8].

### Do I need a Security Copilot license to troubleshoot sign-ins with Copilot?

Not for **Investigate with Copilot** on a single failed event: Microsoft says it uses no SCUs and needs no Security Copilot license (preview, as of December 2026) [4]. Copilot chat and agents use Security Copilot capacity, which Microsoft 365 E5 and E7 include [14].

### Which role do I need to read sign-in logs?

Reports Reader is the least privileged role for the activity logs [3]. The sign-in diagnostic from Diagnose and solve problems needs Billing Administrator as a minimum, and from the sign-in logs Reports Reader as well [4].

## Conclusion and next steps

Sign-in troubleshooting is a method, not a guess. Collect the code, correlation ID and time, find the event in the right tab, check the layer the code points to, and confirm every answer in the event itself.

Your next steps:

1. Give the help desk Reports Reader and a one-page triage guide based on the five steps above.
2. Add error code, failure reason and Conditional Access status to the default columns.
3. Try **Investigate with Copilot** on three failed events and compare the answer with your own reading.
4. Set up Log Analytics with at least 90 days of sign-in data, and save the top-failures query.
5. Filter expected interrupts (50140, 50058, 90025) out of your dashboards.

Continue with [unit 10 on SSO with SAML and OpenID Connect](https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/), where many app-side sign-in errors start. If MFA codes dominate your logs, revisit [unit 4 on why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/). For the Microsoft 365 admin view of Conditional Access tickets, see the [M365 Administration Professional unit on Conditional Access sign-in troubleshooting](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/). Glossary entries on m365.fm: [Microsoft Entra sign-in logs](https://www.m365.fm/entity/microsoft-entra-sign-in-logs/), [Conditional Access](https://www.m365.fm/entity/conditional-access/), [Microsoft Security Copilot](https://www.m365.fm/entity/microsoft-security-copilot/), [Log Analytics](https://www.m365.fm/entity/log-analytics/) and [KQL](https://www.m365.fm/entity/kql/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, identity, security and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages marked "via GitHub" were read from their source files in the MicrosoftDocs/entra-docs repository (main branch), which feed the Learn page at the URL given. "Last updated" dates as shown in the page metadata.

1. What are Microsoft Entra sign-in logs? (last updated November 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins (S, via GitHub)
2. Learn about the sign-in log activity details (last updated March 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-in-log-activity-details (S, via GitHub)
3. How to troubleshoot Microsoft Entra sign-in errors (last updated November 11, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-troubleshoot-sign-in-errors (S, via GitHub)
4. What is the Sign-in diagnostic in Microsoft Entra ID? (last updated April 2, 2026; includes "Investigate a sign-in log with Copilot (preview)"). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-use-sign-in-diagnostics (S, via GitHub)
5. Microsoft Entra authentication and authorization error codes (last updated February 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes (S, via GitHub)
6. What are non-interactive user sign-ins in Microsoft Entra? (last updated February 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-noninteractive-sign-ins (S, via GitHub)
7. Microsoft Entra data retention (last updated January 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention (S, via GitHub)
8. Analyze Microsoft Entra activity logs with Log Analytics (last updated February 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-analyze-activity-logs-log-analytics (S, via GitHub)
9. How to access activity logs in Microsoft Entra ID (last updated June 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-access-activity-logs (S, via GitHub)
10. Protect user accounts from attacks with Microsoft Entra smart lockout (last updated June 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout (S, via GitHub)
11. Troubleshooting sign-in problems with Conditional Access (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/troubleshoot-conditional-access (S, via GitHub)
12. Customize and filter the Microsoft Entra activity logs (last updated November 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-customize-filter-logs (S, via GitHub)
13. Security Copilot in Microsoft Entra (last updated April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/security-copilot/security-copilot-in-entra (S, via GitHub)
14. Security Copilot inclusion in Microsoft 365 E5 and E7 (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion (S)
15. Security Copilot is now embedded in Microsoft Entra (November 19, 2024, updated March 13, 2025). Microsoft Tech Community, Microsoft Entra blog. https://techcommunity.microsoft.com/blog/identity/security-copilot-is-now-embedded-in-microsoft-entra/4289387 (S)
16. Randomized Controlled Trials for Security Copilot for IT Administrators (November 2024). arXiv:2411.01067. https://arxiv.org/abs/2411.01067 (S)
17. SigninLogs table reference (last updated August 27, 2026). Microsoft Learn, Azure Monitor. https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/signinlogs (S)
18. Properties of an enterprise application (Assignment required; last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/application-properties (S, via GitHub)
19. Access the Security Copilot audit log (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/security/audit-log (S)

Competitor pages seen in search results for the competitive analysis (not all cited): Microsoft Learn troubleshooting, activity details and sign-in diagnostic pages; Microsoft Support "Sorry, but we're having trouble signing you in".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 9 "Sign-in troubleshooting" (sign-in logs, error codes and Copilot in Entra). Video: Kpmzy47XNCk "Microsoft Entra ID Copilot: Troubleshooting Sign-In Errors with AI" (14:46; English summary and German transcript read). Study figures in the video (46% faster, 46.8% more accurate, 95%, 96.7%) confirmed by [15] and dated to November 2024; the video's statement that all Copilot prompts and answers are logged in the standard Entra audit log is contradicted by [19] (Purview unified audit log and DSPM for AI) and corrected in the text.
- Boundaries: Conditional Access policy design, report-only and What If are unit 8; SAML and OIDC configuration is unit 10; consent errors are unit 11; risk detections are unit 14; workload identity sign-ins are unit 13. The M365 Administration Professional article `conditional-access-sign-in-troubleshooting` covers the Conditional Access ticket flow, so this article stays on the general log method and non-CA error codes.
- Our recommendations, not from a source: the five-step order, the 90-day Log Analytics retention advice, the KQL query (columns verified in [17]), filtering expected interrupts from dashboards, both worked examples (illustrative).
- Volatile: Copilot investigation preview status and SCU rule [4], Security Copilot inclusion terms [14], retention table [7]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of Kpmzy47XNCk and 18 sources opened today. Entra pages read from MicrosoftDocs/entra-docs source files on raw.githubusercontent.com (learn.microsoft.com blocks curl); Security Copilot inclusion, SigninLogs table, Tech Community post and arXiv abstract opened with WebFetch.
- No pre-written source article existed for this course.
- Internal links: course page (3x), units 4, 8, 10, 11, 13, 14 (slugs from `artikel-slugs.txt`); M365 Administration Professional unit `conditional-access-sign-in-troubleshooting` (in `data/courses.json`); entities microsoft-entra-sign-in-logs, conditional-access, microsoft-security-copilot, log-analytics, kql, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,561.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against current sources (entra-docs main branch, Learn via WebFetch): sign-in log path and Reports Reader role, four log types and agent logs, non-interactive details (April 11, 2025 FIDO2 change), all 19 AADSTS codes in the table, smart lockout (10 attempts, three hashes), retention table, sign-in diagnostic, Investigate with Copilot (still preview, no SCUs, no Security Copilot license needed), Copilot chat role, Security Copilot inclusion for E5/E7 (400 SCUs per 1,000 licenses, 10,000 cap, rollout from November 18, 2025), Global Administrator assignment bypass.
- Corrected: the video's claim that Copilot prompts and answers land in the Entra audit log. Microsoft documents Security Copilot auditing in the Purview unified audit log, with prompt and response content only via Purview DSPM for AI; added source [19].
- Word count (`wc -w`, H1 to end of conclusion): 4,579.

### Round B: critic/SEO/expert 2026-12-08

- Search intent, short answer before the first H2, keyword placement, meta title (59) and description (146), FAQ (6), course page links and prev/next links (units 8 and 10) checked; no changes needed there.
- Expert fix: worked example 1 was internally inconsistent (a tablet's failures cannot cause prompts on the laptop) and used Exchange ActiveSync with a stored password, which Exchange Online no longer accepts with basic authentication. Rewritten as a coherent non-interactive 50173 loop from a stale cached credential on the same laptop.
- Removed the editorial bullet about the age of Microsoft's troubleshooting page from "Limits" to stay under 4,600 words.
- Overlap: no repetition of units 8, 10 or the M365 Administration Professional Conditional Access article found.
- Word count (`wc -w`, H1 to end of conclusion): 4,569. No exam codes, no certification names, no em dashes, no YouTube links.
