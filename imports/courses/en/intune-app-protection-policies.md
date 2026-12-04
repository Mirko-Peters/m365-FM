# SEO metadata

| Field | Value |
|---|---|
| Meta title | Intune App Protection Policies: BYOD Setup Guide (48 characters) |
| Meta description | How Intune app protection policies protect work data on personal phones: MAM vs MDM, the three protection levels, setup steps and troubleshooting. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/intune-app-protection-policies/` |
| Main keyword | Intune app protection policies |
| Search intent | Practical and informational: "How do I protect company data in Outlook, Teams and OneDrive on personal phones without enrolling the device, and how do I set it up correctly?" Audience: Microsoft 365 and Intune admins in small and mid-sized organizations, MSP technicians, IT generalists |
| Secondary keywords | Intune MAM, app protection policy BYOD, MAM vs MDM, Intune data protection framework, Require app protection policy, approved client app retirement, about:intunehelp, app protection policy not applying, Intune compliance policy settings, MAM for Windows Edge |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,250 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Intune app protection policies setup guide 2026" and related terms. Microsoft Learn pages fill most of the first page; one independent how-to ranks with them.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "How to create and assign app protection policies" (updated November 30, 2026) | 1,800 | exact admin center path, app groups (Core Microsoft Apps), targeting by management state | no guidance on which settings to choose, no Conditional Access pairing steps, points elsewhere for timing and reports |
| learn.microsoft.com "Data protection framework using app protection policies" (updated November 16, 2026) | 6,000 | the authoritative three-level baseline with exact values and deployment rings | reference tables only, no decision help for a small tenant; still names the retired "Require approved client app" grant in its Conditional Access advice |
| techtarget.com "Navigating app protection policies with Intune MAM" (March 23, 2026) | 900 | clear ten-step walkthrough, mentions edge://intunehelp | no protection levels, no licensing, no Conditional Access configuration, brief troubleshooting |
| learn.microsoft.com "Step 1. Implement app protection policies" (Microsoft 365 solutions) | 400 | Zero Trust context, links to the related policies | announces steps but lists none, no date shown |

**Gaps this article fills:** no ranking page combines the decision (MAM, MDM or both), a concrete setting baseline for a small or mid-sized tenant, the Conditional Access change after the June 30, 2026 retirement of the approved client app grant, the delivery timing that explains "the policy does not work", and a troubleshooting table. This article also flags the video statements that are now out of date. Conditional Access design in general stays in the unit 4 article; mail flow and OneDrive stay in the unit 6 article.

---

# Intune App Protection Policies: Protect Work Data on Personal Phones

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Intune app protection policies are rules that apply to the work account inside apps such as Outlook, Teams and OneDrive. They can require a PIN, block copy and paste into personal apps, encrypt work data and let you wipe only that data, without enrolling the phone [1]. Create them in the Intune admin center under **Apps > Protection** and assign them to user groups [3]. Then enforce them with the Conditional Access grant **Require app protection policy**, because a policy alone does not stop someone from using an unprotected app [1][5].

> **Key takeaways**
> - App protection (also called mobile application management, MAM) protects data in apps. Device management (MDM) protects the whole device. You can use either, or both [1][8].
> - Each user needs an Intune license, must be in a targeted user group and must sign in to the app with the work account. On Android, the Company Portal app must be installed even without enrollment [1].
> - Microsoft's data protection framework gives three levels. Level 2, "enterprise enhanced", is recommended for most mobile users [2].
> - The Conditional Access grant "Require approved client app" became read-only on June 30, 2026. New policies should use only "Require app protection policy" [5].
> - Policies apply only in the work context. Personal accounts in the same app are not touched [1].
> - A freshly assigned user without a policy retries every 12 hours. Changes for users already signed in may take up to 8 hours to appear [4][7].
> - On Windows, app protection works in Microsoft Edge on devices that are not MDM enrolled [6].

> **About this unit:** This is unit 5 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to protect work data on personal phones with Intune app protection, without enrolling the device. The previous unit covers [Conditional Access and sign-in troubleshooting](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/). The next unit covers [Exchange mail flow rules and OneDrive administration](https://www.m365.fm/learn/course/m365-administration-professional/exchange-mail-flow-onedrive-admin/).

## What an app protection policy does

An app protection policy is a set of rules for an app, tied to a work identity. Microsoft describes the goal as making sure "an organization's data remains safe or contained in a managed app" [1]. The policy acts at the moment someone opens, copies, saves or shares work data.

The unit's third video starts with a familiar moment: a work email asks for a PIN, the private messenger on the same phone does not. That is the core idea. The policy is bound to the work account, not to the hardware. "Intune applies policies only in a work context" [1], so the same Outlook app can hold a personal mailbox that the policy ignores.

What the policy can control falls into three groups, which match the pages of the creation wizard [3]:

| Group | Examples | What the user notices |
|---|---|---|
| Data protection | block backup, restrict cut, copy and paste, limit "Save copies", restrict sending data to other apps, encrypt work data | some share targets are missing, paste into a private app does not work |
| Access requirements | PIN or biometrics, PIN length, recheck interval | a PIN prompt when the work app opens |
| Conditional launch | minimum OS or app version, jailbreak or root detection, offline grace period | the app refuses to open work data, or wipes it |

Nothing in this list touches photos, personal mail or private apps. That is why app protection is the usual answer when employees refuse to enroll their own phones.

## MAM or MDM: choose per scenario

The first two videos of this unit explain Intune as a whole: device enrollment, configuration and compliance policies, and the link to identity. Keep the two promises apart.

| | Mobile device management (MDM) | Mobile application management (MAM) |
|---|---|---|
| Scope | the whole device: settings, security, apps | work apps and the data inside them |
| Enrollment | Company Portal, Windows Autopilot, Apple Automated Device Enrollment, Android Enterprise | not required |
| App delivery | Intune can deploy apps | users install apps from the store |
| Wi-Fi, VPN, certificates | can be provisioned | not provisioned |
| When someone leaves | full wipe or MDM selective wipe | MAM selective wipe of work data in apps |
| Typical fit | company-owned laptops and phones | personal phones (BYOD), contractors |

Sources for the table: [1] and [8]. Microsoft's overview adds that the two can be combined, for example an enrolled company phone with app protection on sensitive apps [8].

**A simple decision rule we use:**

1. Company-owned device: enroll it (MDM) and add app protection for the Microsoft 365 apps.
2. Personal phone or tablet: app protection only, no enrollment.
3. Personal Windows PC: app protection in Microsoft Edge (see the Windows section below), or block access.
4. Kiosk or shared Android device: check support first. Android Enterprise dedicated devices support app protection only with shared device mode [1].

One more rule from Microsoft: do not run Intune app protection alongside a non-Microsoft MAM or secure container product [1]. Two products fighting over the same app produce errors nobody can explain.

## Requirements and licensing

Microsoft lists four requirements for every user [1]:

- a Microsoft Entra account
- an Intune license assigned to that account
- membership in a security group targeted by an app protection policy, and the policy must target the app being used
- sign-in to the app with that Entra account

Extra requirements per app and platform [1]:

- **Android:** the Intune Company Portal must be installed to receive policies, even though enrollment is not required. Android also requires Entra ID device registration for Microsoft 365 apps, so users may be prompted to register.
- **Outlook:** an Exchange Online mailbox, or Exchange Server with hybrid modern authentication.
- **Word, Excel and PowerPoint:** a Microsoft 365 Apps license, and a managed save location configured under "Save copies of org data". If that location is OneDrive, OneDrive must also be targeted by the policy.

**Licensing as of December 2026.** Each managed user or device needs an Intune license; admins can manage Intune without one in tenants created after July 2021 [8][10]. Microsoft names Microsoft 365 E3, E5 and E7 as bundles that include Intune [10], and Microsoft 365 Business Premium includes Microsoft Intune Plan 1 and Microsoft Entra ID P1 [12]. Check other plans against the Intune plans page linked from the licensing article [10]. Conditional Access, which you need to enforce the policies, requires Microsoft Entra ID P1 or higher [10]. Microsoft also added Intune capabilities to EMS E3, Microsoft 365 E3 and Microsoft 365 E5: Remote Help, Advanced Analytics, Intune Plan 2, Privilege Management and Application Management, with a rollout scheduled to finish by August 1, 2026 [11]. The first video still presents this as a preview "coming in July 2026". As of December 2026 it should be in your tenant. The standalone Intune Suite and add-ons remain on sale for customers without those suites [11]. App protection itself does not need any of these add-ons.

For the full license picture, see the unit 1 article on [Microsoft 365 licensing and CSP](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/).

## The three protection levels

Microsoft publishes a data protection framework with three configuration levels [2]. Each level includes the one below.

| Level | Name | Intended for | What changes |
|---|---|---|---|
| 1 | Enterprise basic data protection | minimum for any enterprise device | numeric PIN (length 4), encryption of work data, block jailbroken or rooted devices, selective wipe; data can still move to all apps |
| 2 | Enterprise enhanced data protection | users who access sensitive information; recommended for most mobile users | block backup, send work data only to policy-managed apps, block "Save copies" except work locations, paste only into managed apps, web content only in Edge, minimum OS version, 30-day offline grace period then wipe |
| 3 | Enterprise high data protection | high-risk users or organizations likely to be targeted by sophisticated attackers | block simple PIN, minimum PIN length 6, PIN reset every 365 days, block printing, receive data only from managed apps, wipe on jailbreak, threat level checks |

Values from [2]. Level 2 shows how controls "can affect user experience" [2]: a user who used to save an attachment to the photo library or print from Outlook will notice.

**Starting point we recommend for small and mid-sized tenants:**

- Level 2 for everyone on iOS/iPadOS and Android.
- Level 3 for executives, finance, HR and admins.
- Level 1 only as a short first step while you test, not as the end state. If work data can be pasted into any app, an auditor will ask why.

Microsoft also recommends a ring rollout [2]:

| Ring | Tenant | Who tests | Duration |
|---|---|---|---|
| Quality assurance | preproduction | mobile owners, security, privacy, UX | 0 to 30 days |
| Preview | production | IT and similar early adopters | 7 to 14 days |
| Production | production | everyone, with help desk ready | 7 days to several weeks |

If you have no preproduction tenant, use a pilot group of IT staff as the first ring and keep the policy assigned only to that group until the help desk has seen the prompts.

## Create the policy step by step

The admin center path is **Microsoft Intune admin center > Apps > Protection > Create policy**, then **iOS/iPadOS** or **Android** [3]. Create one policy per platform and level.

1. **Basics.** Name it clearly, for example `APP-iOS-L2-AllUsers`. Add a description with the framework level and the owner.
2. **Apps.** Choose **Core Microsoft Apps** for the standard set: Microsoft Edge, Excel, Office, OneDrive, OneNote, Outlook, PowerPoint, SharePoint, Teams, To Do and Word [3]. Use **Microsoft Apps** or **All Apps** if you also want partner apps that integrate the Intune SDK. You cannot add custom apps to a policy that targets one of these groups [3]; line-of-business apps go into a separate policy.
3. **Data protection.** Set the transfer, save and clipboard rules from your chosen level [2]. For Level 2: "Send org data to other apps" set to policy managed apps, "Save copies of org data" set to Block with OneDrive for Business and SharePoint allowed, and cut, copy and paste set to "Policy managed apps with paste in" [2].
4. **Access requirements.** PIN for access, PIN length, biometrics, and how often the app rechecks. On iOS/iPadOS, the PIN is shared among apps of the same publisher; on Android it is shared across all apps [1].
5. **Conditional launch.** Minimum OS version, jailbreak or root detection, offline grace period and the action (block or wipe) [2][3].
6. **Assignments.** Assign to **user groups**. Policies assigned to device groups do not apply [7]. Use exclusions sparingly and document them.
7. **Review + create.** The policy takes effect only after assignment [3].

**Target by management state.** If you assign a policy to a user without filtering by device state, the user gets it on both personal and enrolled devices [1]. That is often fine. If you want a lighter policy on enrolled company phones, use assignment filters for unmanaged and Intune-managed devices [3]. On iOS/iPadOS, Intune only treats an app as "Intune managed" if app configuration policies supply `IntuneMAMUPN` and `IntuneMAMOID`, plus `IntuneMAMDeviceID` for third-party and line-of-business apps [3][7].

**Order of work.** Microsoft's advice is to apply app protection policies to devices before you switch on Conditional Access rules [3]. Otherwise users are blocked before the policy has reached their app.

## Enforce it with Conditional Access

A policy only protects data in an app that has received it. Without Conditional Access, a user can still read mail in an app that has no policy. Microsoft says it directly: "use Conditional Access together with Intune app protection policies" [1].

### The approved client app grant is gone

Older guides, including parts of the unit's second video, pair app protection with the grant **Require approved client app**. That grant changed on June 30, 2026 [5]:

- The grant and every policy that uses it became **read-only**. You cannot create or edit such policies.
- You can still disable or delete them, and enabled policies keep being enforced.
- New policies should use only **Require app protection policy**, which gives the same data loss protection and applies to iOS/iPadOS and Android [5].

Note that Microsoft's data protection framework page still lists both grants in its Conditional Access advice [2]. Follow the newer migration guidance [5].

### A policy for phones and tablets

Based on Microsoft's migration steps [5]:

1. Microsoft Entra admin center, at least Conditional Access Administrator: **Entra ID > Conditional Access > Policies > New policy**.
2. **Users:** All users. Exclude your emergency access accounts.
3. **Target resources:** All resources (or Office 365 if you start narrower).
4. **Conditions > Device platforms:** include Android and iOS.
5. **Grant:** Require app protection policy.
6. **Enable policy:** Report-only. Review the results, then switch to On.

If an app does not support "Require app protection policy", users of that app are **blocked** [5]. Check the supported app list before you switch from report-only to On.

Report-only mode, sign-in logs and the "what if" check are covered in detail in the unit 4 article on [Conditional Access and sign-in troubleshooting](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/), so they are not repeated here.

### Do not forget the compliance setting

If you also use **Require device to be marked as compliant** for enrolled devices, change the tenant setting **Mark devices with no compliance policy assigned as** from the default **Compliant** to **Not compliant**. Microsoft describes the default as "This security feature is off" and recommends Not compliant when you combine compliance with Conditional Access [9]. The setting is in the Intune admin center under **Endpoint security > Device compliance > Compliance policy settings** [9]. On the same page, the compliance status validity period defaults to 30 days and can be set from 1 to 120 days [9].

## App protection on Windows

App protection is not only for phones. On Windows, Intune can protect work data in **Microsoft Edge** on personal PCs [6]. The Conditional Access policy for this case targets Office 365, the Windows device platform and the **Browser** client app, and grants access with "Require app protection policy" or "Require device to be marked as compliant" [6].

Requirements and limits as of December 2026 [6]:

- Windows 11, or Windows 10 20H2 or later with KB5031445.
- The user signs in to an Edge work profile and lets Windows remember the account, which registers the device for MAM.
- If the device is already MDM enrolled, MAM enrollment is blocked and the app protection settings do not apply.
- If Windows offers MDM enrollment during this flow, the user must choose **No**.
- Sovereign clouds are not supported.

At Level 2, the framework sets Windows "Send org data to" and "Receive data from" to no destinations and no sources, so work data stays inside the Edge work profile [2]. This gives you a defensible answer for "Can I check my mail on my home PC?" without managing that PC.

## When a policy does not apply: delivery timing

Most "the policy does not work" tickets in the first week are timing, not configuration. The Intune App SDK in each app checks in on its own schedule [4]:

| User state | What happens | Retry interval |
|---|---|---|
| User not licensed | no protection | 12 hours (24 hours on Android with older SDK versions) |
| User not assigned a policy | no protection | 12 hours |
| Policy assigned, app not in the policy | no protection | 12 hours |
| User registered for Intune MAM | policy applied | set by the service, typically 30 minutes |

Values from [4]. Two details matter in practice:

- Retries may need active app use. If the retry interval is 24 hours and the user opens the app after 48 hours, the retry happens at 48 hours [4].
- For users already signed in, changes to an existing policy "may not appear for up to 8 hours" [7]. Selective wipe requests are checked every 30 minutes and when the user signs in [1][7].

So when you add a user to the target group on Monday morning, do not judge the result on Monday afternoon. Ask the user to sign out of the app and back in, which is also Microsoft's first fix [7].

## Troubleshooting checklist

Start with **Apps > Monitor > App protection status** for the last sync time [7]. On the phone, open Microsoft Edge and enter `about:intunehelp` to see which policy settings reached each app and to collect logs [2][7]. Microsoft asks for these logs on any support case about app protection [7].

| Symptom | Likely cause | Fix |
|---|---|---|
| No PIN prompt at all | user has no Intune license, or the policy is assigned to a device group | assign the license; assign the policy to a user group [7] |
| Works on iPhone, not on Android | Company Portal missing or outdated | install or update Company Portal [1][7] |
| Policy ignored in one app | app not in the policy, or app does not use the Intune SDK | add the app; check the protected apps list [7] |
| User signed in, still no policy | UPN in the app differs from the Entra UPN | match UPN and primary SMTP address [7] |
| "Save copies" blocked in Word, no save location offered | no managed location configured | configure OneDrive or SharePoint under "Save copies of org data" and target OneDrive too [1][7] |
| Teams Android devices fail | Teams devices do not support app protection | exclude those users or devices, or use filters [1] |
| New user not in reports | reporting delay | wait; reports can take up to 24 hours [7] |

## Worked example: a 60-person firm with BYOD phones

A tax consultancy has 60 employees. Laptops are company-owned and enrolled. Phones are personal, and the partners refuse enrollment. The auditor asked how client data in email is protected on those phones.

**Decisions:**

- Laptops: MDM with compliance policies, already in place.
- Phones: app protection only. Level 2 for all staff, Level 3 for the four partners and the HR lead.
- Apps: Core Microsoft Apps.

**Steps:**

1. Confirm every user has an Intune license and Entra ID P1 [1][10].
2. Create `APP-iOS-L2-AllUsers` and `APP-Android-L2-AllUsers` with Level 2 values, and the two Level 3 policies for a group `APP-L3-HighRisk` [2][3].
3. Assign the Level 2 policies to a pilot group of three IT and office staff for one week.
4. Send a short user note: "Outlook and Teams will ask for a PIN. Your private apps are not affected. You cannot paste client data into WhatsApp."
5. Create the Conditional Access policy for Android and iOS with "Require app protection policy" in report-only mode [5].
6. After a week of clean reports, assign the policies to all users, wait two days for check-ins [4], then switch the Conditional Access policy to On.
7. Change "Mark devices with no compliance policy assigned as" to Not compliant, because the laptops use compliance in Conditional Access [9].

**Result for the auditor:** client data in Outlook, Teams and OneDrive on personal phones is encrypted, PIN-protected, cannot be pasted into personal apps and can be wiped by IT without touching personal data [1][2]. Evidence: the policy export, the App protection status report and the Conditional Access sign-in log.

## Common mistakes

- **Policy without Conditional Access.** The user simply uses the native mail app or a browser. Pair every policy with the grant [1][5].
- **Assigning to device groups.** App protection follows the user. Device group assignments do not apply [7].
- **Leaving Level 1 as the final state.** It still allows data transfer to all apps [2].
- **Editing old approved client app policies.** They are read-only since June 30, 2026. Create new policies with "Require app protection policy" and retire the old ones [5].
- **Forgetting Company Portal on Android.** It is required even without enrollment [1].
- **Expecting instant results.** Retry intervals of 12 hours and policy changes of up to 8 hours are normal [4][7].
- **Mixing MAM products.** Do not combine Intune app protection with another vendor's MAM or container [1].
- **Leaving the compliance default at Compliant.** Devices without a compliance policy then pass a compliance check [9].

## Limits and licensing as of December 2026

- App protection works only in apps that integrate the Intune App SDK or are wrapped with the App Wrapping Tool [1].
- Office mobile apps support SharePoint Online, not SharePoint on-premises [1].
- On iOS, the share extension cannot be controlled without managing the device; Intune encrypts work data before it is shared out [1].
- Users can still move files from Edge to a personal cloud site unless you restrict uploads with Edge's allowed and blocked site lists [1].
- By default there can only be one Global policy per tenant, and the old OneDrive admin center settings for this are no longer updated [1].
- Apps that have not checked in for 90 days may be deregistered from the MAM service [4].
- Windows app protection is limited to Microsoft Edge on unenrolled devices, and not available in sovereign clouds [6].
- Licensing: Intune license per user (Plan 1 is included in Business Premium [12]); Entra ID P1 for Conditional Access; the 2026 Intune additions to EMS E3, Microsoft 365 E3 and E5 are not needed for app protection [10][11].

## FAQ

### What is the difference between Intune MAM and MDM?

MDM manages the whole device after enrollment, including settings, apps and full wipe. MAM, through app protection policies, manages only work apps and their data, needs no enrollment and can wipe only work data [1][8].

### Do app protection policies need device enrollment?

No. They work on enrolled, third-party-managed and unenrolled devices. On Android, the Company Portal app must still be installed to receive the policy [1].

### Can my employer see my personal data with app protection?

App protection policies apply only to the work account in an app. Personal accounts and personal apps are outside the policy, and a selective wipe removes only work data [1][8].

### Which Conditional Access grant should I use with app protection in 2026?

Use "Require app protection policy". The "Require approved client app" grant became read-only on June 30, 2026, and Microsoft says new policies should use only the app protection grant [5].

### Why is my Intune app protection policy not applying?

Check the license, the user group assignment, that the app is targeted, the sign-in account and Company Portal on Android. Then allow for timing: unassigned users retry every 12 hours, and changes can take up to 8 hours [4][7].

### How do I check which app protection settings a phone received?

Open Microsoft Edge on the device and go to `about:intunehelp`. It shows the policy settings per app and lets you collect logs [2][7].

### Does Intune app protection work on Windows?

Yes, in Microsoft Edge on Windows 11 or Windows 10 20H2 or later, for devices that are not MDM enrolled. Pair it with a Conditional Access policy for browser access [6].

### Which data protection level should I start with?

Microsoft recommends Level 2 for most mobile users [2]. We suggest Level 2 for everyone and Level 3 for executives, finance, HR and admins.

## Conclusion and next steps

App protection policies are the most practical way to protect Microsoft 365 data on phones you do not own. They protect the work account inside the app, leave private data alone and give you a selective wipe [1]. The value comes from three choices made together: a clear level per user group [2], assignment to user groups with realistic timing expectations [4][7], and a Conditional Access policy that requires app protection now that the approved client app grant is read-only [5].

**Next steps:**

1. List which users access work data on personal phones and Windows PCs.
2. Pick Level 2 as the default and define your Level 3 group [2].
3. Create one policy per platform, pilot it with IT for a week, then roll it out [2][3].
4. Add the Conditional Access policy in report-only, then switch it on [5].
5. Fix the compliance default if you use device compliance [9].
6. Continue with the next unit on [mail flow rules and OneDrive administration](https://www.m365.fm/learn/course/m365-administration-professional/exchange-mail-flow-onedrive-admin/). If you want to automate Intune reports, the unit 3 article on [Microsoft Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/) shows how to do it with least privilege, since every Intune admin action is backed by a Graph call [8]. The full program is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

**Further reading on m365.fm:** [Let vendors and BYOD in without requiring device compliance](https://www.m365.fm/community/u/mirko-p/blog/let-vendors-and-byod-in-without-requiring-device-compliance/) · [Conditional Access with Intune integration](https://www.m365.fm/community/u/mirko-p/blog/conditional-access-with-intune-integration-complete-security-guide/) · [Getting started with Microsoft Intune](https://www.m365.fm/community/u/mirko-p/blog/getting-started-with-microsoft-intune-a-beginners-roadmap/) · Glossary: [Intune](https://www.m365.fm/entity/intune/) · [Conditional Access](https://www.m365.fm/entity/conditional-access/) · [Device compliance](https://www.m365.fm/entity/device-compliance/) · [Microsoft Edge](https://www.m365.fm/entity/microsoft-edge/) · [Intune Suite](https://www.m365.fm/entity/intune-suite/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. App protection policies overview (last updated April 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/intune-service/apps/app-protection-policy (S)
2. Data protection framework using app protection policies (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/app-management/protection/data-protection-framework (S)
3. How to create and assign app protection policies (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/MEM/intune/apps/app-protection-policies (S)
4. Understand App Protection Policy delivery timing (last updated April 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/mem/intune/apps/app-protection-policy-delivery (S)
5. Migrate approved client app to application protection policy in Conditional Access (last updated May 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/migrate-approved-client-app (S)
6. Require an app protection policy on Windows devices (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/how-to-app-protection-policy-windows (S)
7. Troubleshooting app protection policy deployment in Intune (last updated March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/troubleshoot/mem/intune/app-protection-policies/troubleshoot-app-protection-policy-deployment (S)
8. What is Microsoft Intune? (last updated May 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune (S)
9. Device compliance overview in Microsoft Intune (last updated July 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/device-security/compliance/overview (S)
10. Microsoft Intune licensing (last updated August 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/fundamentals/licensing (S)
11. 2026 Microsoft 365 packaging and pricing updates FAQ. Microsoft Licensing. https://www.microsoft.com/en-us/licensing/news/2026-M365-Packaging-Pricing-Updates-FAQ (S)
12. Microsoft 365 Business Premium. Microsoft. https://www.microsoft.com/en-us/security/business/microsoft365-business-premium (S)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 5 "Intune and app protection". Videos: eC7soZy8O_0 (beginner overview; the "Intune Suite features coming in July 2026" preview is now past, flagged in the licensing section), Vh8y7T5HfmA (identity, app protection, Purview; says "Azure AD" and pairs app protection with the approved client app grant, both flagged), -ZGgdwkXthc (app protection on personal phones; German transcript read, statements consistent with [1]).
- Boundary to unit 4: Conditional Access design, report-only and sign-in log troubleshooting are only linked; this article covers only the app protection grant and the Windows browser policy. Boundary to unit 6: no mail flow or OneDrive lifecycle content.
- Practical guidance without a source is our recommendation and worded as such: decision rule, Level 2/Level 3 split, naming convention, worked example (illustrative firm).
- Volatile: approved client app retirement [5], Intune additions to E3/E5 [11], Windows MAM requirements [6], delivery intervals [4].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 5 section of `microsoft-365-administration-guide.md`, the English video summaries and the German transcript of -ZGgdwkXthc.
- All 11 sources opened today. Re-verified from the big guide: MDM/MAM table [8], requirements and Company Portal [1], three levels and about:Intunehelp [2], compliance defaults and path [9], retirement on June 30, 2026 [5]. New against the big guide: wizard path and Core Microsoft Apps list [3], delivery timing [4], Windows MAM [6], troubleshooting causes and the 8-hour note [7], unlicensed admin access [10], E3/E5 Intune additions and rollout date [11].
- Inconsistency noted: [2] still recommends "Require approved client app" alongside the app protection grant; the article follows [5].
- [4] was opened in its fi-FI locale (same Microsoft Learn page, footer April 14, 2026); the en-us URL is cited for readers.
- Internal links checked in repo data: course page (3x), units 1, 3, 4, 6; blog posts let-vendors-and-byod-in-without-requiring-device-compliance, conditional-access-with-intune-integration-complete-security-guide, getting-started-with-microsoft-intune-a-beginners-roadmap (data/sidebar_related.json); entities intune, conditional-access, device-compliance, microsoft-edge, intune-suite, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion, without the further-reading line): 4150.
- No exam codes, no em dashes, no YouTube links.
- Open: unit 4 and unit 6 articles not yet published (links use slugs from the list); Business Premium inclusion of Intune not stated on [10], so the article tells readers to check their plan; [11] names no per-SKU mapping and no prices.

### Round A: fact check 2026-12-04

- Approved client app grant: [5] confirms read-only state from June 30, 2026, disable/delete still possible, enabled policies still enforced. No change.
- Business Premium: Microsoft's Business Premium page lists Intune Plan 1 and Entra ID P1; added with new source [12].
- Intune Suite: [11] confirms Intune additions to EMS E3, M365 E3/E5 complete by August 1, 2026 and that standalone Intune Suite and add-ons remain on sale; sentence added.
- Word count (`wc -w`, H1 to end of conclusion): 4,229.
- No exam codes, no em dashes, no YouTube links added.

### Round B: critic/SEO/expert 2026-12-04

- Added the Updated/reading-time line and rewrote the About box to the course standard ("This is unit 5 of 20"). Meta lengths, 8 FAQs, two course page links checked; report-only and sign-in logs deferred to unit 4 as intended. Word count updated to 4,250.
