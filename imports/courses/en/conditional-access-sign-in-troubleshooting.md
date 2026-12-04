# SEO metadata

| Field | Value |
|---|---|
| Meta title | Troubleshoot Conditional Access Sign-Ins: Logs and Fixes (56 characters) |
| Meta description | Find which Conditional Access policy blocked a sign-in, fix AADSTS errors, roll out baseline policies in report-only mode and plan VPN split tunneling. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/` |
| Main keyword | troubleshoot Conditional Access sign-in |
| Search intent | Practical: "A user is blocked or prompted unexpectedly. How do I find the policy, fix it, and roll out Conditional Access so this happens less?" Audience: Microsoft 365 and Entra admins, help desk leads, MSP engineers |
| Secondary keywords | AADSTS53003 blocked by Conditional Access, Conditional Access report-only mode, Conditional Access What If tool, Conditional Access templates, emergency access accounts, security defaults vs Conditional Access, Copilot in Microsoft Entra sign-in logs, VPN split tunneling Microsoft 365 |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,292 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Conditional Access sign-in troubleshooting blocked by conditional access AADSTS53003 sign-in logs". Page one is dominated by Microsoft Learn's troubleshooting article in several locales, followed by Microsoft Q&A threads and Tech Community discussions.

| Page | Approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Troubleshooting sign-in problems with Conditional Access" (updated March 24, 2026) | 1,200 | official path, error code table, audience reporting, lockout advice | no rollout plan, no link to report-only results, no help desk script |
| Microsoft Q&A "AADSTS53003 access has been blocked" threads | 300 to 800 | real user situations | one case at a time, often "check your policies" without method; some advice outdated |
| learn.microsoft.com "Conditional Access report-only mode" | 1,400 | result values, policy impact, workbook | does not connect report-only results to troubleshooting live failures |
| Tech Community discussions on SharePoint and Teams access | short | shows the multi-resource problem | no structured fix |

**Gaps this article fills:** The ranking pages explain either how to read a failed sign-in or how to build a policy, never both. This article gives one workflow from the user's error screen to the fix, an error code table with typical causes, a rollout that prevents most tickets (security defaults decision, eight baseline templates, report-only, emergency accounts), what Copilot in Microsoft Entra adds today, and when VPN routing breaks location-based policies. Graph permissions for admin scripts are left to the unit 3 article; device compliance and app protection are left to unit 5.

---

# Troubleshoot Conditional Access Sign-Ins: From Error to Fix

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To troubleshoot a Conditional Access sign-in, get the error details from the user, open **Entra ID > Monitoring & health > Sign-in logs** in the Microsoft Entra admin center as at least Reports Reader, find the event and read its **Conditional Access** tab [1]. It lists the policy that interrupted the sign-in and which condition or control failed. Confirm the fix with the What If tool [2], and roll out new policies in report-only mode first so fewer sign-ins break at all [3].

> **Key takeaways**
> - Conditional Access evaluates signals such as user, location, device, app and risk "after first-factor authentication is completed" [4]. A password that works says nothing about whether access will be granted.
> - The sign-in log's **Conditional Access** tab names the policy that blocked the user. Most tickets end there [1].
> - One sign-in requests several resources. A policy on SharePoint can block a Teams sign-in [1].
> - Report-only mode evaluates a policy without enforcing it. Results such as "Report-only: Failure" show who would be blocked before anyone is [3].
> - Keep at least two emergency access accounts, excluded from blocking policies and checked at least every 90 days [5].
> - Conditional Access needs Microsoft Entra ID P1; sign-in risk and user risk policies need P2 [4] (as of December 2026).

> **About this unit:** This is unit 4 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to find out why a sign-in was blocked and how to roll out Conditional Access without locking people out. The previous unit covers [Microsoft Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/). The next unit covers [Intune app protection policies](https://www.m365.fm/learn/course/m365-administration-professional/intune-app-protection-policies/).

## How Conditional Access decides a sign-in

Microsoft describes Conditional Access as its "Zero Trust policy engine" that brings signals together to make decisions [4]. At its simplest, a policy is an if-then statement: "**if** a user wants to access a resource, **then** they must complete an action" [4].

The signals Microsoft lists [4]:

- user, group or agent (agent identities are in preview)
- IP location
- device platform or state, and device filters
- application, including agent resources
- real-time and calculated risk from Microsoft Entra ID Protection
- Microsoft Defender for Cloud Apps

The decision is either block, or grant with requirements such as MFA, an authentication strength, a compliant device, a hybrid joined device, an approved client app, an app protection policy, a password change or terms of use [4].

Two rules explain most surprises:

1. **All policies that apply are combined.** A sign-in has to satisfy every enforced policy in scope. One success does not cancel another policy's block [3].
2. **A policy applies only when all its conditions match.** "Conditional Access policies only apply when all conditions are satisfied or not configured" [1]. A policy that excludes iOS does not apply to an iPhone, even if every other condition fits.

The first video of this unit walks through these signals and the if-then model. Its "three baseline policies for day one" are MFA for everyone, blocking legacy authentication, and compliant devices for admins. That is a sensible minimum. Microsoft's current templates go further, as shown below.

## The troubleshooting workflow

When a user says "I can't sign in" or "I keep getting asked for MFA", follow the same sequence every time. It is Microsoft's own order [1], with a few habits added.

### Step 1: get the details from the user

On the error page, the user selects **More details**. That shows the error code, the time, a correlation ID and a request ID [1]. Ask for a screenshot of that panel. "It doesn't work" with no time stamp turns a five-minute check into an hour of searching.

### Step 2: find the event in the sign-in logs

Sign in to the Microsoft Entra admin center as at least **Reports Reader** and open **Entra ID > Monitoring & health > Sign-in logs** [1]. Useful filters [1]:

- **Correlation ID** for a specific event
- **Conditional Access** to show only failures
- **Username**, **Date** and **Resource**

If the user only says "this morning", filter by username and date, then look for status Failure or Interrupted.

### Step 3: read the Conditional Access tab

Open the event. The **Conditional Access** tab lists the policies that caused the interruption, and the **Troubleshooting and support** tab may state the reason, such as a non-compliant device [1]. Select a policy name to open its configuration.

For a policy that did or did not apply when you expected otherwise, open the **...** on that policy in the event. The left side shows what was collected at sign-in, the right side shows whether that satisfied the policy [1]. The first unmet condition is your answer.

The other tabs fill the gaps [1]:

| Tab | What to check |
|---|---|
| Basic info | app, resource, error code, **Troubleshoot Event** |
| Location | IP address and named location match |
| Device info | platform, compliant, joined type, browser |
| Authentication details | which methods were offered and used |
| Additional details | extra diagnostic data |

### Step 4: run the diagnostic or the What If tool

If the tabs are not enough, select **Basic info > Troubleshoot Event** for the sign-in diagnostic, or use the What If tool [1].

What If lives at **Microsoft Entra admin center > Entra ID > Conditional Access > Policies > What If** [2]. It simulates a sign-in for a user, an agent identity or a single tenant service principal and shows which policies apply, with their controls, and which do not, with "the first condition that wasn't satisfied" [2]. It evaluates enabled and report-only policies [2].

Know its limits [2]:

- Required inputs are identity, target resource, device platform and client app. Conditions you leave empty are not evaluated, so give it everything you know.
- For apps, enter the App ID. App groups such as **Office 365** or **Microsoft Admin Portals** "don't result in a match".
- Service dependencies are not tested. A What If for Teams does not consider a policy on Exchange Online.

### Step 5: fix the cause, not the symptom

The fast fix is to add the user to an exclusion group. That is rarely the right fix. Ask instead:

- Is the device really non-compliant? Then fix the device (unit 5).
- Is the user on an unsupported client? Then give them a supported app.
- Is the policy too broad? Then narrow it and document why.

If you exclude, record who, why, until when and who approved it.

### Step 6: escalate with the right ID

For a Microsoft support case, include "the request ID, time, and date from the sign-in event" [1].

## Error codes and what usually causes them

Microsoft documents these sign-in error codes for Conditional Access. They appear with an `AADSTS` prefix [1].

| Code | Error string [1] | Typical cause (field experience) | Where to look next (field experience) |
|---|---|---|---|
| AADSTS53000 | DeviceNotCompliant | device not enrolled, or failing a compliance policy | Intune device record, compliance policy result |
| AADSTS53001 | DeviceNotDomainJoined | policy requires hybrid joined device, device is not | device join state in Entra ID |
| AADSTS53002 | ApplicationUsedIsNotAnApprovedApp | native mail app or unsupported client | use Outlook mobile or another approved app |
| AADSTS53003 | BlockedByConditionalAccess | a block policy matched: location, platform, app or legacy auth | Conditional Access tab, Location tab |
| AADSTS53004 | ProofUpBlockedDueToRisk | user risk blocks MFA registration | remediate user risk in ID Protection first |
| AADSTS53009 | Application needs to enforce Intune protection policies | app does not support app protection | use an app that supports app protection policies |

The causes and next steps are our field experience. The code names come from Microsoft.

## The multi-resource trap

Many confusing tickets come from one fact. When a user signs in to Teams, they request access to several resources at once, and "Conditional Access policies apply across all these resources" [1]. The sign-in log shows the full list under **Audience** in the resource section [1].

So a policy that targets only SharePoint or Exchange can block a Teams sign-in, and the user reports "Teams is broken". Before you search the Teams policies, read the audience list.

Related: some apps depend on other resources. Microsoft gives the example of the Azure portal calling Azure Resource Manager. If a policy blocks the dependency, the app fails too [1]. Microsoft's advice is to combine the applications and resources in the policy [1].

## Prevent tickets: the rollout that works

Most sign-in tickets come from policies that went live untested. The fix is a calm rollout.

### Security defaults or Conditional Access

| | Security defaults | Conditional Access |
|---|---|---|
| License | none | Microsoft Entra ID P1 [4], included in Microsoft 365 Business Premium [4] |
| Settings | on or off | fully configurable |
| Fits | small tenants on the free tier [6] | any tenant with P1 or P2 |

Security defaults enforce MFA registration for all users, MFA for admins, MFA when necessary, blocking legacy authentication, blocking device code flow and MFA for privileged tools such as the Azure portal and Azure PowerShell [6]. Microsoft is direct: "If you're an organization with Microsoft Entra ID P1 or P2 licenses, security defaults are probably not right for you" [6].

You cannot run both. Organizations that replace security defaults with Conditional Access "must disable security defaults" [6]. The path is **Entra ID > Overview > Properties > Manage security defaults**, and it needs at least Conditional Access Administrator [6]. Prepare your replacement policies first and enable them immediately after you switch [6].

### The eight baseline templates

Microsoft's templates page lists a set of base policies it recommends for all organizations, deployed as a group [7]:

1. Require multifactor authentication for admins
2. Securing security info registration
3. Block legacy authentication
4. Require multifactor authentication for admins accessing Microsoft admin portals
5. Require multifactor authentication for all users
6. Require multifactor authentication for Azure management
7. Require compliant or Microsoft Entra hybrid joined device or multifactor authentication for all users
8. Require compliant device

Find them under **Entra ID > Conditional Access > Create new policy from templates** [7]. Each template is created in report-only mode [7]. Templates 7 and 8 depend on device enrollment and compliance, so enable them only after Intune is ready (unit 5). Policies on sign-in risk or user risk need Entra ID P2 [4].

One detail matters for lockout prevention: template policies that target users exclude only the admin who created them [7]. You have to add your emergency access accounts and service accounts as exclusions yourself [7]. Microsoft also notes that service principals are not blocked by user-scoped policies; use Conditional Access for workload identities for those [7].

### Report-only first, then enforce

In report-only mode, "the system evaluates policies in report-only mode but doesn't enforce them" [3]. Users are not prompted and not blocked. The results appear on the **Report-only** tab of each sign-in event [3]:

| Result | Meaning [3] |
|---|---|
| Report-only: Success | all conditions and controls satisfied |
| Report-only: Failure | conditions applied, but a control was not satisfied, such as a block or a non-compliant device |
| Report-only: User action required | the user would need to act, for example complete MFA |
| Report-only: Not applied | not all conditions were met, for example the user is excluded |

Use these to find who would break before they do:

- **Policy impact** (preview) shows the effect on interactive sign-ins over the past 24 hours, 7 days or 1 month and needs at least Security Reader [3].
- The **Conditional Access Insights and Reporting** workbook shows trends and needs Entra ID P1 plus a Log Analytics workspace that receives sign-in logs [3].

One warning from Microsoft: report-only policies that require a compliant device can prompt macOS, iOS and Android users to select a certificate, repeatedly. Exclude those platforms from report-only device compliance policies [3]. Also, policies with the **User Actions** scope cannot be fully evaluated in report-only mode [3].

**Rollout plan:**

1. Create the emergency access accounts.
2. Create each template in report-only mode and add exclusions.
3. Watch results for one to two weeks. Filter for "Report-only: Failure" and look for service accounts, shared devices, old apps and legacy protocols.
4. Fix the cause or exclude with a reason, an owner and an end date.
5. Switch one policy at a time to **On**, outside business-critical hours, with the help desk informed.
6. Watch the sign-in logs for the first days after each switch.

### Emergency access accounts

A wrong policy can lock out every admin. Microsoft's guidance [5]:

- "Create two or more emergency access accounts."
- Make them cloud-only on the `*.onmicrosoft.com` domain, not federated or synchronized.
- Use passkeys (FIDO2), or certificate-based authentication if you already run a PKI, and use a different method from your normal admin accounts. These methods "satisfy the mandatory multifactor authentication requirements" [5].
- "Exclude emergency access accounts from Conditional Access policies that block or restrict sign-in." Report-only policies do not need the exclusion [5].
- Make the Global Administrator assignment active permanent in Privileged Identity Management, not eligible [5].
- "Configure alerts for every use of an emergency access account" [5].
- "Validate account functionality at least every 90 days", and after staff or subscription changes [5].

If you are locked out anyway, another admin who is not blocked can disable the policy. If no one can, open a support request [1].

### Mandatory MFA from Microsoft

Independent of your own policies, Microsoft requires MFA for create, read, update and delete operations in the Azure portal, Microsoft Entra admin center and Intune admin center since October 2024, and in the Microsoft 365 admin center since a gradual start in February 2025 [8]. From October 1, 2025, enforcement began gradually for create, update and delete operations through Azure CLI, Azure PowerShell, the Azure mobile app, infrastructure-as-code tools and Azure REST endpoints. Tenants could postpone this phase until July 1, 2026 [8]. If an admin reports a new MFA prompt in Azure PowerShell with no new policy in your tenant, this is the likely reason.

## Copilot in Microsoft Entra: faster log reading

The second video of this unit shows Copilot in Microsoft Entra answering sign-in questions in plain language. Microsoft documents Security Copilot in Entra as able to work with "Microsoft Entra users, groups, sign-in logs, audit logs, and more" and to "help you find gaps in access policies" and "troubleshoot faster" [9]. Example prompts from Microsoft include "Can you give me sign-in logs for [user] for the past 48 hours? Put this information in a table format" and "List the recent risky sign-ins for [user]" [9]. Agents such as the Conditional Access Optimization Agent are available in the agent chat [9].

Prerequisites [9]: at least Security Reader to use Copilot chat in the Entra admin center, and a Security Copilot setup with the Microsoft Entra plugin turned on. The Optimization Agent needs Entra ID P1 and security compute units [4].

On licensing, Microsoft announced in late 2025 that Security Copilot comes to Microsoft 365 E5 customers [10]. Microsoft's inclusion page says all Microsoft 365 E5 and E7 customers are eligible, with 400 security compute units per month for every 1,000 paid user licenses, up to 10,000 per month, and that the rollout started on November 18, 2025 and continues in phases [12]. Eligible tenants are notified in the Microsoft 365 admin center and activated without Azure setup [12]. As of December 2026, check the admin center to see whether your tenant is already activated.

Three points to keep it honest:

- The video quotes study results on speed gains. Treat those as Microsoft's context, not as a promise for your team.
- Microsoft warns that "AI-generated content might be incorrect" [9]. Check the log yourself before you change a policy.
- Copilot speeds up reading. You still need to know what the Conditional Access tab means to judge its answer.

## Do you still need a VPN for Microsoft 365?

The third video asks whether a work VPN still makes sense for Microsoft 365. Large parts of it explain consumer VPNs. For admins, the part that matters is Microsoft's own network guidance.

Sending all Microsoft 365 traffic through a corporate VPN often slows Teams and SharePoint. Microsoft recommends a "forced tunnel with a few trusted exceptions" [11]. The exceptions are the endpoints in the **Optimize** category. They are Microsoft-owned, have dedicated published IP addresses, change rarely, include latency-sensitive Teams media, and make up about 70 to 80% of Microsoft 365 traffic volume [11]. You route those directly to the internet and keep the VPN for internal systems.

Microsoft publishes the ranges through the web service at `endpoints.office.com`. Its own example retrieves the Optimize IP ranges [11]:

```powershell
(Invoke-RestMethod -Uri ("https://endpoints.office.com/endpoints/WorldWide?clientrequestid=" + ([GUID]::NewGuid()).Guid)) |
  Where-Object { $_.category -eq "Optimize" -and $_.ips } |
  Select-Object -Unique -ExpandProperty ips
