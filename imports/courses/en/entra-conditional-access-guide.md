# SEO metadata

| Field | Value |
|---|---|
| Meta title | Entra Conditional Access Policies: A Design Guide (49 characters) |
| Meta description | Design Microsoft Entra Conditional Access policies: assignments, conditions, grant and session controls, authentication strengths, personas and naming. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/` |
| Main keyword | Entra Conditional Access policies |
| Search intent | Practical: "How do I design a Conditional Access policy set in Microsoft Entra that is secure, readable and does not lock people out?" Audience: identity admins, security architects and MSP engineers who build or inherit Conditional Access |
| Secondary keywords | Conditional Access policy design, Conditional Access grant controls, Conditional Access session controls, authentication strength, Conditional Access personas, Conditional Access naming convention, authentication context, token protection, Microsoft-managed Conditional Access policies, Conditional Access for workload identities |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,414 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Conditional Access policy design best practices personas naming" and "Entra Conditional Access guide policy design 2026". Page one shows Microsoft Learn ("Plan a Conditional Access deployment", "Build a Conditional Access policy", "Target resources"), the Azure Architecture Center "Conditional Access framework and policies" persona guide, a Microsoft Mechanics post on the new policy plans (October 2026), the Australian ASD Blueprint, and vendor blogs (Quest, Zscaler, personal frameworks).

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Plan a Conditional Access deployment" | phases, naming standard, 240-policy limit, protected actions | long, no single overview of all controls and their traps |
| Azure Architecture Center framework | detailed personas and policy numbering | older, heavy for small and mid-sized tenants |
| ASD Blueprint | complete government baseline | Australian government context |
| Vendor blogs | short best-practice lists | rarely dated, often miss 2026 changes (240 policies, Microsoft-managed policies, agents, resource exclusion change) |

**Gaps this article fills:** One page that explains how Conditional Access evaluates policies, what every assignment, condition, grant and session control really does (with the traps Microsoft documents), and how to turn that into a persona-based, named, governed policy set, as of December 2026. Troubleshooting blocked sign-ins, the eight Microsoft templates, report-only result types and emergency access accounts are covered in our [M365 Administration Professional article](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/) and in unit 9 of this course, so this article only links to them.

---

# Entra Conditional Access Policies: How to Design Assignments, Controls and Personas

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A Microsoft Entra Conditional Access policy is an if-then rule: if these users or agents access these resources under these conditions, then block, or grant with controls such as MFA, an authentication strength or a compliant device, and apply session controls [1][2]. Every policy that applies must be satisfied, and block wins [2]. Design the set around personas (employees, admins, guests, workload identities), keep it small and named, and roll each policy out in report-only mode first [9].

> **Key takeaways**
> - All applicable policies are combined. A user who meets one policy but fails another is blocked [2].
> - Exclusions beat inclusions. Every exclusion is a permanent gap unless someone owns and reviews it [3].
> - Use **Require authentication strength** instead of plain **Require MFA** where it matters. The built-in Phishing-resistant MFA strength allows only Windows Hello for Business or platform credential, FIDO2 keys and multifactor certificates [8].
> - Since March 2026, policies on **All resources** with resource exclusions also cover the low-privilege Graph scopes that were previously exempt [4].
> - A tenant can hold 240 policies, counting report-only and off policies [9]. Consolidate by persona instead of one policy per app.
> - Microsoft-managed policies appear in report-only and are switched on no less than 30 days later unless you act [10].
> - Conditional Access needs Entra ID P1; risk conditions need P2; policies for service principals need Workload Identities Premium [1][13] (as of December 2026).

> **About this unit:** This is unit 8 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how Conditional Access policies are built and how to design a policy set. The previous unit covers [Cloud PKI and certificate-based authentication](https://www.m365.fm/learn/course/identity-access-professional/cloud-pki-certificate-authentication/). The next unit covers [sign-in troubleshooting](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/).

## How Conditional Access evaluates a sign-in

The video for this unit, "Microsoft 365 Conditional Access Explained: Policies & Setup", describes Conditional Access as a second checkpoint after the password: a bouncer who checks the guest list, the clothes and past trouble before letting you in. Microsoft puts it more dryly: Conditional Access brings signals together "to make decisions and enforce organizational policies", and it is enforced "after first-factor authentication is completed" [1].

The rules that decide every outcome [2][3]:

| Rule | What it means for design |
|---|---|
| All applicable policies apply | "If one policy requires multifactor authentication and another requires a compliant device, you must complete MFA, and use a compliant device" [2] |
| Assignments are combined with AND | users AND resource AND every configured condition must match for a policy to apply [2] |
| Exclude beats include | "The exclude action overrides the include action in a policy" [3] |
| Block beats grant | the video is right: a block cannot be outweighed by another policy |
| Controls are AND by default | multiple grant controls require all, unless you choose "Require one of the selected controls" [2][6] |
| Two phases | phase 1 collects session details, phase 2 enforces [2] |
| Groups and roles count at token issuance | users added to a group or role are not covered until they get a new token [2] |

The last rule matters for privileged access. Microsoft's advice is to trigger Conditional Access when a role is activated in Privileged Identity Management [2], which unit 16 of this course covers in detail.

## Assignments: who, what and where

### Users, agents and workload identities

You can include all users, specific users and groups, directory roles, or guest and external user types [3]. Guest selection is fine-grained: B2B collaboration guests and members, B2B direct connect users, local guests, service provider users and other external users, optionally limited to specific tenants [3]. Policies aimed at partners can hit service providers with granular delegated admin privileges; use the **Service provider user** type to target them on purpose [3].

Two newer object types need their own policies:

- **Agents (preview).** Agent identities are first-class accounts for AI agents. Policies can target all agent identities, agents acting as users, agents selected by custom security attributes, or individual agents [3]. Agent identities support only **Block access**; agents acting as users can also be required to run on a compliant device [6]. A Microsoft-managed policy that blocks high-risk agents is in preview [10].
- **Workload identities.** Policies can apply to single-tenant service principals registered in your tenant, not to multitenant SaaS apps and not to managed identities [3][13]. The only grant is **Block access**, based on location or service principal risk. Creating or changing such policies requires Workload Identities Premium licenses [13].

User-scoped policies do not stop a leaked app secret. If your apps run with client secrets, a location-based block for their service principals is one of the most effective controls you can add. Unit 13 on [workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/) goes deeper.

### Target resources

| Option | Use it for | Trap |
|---|---|---|
| **All resources** (formerly "All cloud apps") | baseline MFA and block policies | with **Block**, can lock out admins; exclusions are not possible for some endpoints such as Microsoft Graph [9] |
| Selected resources (Office 365, Admin portals, Windows Azure Service Management API, your apps) | stricter rules for a group of apps | one policy per app burns through the 240 limit [9] |
| **User actions** | register security info, register or join devices, account onboarding and recovery (preview) [4] | only some controls are allowed per action |
| **Authentication context** | step-up for a sensitive site, label or PIM role [4] | the app must request the context |

Microsoft recommends "a baseline multifactor authentication policy targeting all users and all resources (without any resource exclusions)" [4]. That policy also covers resources you cannot pick individually [4].

**The 2026 change you should know.** Policies on All resources with one or more resource exclusions used to skip a set of low-privilege scopes, such as `openid`, `profile`, `User.Read` and, for confidential clients, `GroupMember.Read.All`. That behavior changed in phases starting March 2026. These scopes are now evaluated as directory access against Azure AD Graph, so users of apps that request only these scopes can now get Conditional Access challenges [4]. If you excluded an app from a baseline policy so that it "just works", test that app again.

**User actions in detail.** For **Register or join devices**, only **Require MFA** and **Require authentication strength** are available, and the tenant setting "Require Multifactor Authentication to register or join devices" must be set to **No**, or the policy is not enforced properly [4]. The new **Account onboarding and recovery** action (preview) lets you require identity verification for onboarding and recovery; a global exclusion under **Conditional Access > Settings** keeps All-resources policies from blocking that journey [4].

**Authentication context.** You can define up to 99 contexts (c1 to c99) under **Entra ID > Conditional Access > Authentication context** [4]. A context is a label that an app, a SharePoint site, a sensitivity label or a PIM role activation requests. Your policy then says what that label demands, for example a compliant device plus phishing-resistant MFA. The video's finance SharePoint example is exactly this pattern. Authentication context works with users or workload identities, but not both in one policy [4].

### Network

The network assignment, formerly locations, uses named locations defined by IP ranges or countries [14]. Facts that shape your design [14]:

- Location comes from the public IP address or GPS from Microsoft Authenticator. For devices on an internal network, the public egress IP counts, not the internal address.
- Limits: 195 named locations, 2,000 IP ranges each, CIDR masks larger than /8.
- Trusted locations also improve ID Protection's risk calculation.
- With Global Secure Access you get an **All Compliant Network locations** option [14].
- Microsoft does not recommend the old MFA trusted IPs setting; it accepts only IPv4 [14].

The video calls location "a strong signal because it is hard to fake". Treat that with care. An attacker can choose an egress IP in your country through a VPN or proxy, and token theft reuses a valid session. Location is a good signal for blocking countries where you never do business, which Microsoft suggests as a policy [9]. It should not be the reason to skip MFA.

### Conditions

| Condition | What it does | Note |
|---|---|---|
| User risk | likelihood that the account is compromised [5] | needs ID Protection (P2) [1] |
| Sign-in risk | probability the request is not from the owner [5] | needs P2 [1] |
| Insider risk | risk level from Purview adaptive protection [5] | needs the Purview feature |
| Agent risk (preview) | likelihood that an agent is compromised [5] | for agent identities |
| Device platforms | Android, iOS, Windows, macOS, Linux | based on "unverified sources, like user agent strings that can be changed" [2] |
| Client apps | browser, mobile and desktop, Exchange ActiveSync, other clients | new policies apply to all client app types by default [2] |
| Filter for devices | rule on device properties such as `trustType`, `isCompliant`, extension attributes [5] | replaces the deprecated device state condition; both cannot be combined [5] |
| Authentication flows | device code flow and authentication transfer [5] | use it to block device code flow except where needed |
| Agent execution environments (preview) | scope agent policies to sessions from endpoints [5] | avoids device controls on cloud-only agents |

Because the platform condition can be spoofed, never use it to allow access. Use it with compliance policies or in a block statement, and add a policy that blocks unsupported platforms, as Microsoft recommends [5].

## Grant controls

**Block access** stops the sign-in. **Grant access** requires one or more of these controls [6]:

| Control | When to use it | What to know |
|---|---|---|
| Require multifactor authentication | baseline for all users | any registered MFA method counts, including weaker ones |
| Require authentication strength | admins, sensitive apps, guests | cannot be combined with **Require MFA** in one policy [8] |
| Require device to be marked as compliant | managed devices only | needs Intune enrollment; Edge InPrivate on Windows counts as noncompliant [6] |
| Require Microsoft Entra hybrid joined device | domain-joined Windows estates | Windows only; not supported with device code flow [6] |
| Require approved client app | do not use for new policies | retiring since early March 2026; move policies to app protection policy [6] |
| Require app protection policy | BYOD phones and tablets | needs Intune app protection and a broker app [6] |
| Require password change | high user risk with password users | only with user risk, All resources, no other controls [6] |
| Require risk remediation | high user risk, any method | works for password and passwordless users [6] |
| Require identity verification | onboarding and recovery | uses identity verification profiles [6] |
| Terms of use | guests, regulated access | listed as a grant control [2] |

**Authentication strengths are the upgrade most tenants miss.** The video says not every MFA is equal and that SMS and voice calls are weak, which is correct. Microsoft offers three built-in strengths [8]:

| Method | MFA | Passwordless MFA | Phishing-resistant MFA |
|---|---|---|---|
| FIDO2 security key | yes | yes | yes |
| Windows Hello for Business or platform credential | yes | yes | yes |
| Certificate-based authentication (multifactor) | yes | yes | yes |
| Microsoft Authenticator phone sign-in | yes | yes | no |
| Temporary Access Pass | yes | no | no |
| Password plus something you have (SMS, voice, push, OATH token) | yes | no | no |
| SMS sign-in, password alone, single-factor certificate | no | no | no |

The video lists the Authenticator app among the "good options" next to FIDO2 and Windows Hello. For everyday users that is fine. For admins it is not enough: Authenticator push and phone sign-in are not in the Phishing-resistant MFA strength [8]. Use that strength for privileged roles, as Microsoft's own deployment plan does in its first phase [9]. If you need a mix, build a custom strength. Units 6 and 7 cover the phishing-resistant methods: [passkeys and FIDO2](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/) and [certificate-based authentication](https://www.m365.fm/learn/course/identity-access-professional/cloud-pki-certificate-authentication/).

The video also says a user risk policy can block access "until the password is reset". That is the older pattern. Today, **Require risk remediation** lets users clean up risk "regardless of their authentication method", including passwordless users [6].

## Session controls

Session controls shape what happens after access is granted [7]:

| Control | What it does | Design tip |
|---|---|---|
| Sign-in frequency | how long before a new sign-in is required; hours, days or **Every time** [7] | "Every time" allows five minutes of clock skew [15]; use it for risky sign-ins and admin portals, not for everyone |
| Persistent browser session | stay signed in after closing the browser [7] | disable on unmanaged devices |
| Continuous access evaluation | near real-time revocation in Exchange, SharePoint and Teams after events such as disabled accounts or password resets [12] | can only be disabled with All resources and no conditions [7] |
| Require token protection | accepts only device-bound sign-in session tokens [11] | native apps for Exchange, SharePoint and Teams; Windows generally available; iOS/iPadOS and macOS listed as generally available in the platform table, while the device section is still labeled preview [11] |
| Use app enforced restrictions | passes device state to SharePoint and Exchange for limited web access [7] | good for browser-only access from unmanaged devices |
| Conditional Access App Control | routes sessions through Defender for Cloud Apps [7] | needs that product |
| Disable resilience defaults | denies access when sessions expire during an outage [7] | keep resilience defaults on unless a regulator requires otherwise |
| Global Secure Access security profile | links Internet Access policies to identity [7] | needs Entra Internet Access |

**Token protection** deserves a pilot. It binds sign-in tokens to the device, so a stolen token cannot be replayed elsewhere. Native app support covers Exchange Online, SharePoint Online and Teams, plus Azure Virtual Desktop and Windows 365 on Windows; browser apps that access Azure Resource Manager are in preview [11]. Microsoft's own advice: start with a pilot group, run report-only, and capture interactive and non-interactive sign-ins long enough to cover normal use [11].

**Continuous access evaluation** reduces the hour-long gap of an access token. Exchange, SharePoint and Teams subscribe to critical events such as a deleted or disabled account or a password change, so access ends "within minutes" [12]. They also re-check network location policies inside the service [12]. That makes your named locations more important, not less.

## Design the policy set: personas, naming, limits

### Start from personas, not from apps

The video recommends personas: admins get the strictest rules, contractors limited access, guests their own. Microsoft's planning guide adds the reason: a policy per app is inefficient, and the 240-policy limit counts every state, including report-only and off [9]. Group apps with the same requirements for the same users into one policy [9].

A practical persona map for a mid-sized tenant:

| Persona | Typical members | Core controls |
|---|---|---|
| All users | everyone, including guests | MFA strength on All resources; block legacy authentication |
| Employees | internal staff | compliant device or app protection for mobile |
| Admins | users with privileged roles | Phishing-resistant MFA, compliant or privileged access workstation, short sign-in frequency |
| Guests | B2B users | MFA strength, terms of use, limited apps |
| Service accounts | user accounts used by scripts (to be retired) | location block, strong method or replacement by a workload identity |
| Workload identities | single-tenant service principals | location or risk block |
| Agents | agent identities | block high-risk agents |
| Emergency | two break-glass accounts | excluded from blocking and restricting policies |

### Naming standard

Microsoft suggests names that show a sequence number, the cloud apps, the response, who it applies to and when [9]. The sequence number pays off on the phone: an admin can be told to open policy CA01 [9]. A working pattern:

`CA101-Admins-AllResources-Require-PhishResistantMFA-AnyLocation`

Microsoft also recommends disabled contingency policies whose names start with "ENABLE IN EMERGENCY", such as "EM01 - ENABLE IN EMERGENCY: MFA Disruption [1/4]" [9]. Conditional Access has no owner field, so put the owning team in the name or in an external register [9].

### Policy plans (preview, late 2026)

Microsoft introduced Conditional Access **policy plans** in October 2026, and they are in public preview as of December 2026 [17][18]. A plan groups related rules around an objective such as a persona or a security goal. Shared users, resources and conditions are defined once at plan level; each rule adds its own conditions and its grant and session controls [17]. Plan exclusions cannot be removed by a rule, and a plan has an owner field, which standalone policies lack [17]. Limits: up to 100 plans per tenant and 100 rules per plan [17]. Plans add to existing policies rather than replace them; every applicable policy and rule must be satisfied, and each rule shows up separately in the sign-in logs [17]. A migration tool can turn existing policies into rules, and "Your current policies stay enforced until you cut over" [16]. One preview caveat: plans that target users with a location condition get one-hour access tokens without instant IP enforcement [17]. Pilot plans in a test tenant before you move production policies.

### Microsoft-managed policies

Microsoft creates some policies for you. They appear in **Report-only**, and Microsoft enables them "no less than 30 days after they're introduced" unless you turn them on or off yourself; you get emails and Message center posts two weeks before [10]. You can exclude users and change the state, but you "can't rename or delete" them [10]. Current examples include blocking legacy authentication, blocking device code flow, MFA for admin portals, MFA for all users, MFA for per-user MFA users, MFA and reauthentication for risky sign-ins (P2), and remediation for high-risk users [10].

Do not fight them. Review each one, add your emergency accounts and documented exceptions, and either enable it or replace it with your own named policy that does the same job.

### Roll out in phases

Microsoft's plan has three phases [9]:

1. **Foundation (weeks 1 to 2):** block legacy authentication, secure the security info registration page, phishing-resistant methods for privileged roles.
2. **Core authentication (weeks 2 to 3):** strong authentication for all users and guests, app protection on mobile (the approved client app grant is retiring) [6], MFA for device join and registration.
3. **Advanced protection (weeks 3 to 4):** high-risk sign-ins and users (P2), token protection, restrict device code flow, block authentication transfer, policies for privileged access workstations.

The video's three day-one policies (MFA for everyone, block legacy authentication, compliant devices for admins) are a sound minimum and fit into these phases. Run each new policy in report-only first; how to read the results is explained in the [M365 Administration Professional article on Conditional Access sign-ins](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/).

### Protect the policies themselves

- **Protected actions:** require fresh MFA or another control before anyone creates, changes or deletes a Conditional Access policy [9].
- **Policy as code:** manage policies through the Microsoft Graph `conditionalAccessPolicy` API with source control, so changes are reviewable and reversible [9].
- **Regular review:** remove redundant rules; where available, the Conditional Access Optimization Agent in Security Copilot suggests consolidations [9].

## Worked example: step-up for the finance site and admin roles

**Situation.** A 1,200-user company with Microsoft 365 E5. Baseline MFA for all users is on. The CFO wants the finance SharePoint site protected more strongly than the rest, and the security team wants Global Administrator activation in PIM to require a phishing-resistant method.

**Step 1: create the contexts.** Under **Entra ID > Conditional Access > Authentication context**, create c1 "Finance data" and c2 "Privileged role activation", and publish them to apps [4].

**Step 2: tag the resources.** The SharePoint admin assigns c1 to the finance site. The PIM admin sets c2 as the requirement on activation for Global Administrator and Privileged Role Administrator.

**Step 3: write two policies.**

| Name | Assignments | Grant | Session |
|---|---|---|---|
| CA210-Finance-Context-c1-Require-Compliant-PhishResistant | all users; authentication context c1 | compliant device AND Phishing-resistant MFA strength | sign-in frequency 8 hours |
| CA110-Admins-Context-c2-Require-PhishResistant | all users; authentication context c2 | Phishing-resistant MFA strength | sign-in frequency every time |

Targeting all users works here because the context only appears when someone opens the finance site or activates the role [4]. Emergency accounts are excluded from both.

**Step 4: test.** Both policies run in report-only for a week. A finance user on a personal laptop would fail CA210, which is intended. Two finance managers have no passkey yet; they register one before enforcement.

**Result.** The rest of SharePoint stays as easy as before. Finance data and role activation get a step-up exactly where needed, with two policies instead of a policy per site.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| One policy per app | the 240 limit and nobody understands the set [9] | consolidate by persona |
| Require MFA for admins without a strength | phishable methods satisfy admin policies [8] | Phishing-resistant MFA strength |
| Combining Require MFA and authentication strength | not supported [8] | use only the strength |
| Allowing access by device platform | platform comes from spoofable user agents [2] | use platform only to add controls |
| Trusted location as MFA bypass | stolen credentials from inside the network or a matching IP skip MFA | MFA everywhere; use locations to block |
| Excluding an app from the baseline to fix it | since March 2026 the low-privilege scopes are enforced anyway [4] | test with the new behavior; fix the app |
| Ignoring service principals | leaked app secrets work from anywhere [13] | location block for workload identities |
| Leaving Microsoft-managed policies unread | they switch on after 30 days [10] | review, exclude break-glass accounts, decide |
| No owner per policy | nobody dares to change or delete | owner in the name and in a register [9] |

## Limits and licensing (as of December 2026)

- Conditional Access requires Entra ID P1, also included in Microsoft 365 Business Premium. Sign-in and user risk conditions need ID Protection, a P2 feature [1].
- If licenses expire, policies are not deleted, but you cannot update them [1].
- Policies for service principals need Workload Identities Premium; existing ones keep working without it but cannot be changed [13].
- 240 policies per tenant in any state; 195 named locations with up to 2,000 IP ranges each; 99 authentication contexts [4][9][14].
- Agent targeting, agent risk, account onboarding and recovery, policy plans and token protection for browser apps are preview features [3][4][5][11][17].
- The Insights and Reporting workbook needs P1 and a Log Analytics workspace [9].

## FAQ

### What are Conditional Access policies in Microsoft Entra?

If-then rules that combine signals such as user, resource, location, device and risk, and then block access or grant it with controls like MFA, an authentication strength or a compliant device. They run after the first factor is completed [1][2].

### What happens when two Conditional Access policies apply?

Both must be satisfied. If one requires MFA and the other a compliant device, the user needs both. A block in any applicable policy wins [2].

### What is the difference between Require MFA and authentication strength?

Require MFA accepts any registered MFA method, including SMS and push. An authentication strength lists the allowed methods. The built-in Phishing-resistant MFA strength accepts only Windows Hello for Business or platform credential, FIDO2 keys and multifactor certificates [8]. You cannot use both controls in the same policy [8].

### How many Conditional Access policies can I have?

240 per tenant, including report-only and disabled policies, as of December 2026 [9].

### Can Conditional Access protect service principals and AI agents?

Yes, with limits. Single-tenant service principals can be blocked by location or risk with Workload Identities Premium [13]. Agent identities can be targeted in preview and support only Block access [3][6].

### What is an authentication context?

A label (c1 to c99) that an app, SharePoint site, sensitivity label or PIM role activation requests, so a Conditional Access policy can demand stronger controls only for that action [4].

### What are Microsoft-managed Conditional Access policies?

Policies that Microsoft creates in your tenant in report-only mode and enables no less than 30 days later unless you decide first. You can exclude users or turn them off, but not rename or delete them [10].

## Conclusion and next steps

Good Conditional Access is less about clever rules and more about a small, readable set. Every applicable policy must pass, exclusions beat inclusions, and block wins. Build around personas, use authentication strengths for admins and sensitive data, add authentication context for step-up, and treat service principals and agents as identities that need policies too. Read Microsoft-managed policies before they switch on.

Start this week:

1. Export your current policies and count them against the 240 limit.
2. Map each policy to a persona and rename it with a sequence number and owner.
3. Replace Require MFA with the Phishing-resistant MFA strength for privileged roles.
4. Retest apps you excluded from All-resources policies.
5. Turn on protected actions for Conditional Access changes.

Next, continue with [unit 9 on sign-in troubleshooting](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/), where these policies meet real error codes. Risk signals are covered in [unit 14 on Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/). Glossary entries on m365.fm: [Conditional Access](https://www.m365.fm/entity/conditional-access/), [authentication strength](https://www.m365.fm/entity/authentication-strength/), [authentication context](https://www.m365.fm/entity/conditional-access-authentication-context/), [report-only mode](https://www.m365.fm/entity/conditional-access-report-only-mode/), [token protection](https://www.m365.fm/entity/token-protection/), [emergency access accounts](https://www.m365.fm/entity/emergency-access-accounts/) and [legacy authentication](https://www.m365.fm/entity/legacy-authentication/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and identity.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages for Entra were read from their source files in the MicrosoftDocs/entra-docs GitHub repository, because learn.microsoft.com blocks scripted access; the `ms.date` of each file is given.

1. What is Conditional Access? (ms.date April 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview (S)
2. Build a Conditional Access policy (ms.date March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policies (S)
3. Conditional Access: Users, groups, agents, and workload identities (ms.date March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-users-groups (S)
4. Conditional Access: Target resources (ms.date March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-cloud-apps (S)
5. Conditional Access: Conditions (ms.date June 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-conditions (S)
6. Conditional Access: Grant (ms.date October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-grant (S)
7. Conditional Access: Session (ms.date November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-session (S)
8. Conditional Access authentication strengths (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths (S)
9. Plan a Conditional Access deployment (ms.date June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access (S)
10. Microsoft-managed Conditional Access policies (ms.date May 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/managed-policies (S)
11. Token Protection in Microsoft Entra Conditional Access (ms.date August 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-token-protection (S)
12. Continuous access evaluation (ms.date April 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation (S)
13. Conditional Access for workload identities (ms.date March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity (S)
14. Conditional Access: Network assignment (ms.date April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-assignment-network (S)
15. Configure adaptive session lifetime policies (ms.date April 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-conditional-access-session-lifetime (S)
16. New Conditional Access policy plans in Microsoft Entra (October 29, 2026). Microsoft Mechanics Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/MicrosoftMechanicsBlog/new-conditional-access-policy-plans-in-microsoft-entra/4568461 (S)
17. What are Microsoft Entra Conditional Access policy plans? (preview) (ms.date November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-plans (S)
18. What's new in Microsoft Entra: November 2026, "Public Preview - Conditional Access policy plans". Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Azure Architecture Center "Conditional Access framework and policies", ASD Blueprint "Conditional Access", Quest "Microsoft Conditional Access best practices", Zscaler "Getting started with Conditional Access".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 8 "Conditional Access". Video: rF8syGvJUSU "Microsoft 365 Conditional Access Explained: Policies & Setup" (English summary and chapters read; German transcript read in large parts).
- Video statements flagged in the text: location "hard to fake" (qualified: IPs can be chosen through VPN or proxy, location should not replace MFA); Authenticator listed among strong options (fine for users, not in the Phishing-resistant MFA strength); user risk "block until password reset" (now Require risk remediation). The three day-one policies and the emergency account advice match Microsoft guidance.
- Boundaries: troubleshooting, report-only result types, the eight templates, emergency account details, mandatory MFA, Copilot in Entra and VPN split tunneling are in the M365 Administration Professional article `conditional-access-sign-in-troubleshooting` and only linked. Sign-in logs and error codes are unit 9. Risk policies in depth are unit 14; PIM is unit 16; workload identities unit 13.
- Our recommendation, not from a source: persona map, example naming pattern, worked example (illustrative), common mistakes table, advice on platform and location conditions.
- Volatile: policy plans status (public preview as of December 2026 [17][18]), agent features (preview), resource exclusion change (rolled out in phases from March 2026), Microsoft-managed policy list. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript of rF8syGvJUSU and 16 sources opened today. No pre-written source article existed for this course. Entra docs read from the entra-docs GitHub source files (learn.microsoft.com blocks curl); policy plans post read with WebFetch.
- Internal links: course page (3x), units 6, 7 (previous), 9 (next), 13, 14 (slugs from `artikel-slugs.txt`, written in parallel); M365 Administration Professional article `conditional-access-sign-in-troubleshooting` (in repo); entities conditional-access, authentication-strength, conditional-access-authentication-context, conditional-access-report-only-mode, token-protection, emergency-access-accounts, legacy-authentication, mirko-peters (`data/entities.json`).
- Open points for the fact-check round: policy plans preview or GA; token protection Apple status (platform table says generally available, device section says preview).
- Word count (`wc -w`, H1 to end of conclusion): 4,291.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Policy plans: What's new (November 2026) lists "Public Preview - Conditional Access policy plans", and the concept page (ms.date November 5, 2026) is titled "(preview)". Section rewritten: preview status, 100 plans per tenant, 100 rules per plan, owner field, plan exclusions cannot be overridden, rules evaluated like standalone policies, one-hour tokens for location-based plans during preview. Added sources [17] and [18] (both opened). Limits list updated.
- Token Protection: platform table lists Windows, iOS/iPadOS and macOS native apps as GA, device section still says "Apple (Preview)"; no GA entry in What's new. Session table now says so, consistent with unit 5.
- Rechecked and confirmed: 240 policies in any state and no owner attribute [9], 99 authentication contexts and the low-privilege scope change [4], Microsoft-managed policies (30 days, no rename or delete) [10], workload identities scope and license [13], built-in strengths and the MFA/strength combination rule [8].
- Word count (`wc -w`, H1 to end of conclusion): 4,394.

### Round B: critic/SEO/expert 2026-12-08

- Expert fix: **Require approved client app** is retiring since early March 2026 per the Grant page [6]; grant table and rollout phase 2 now point to app protection policy.
- Session table: Token Protection Apple wording aligned with unit 5 (GA in the platform table, preview in the device section); resilience defaults tip reworded to avoid a double negative.
- SEO checked: meta title 49, description 151 characters; keyword in H1, intro and H2; 7 FAQ; course page 2x; prev/next links correct. No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,414.