```

Microsoft links vendor guides for common VPN clients and recommends testing Teams before and after with the Teams network assessment tool [11]. Users in China have separate guidance [11].

Microsoft argues that with a similar or better security model at other layers, you do not need to secure all traffic at the corporate exit [11]. Conditional Access is that layer for identity: it checks the user, device and risk at every sign-in, wherever the packets travel.

**The trap for this unit:** many tenants use the VPN egress IP as a trusted named location in Conditional Access, for example to skip MFA "inside the network". After the split, Optimize traffic no longer comes from that IP. Users suddenly get MFA prompts or blocks for Exchange, SharePoint and Teams, and the sign-in log's **Location** tab shows their home IP. Microsoft's split tunnel article does not cover this interaction [11], so review your location conditions before you change routing. Better still, replace "trusted network" exceptions with device-based conditions.

## Worked example 1: "Teams is blocked on my phone"

**Situation:** A sales user cannot sign in to Teams on a new Android phone. The error shows AADSTS53003.

**Steps:**

1. The user sends a screenshot of **More details** with time and correlation ID.
2. The admin filters the sign-in logs by correlation ID [1]. The Conditional Access tab shows the policy "Block unmanaged mobile access to SharePoint" as Failure.
3. The admin is puzzled: the policy targets SharePoint, not Teams. The **Audience** list shows that the Teams sign-in also requested SharePoint [1].
4. The Device info tab shows the phone is not enrolled and the client is not an approved app.
5. Fix: the user installs the Company Portal and enrolls, or, for a personal device, the organization offers app protection instead of enrollment (unit 5). No exclusion needed.
6. The admin confirms with What If for that user, Android, the Teams app ID and the SharePoint app ID [2].

## Worked example 2: switching from security defaults

**Situation:** A 120-person company has Microsoft 365 Business Premium and still runs security defaults.

**Steps:**

1. Create two emergency access accounts with FIDO2 keys and an alert on every sign-in [5].
2. Create the first six baseline templates in report-only mode [7]. Add exclusions for the emergency accounts and the Entra Connect sync account [7].
3. Note: with security defaults still on, users are already protected. Report-only shows what the new policies would do.
4. After one week, "Report-only: Failure" on "Block legacy authentication" shows a multifunction printer that sends mail with basic SMTP auth. The team moves it to a supported method before enforcement.
5. On a Monday evening, disable security defaults [6] and switch the six policies to **On** immediately.
6. Device templates 7 and 8 follow after Intune enrollment reaches all laptops.

**Result:** No lockout, two help desk tickets in the first week. The numbers are illustrative.

## Common mistakes

| Mistake | Consequence | Better |
|---|---|---|
| Enabling a policy without report-only | sudden mass lockout | report-only for one to two weeks [3] |
| "Block access" or "Require compliant device" for all users and all resources | locks out the organization, Microsoft warns against it [1] | narrow scope, test with What If |
| No emergency access accounts, or excluded but never tested | no way back after a mistake | two accounts, validated every 90 days [5] |
| Adding users to exclusion groups to close tickets | permanent holes nobody remembers | fix the cause; time-limited, documented exclusions |
| Searching Teams policies for a Teams block | the blocking policy targets another resource | read the Audience list [1] |
| What If with only user and app | conditions not supplied are not evaluated [2] | enter platform, client app, location and risk too |
| VPN egress IP as trusted location, then split tunnel | MFA prompts or blocks everywhere | review named locations before routing changes |

## Limits and licensing (as of December 2026)

- Conditional Access requires Microsoft Entra ID P1. Microsoft 365 Business Premium includes it [4].
- Sign-in risk and user risk policies require Entra ID Protection, a P2 feature [4].
- Security defaults are free and cannot run alongside your own Conditional Access policies [6].
- Reading sign-in logs needs at least Reports Reader [1]. Policy impact needs at least Security Reader [3]. Disabling security defaults needs at least Conditional Access Administrator [6].
- The Insights and Reporting workbook needs P1 and a Log Analytics workspace [3], which has its own Azure costs.
- Copilot in Microsoft Entra needs Security Copilot and at least Security Reader [9]. Microsoft 365 E5 and E7 include a monthly allocation of security compute units, rolled out in phases [12]; check whether your tenant is activated.
- What If does not test service dependencies [2]. Report-only cannot fully evaluate User Actions policies [3].

## FAQ

### How do I find out which Conditional Access policy blocked a user?

Open the Microsoft Entra admin center as at least Reports Reader, go to **Entra ID > Monitoring & health > Sign-in logs**, find the event and open the **Conditional Access** tab. It lists the policies that interrupted the sign-in [1].

### What does AADSTS53003 mean?

AADSTS53003 is "BlockedByConditionalAccess": a policy with a block control matched the sign-in [1]. Read the Conditional Access tab to see which one, then check location, platform and client app conditions.

### Why does a SharePoint policy block Teams?

A Teams sign-in requests several resources, and Conditional Access policies apply across all of them [1]. Check the **Audience** list in the sign-in event to see every resource that was requested.

### How do I test a Conditional Access policy without affecting users?

Set it to report-only. It is evaluated at sign-in but not enforced, and results appear on the Report-only tab [3]. Use the What If tool to simulate a specific user and scenario [2].

### Should I use security defaults or Conditional Access?

Security defaults fit tenants on the free tier. With Entra ID P1 or P2, Microsoft says security defaults are "probably not right for you" [6]. You must disable them to use Conditional Access policies that replace them [6].

### How many break-glass accounts do I need?

At least two, cloud-only on `*.onmicrosoft.com`, with passkeys or certificate-based authentication, excluded from blocking policies, alerted on every use and validated at least every 90 days [5].

### Do I still need a VPN for Microsoft 365?

Not for most Microsoft 365 traffic. Microsoft recommends routing the Optimize endpoints, about 70 to 80% of the traffic volume, directly to the internet and keeping the VPN for internal systems [11]. Review location-based Conditional Access policies first.

### Can Copilot troubleshoot sign-in errors for me?

Copilot in Microsoft Entra can pull and summarize sign-in logs and risky sign-ins in plain language [9]. It needs Security Copilot and at least Security Reader. Verify its answers in the log before you change a policy [9].

## Conclusion and next steps

Troubleshooting Conditional Access is a repeatable routine: error details, sign-in log, Conditional Access tab, What If, fix the cause. The bigger win is fewer tickets in the first place. Decide between security defaults and Conditional Access, deploy Microsoft's baseline templates in report-only mode, keep two tested emergency accounts, and check location conditions before any network change.

Next steps:

1. Write the six-step troubleshooting routine into your help desk guide, including the **More details** screenshot.
2. Check today whether your emergency access accounts sign in and whether the alert fires.
3. Compare your policies with the eight templates and create the missing ones in report-only mode.
4. List every named location marked as trusted and ask what happens after a VPN change.
5. Continue with the next unit on [Intune app protection policies](https://www.m365.fm/learn/course/m365-administration-professional/intune-app-protection-policies/), which gives the device and app controls the last two templates rely on.

Later in the course, the unit on [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/) builds on these identity controls, and the unit on [agent governance across tenants](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/) picks up Conditional Access for agents. For background, listen to [Conditional Access simply explained](https://www.m365.fm/show/episodes/conditional-access-simply-explained/), [Copilot in Microsoft Entra ID simply explained](https://www.m365.fm/show/episodes/copilot-in-microsoft-entra-id-simply-explained/) and [VPN simply explained](https://www.m365.fm/show/episodes/vpn-simply-explained/), or read the entries on [Conditional Access](https://www.m365.fm/entity/conditional-access/), [report-only mode](https://www.m365.fm/entity/conditional-access-report-only-mode/), [security defaults](https://www.m365.fm/entity/security-defaults/) and [Zero Trust](https://www.m365.fm/entity/zero-trust/). All units are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Troubleshooting sign-in problems with Conditional Access (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access (S)
2. Use the What If tool to troubleshoot Conditional Access policies (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/what-if-tool (S)
3. Conditional Access report-only mode (last updated June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only (S)
4. What is Conditional Access? (last updated April 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview (S)
5. Manage emergency access admin accounts (last updated June 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access (S)
6. Security defaults in Microsoft Entra ID (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults (S)
7. Conditional Access templates (last updated July 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common (S)
8. Planning for mandatory multifactor authentication for Azure and other admin portals (last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication (S)
9. Microsoft Copilot in Microsoft Entra. Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/copilot-security-entra (S)
10. Advancing Microsoft 365: new capabilities and pricing update (December 4, 2025). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2025/12/04/advancing-microsoft-365-new-capabilities-and-pricing-update (S)
11. Implementing VPN split tunneling for Microsoft 365. Microsoft Learn. https://learn.microsoft.com/en-us/Office365/Enterprise/office-365-vpn-implement-split-tunnel (S)
12. Security Copilot inclusion in Microsoft 365 E5 and E7 (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion (S)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 4 "Conditional Access and sign-ins". Videos: rF8syGvJUSU "Microsoft 365 Conditional Access Explained (The Ultimate Guide)" (three day-one policies kept as minimum, Microsoft's eight templates presented as target), Kpmzy47XNCk "Microsoft Entra ID Copilot: Troubleshooting Sign-In Errors with AI" (study results flagged as context, licensing updated), wXNEIxFQDgA "Stop Using Your Work VPN for Microsoft 365? (The Truth)" (consumer VPN parts not used; admin guidance from [11]).
- Boundary to unit 3: admin script permissions only linked. Boundary to unit 5: device compliance and app protection only referenced. Boundary to units 18 and 20: Copilot and agent identity controls only linked.
- Practical guidance without a direct source is our recommendation: the "typical cause" and "where to look next" columns of the error table, step 5 and the exclusion rules, the rollout timing, both worked examples (illustrative), and the named location trap (Microsoft's split tunnel page does not cover it; stated in the text).
- Source [9] shows no visible last-updated date in today's fetch and does not mention licensing; E5/E7 inclusion and SCU allocation are from [12], which still describes a phased rollout (no completion date).
- Volatile: mandatory MFA phases [8], Security Copilot inclusion [10], policy impact preview [3], agent identity preview [2][4]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 4 section of `microsoft-365-administration-guide.md`, the English summaries of rF8syGvJUSU and Kpmzy47XNCk and the German transcript of wXNEIxFQDgA.
- Re-verified online today: [1] path, role, filters, tabs, error codes, audience, dependencies, lockout, request ID; [3] result values, policy impact, workbook, platform warning; [5] all emergency account points; [6] quote, disable path, role; [7] eight templates, report-only default, exclusions; [8] phases and dates; [9] capabilities, role, prompts; [11] Optimize category and script. New sources: [2] What If, [4] overview and licensing, [10] E5 announcement.
- Internal links checked in repo data: course page (3x), units 3, 5, 18, 20 (artikel-slugs.txt); episodes conditional-access-simply-explained, copilot-in-microsoft-entra-id-simply-explained, vpn-simply-explained (data/sidebar_related.json, show notes); entities conditional-access, conditional-access-report-only-mode, security-defaults, zero-trust, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,197.
- No exam codes, no em dashes, no YouTube links.
- Open: whether Security Copilot is active in all E5 tenants by now; source [9] and [11] last-updated dates not visible in today's fetch.

### Round A: fact check 2026-12-04

- Security Copilot: new source [12] (inclusion page, June 19, 2026): Microsoft 365 E5 and E7 eligible, 400 SCU per 1,000 paid licenses up to 10,000 per month, rollout from November 18, 2025 in phases, no completion date. Licensing paragraph and limits bullet rewritten; "30-day notice before activation" removed (the page ties the 30-day notice to overage billing, not activation).
- Error table: cause and next-step column headers now labelled "(field experience)".
- Word count (`wc -w`, H1 to end of conclusion): 4,267.
- No exam codes, no em dashes, no YouTube links added.

### Round B: critic/SEO/expert 2026-12-04

- Added the Updated/reading-time line and rewrote the About box to the course standard ("This is unit 4 of 20"). Meta lengths, 8 FAQs, two course page links checked. Overlap with unit 5 (app protection grant) is limited to cross-references. Word count updated to 4,292.
