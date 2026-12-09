---
title: "Intune App Protection Policies: Work vs Personal Data Explained"
summary: "Intune app protection policies keep work data inside managed apps on phones, follow the work account instead of the device, and leave personal data untouched."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [intune, mobile-application-management, conditional-access, microsoft-entra, microsoft-authenticator]
video: "-ZGgdwkXthc"
video_title: "Microsoft Intune App Protection: Work vs. Personal Data Explained"
video_date: 2026-12-01
keypoints:
  - "An Intune app protection policy is a set of rules that keeps an organization's data safe or contained in a managed app, without managing the device."
  - "Intune applies the rules only in a work context: when a work or school account is signed in, or a file comes from a corporate location such as work OneDrive."
  - "Typical controls are an app PIN, encryption, blocking copy and paste into personal apps, and a selective wipe that removes only company data."
  - "Users need a Microsoft Entra account, an Intune license, membership in a targeted group, and must sign in to the app with the work account."
  - "Intune device-only licenses don't support app protection policies or Conditional Access."
  - "Conditional Access with the Require app protection policy grant blocks sign-in from apps that don't carry a policy."
faq:
  - q: "Can my employer see my photos or personal messages with app protection?"
    a: "No. Microsoft states that Intune applies app protection policies only in a work context, so company data is protected without touching personal data. The policy acts on data in apps where your work account is signed in. Your photos, personal email accounts and other apps are outside its reach."
  - q: "What happens to my phone when I leave the company?"
    a: "The admin can run a MAM selective wipe, which removes company app data from the managed apps only. The app checks for the wipe request when it starts and signs in with the work account, and every 30 minutes while it is in use. Full device wipe is only possible on MDM-enrolled devices."
  - q: "Why do I have to install Company Portal or Authenticator if my phone isn't enrolled?"
    a: "On Android, the Intune Company Portal must be installed to receive app protection policies, even without enrollment. If Conditional Access requires an app protection policy, the device must be registered in Entra ID through a broker app: Authenticator on iOS, Company Portal on Android."
  - q: "Do app protection policies work on Windows?"
    a: "Microsoft documents app protection policies for Windows that focus on Microsoft Edge. The Entra Conditional Access grant documentation still describes them as generally available for iOS and Android and in preview for Microsoft Edge on Windows. For full Windows laptops, device management with Intune is still the main tool."
  - q: "Why does the PIN prompt keep coming back?"
    a: "The admin sets how many minutes pass before the app rechecks access requirements. The timer is rolling and resets when the app leaves the foreground, so an idle app asks again. On Android the timer also resets on reboot; on iOS a reboot has no effect."
---

Intune app protection policies are rules that keep work data inside approved apps on a phone without taking control of the device. Microsoft defines them as policies that ensure an organization's data "remains safe or contained in a managed app." They apply only when a work account or work file is involved, so personal apps and data on the same phone stay untouched.

A PIN prompt in work Outlook does not mean the company now manages the whole phone. This article shows where the line between work and personal data sits, what admins can and can't do, and when app protection alone is not enough.

## What are Intune app protection policies?

An app protection policy is a set of rules attached to an app and a user's work identity, not to the device. Microsoft also calls this approach mobile application management (MAM), and a managed app is one where Intune applies these policies.

Typical rules include:

- **Access:** an app PIN or biometric check before work data opens, a maximum number of PIN attempts, and an offline grace period.
- **Data transfer:** blocking copy and paste from work apps into personal apps, and allowing work files to open only in other managed apps.
- **Encryption:** work data in the app is encrypted.
- **Conditional launch:** blocking jailbroken or rooted devices and requiring a minimum OS version.

## How do app protection policies separate work and personal data?

They follow the account and the data's origin. Microsoft states that Intune applies policies "only in a work context," which protects company data "without touching personal data."

Two mechanisms make this work:

1. **Multi-identity apps.** Outlook, Teams or OneDrive can hold a work and a personal account side by side. The Intune SDK applies the rules only to the work or school account. If a personal account is signed in, its data is left alone.
2. **Data location.** Microsoft's own example: a new document started in Word is personal context, so no policy applies. Once the user saves it to the corporate OneDrive account, it becomes corporate context and the rules apply.

The same user therefore sees a PIN prompt in work Outlook and nothing in a personal mail account on the same phone.

## App protection vs device management: what is the difference?

App protection controls data inside apps. Device management (MDM) enrolls and controls the device itself. They solve different problems and often run side by side.

| Question | App protection (MAM) | Device management (MDM) |
|---|---|---|
| What is managed | Work data inside supported apps | The whole device |
| Device enrollment | Not required | Required |
| Typical fit | Personal phones (BYOD) | Company-owned devices |
| Deploy apps, Wi-Fi, VPN, certificates | No | Yes |
| Wipe | Selective wipe of company app data | Full or selective device wipe |
| Personal data visible to IT | No | Device-level inventory |

My rule of thumb: use app protection when the device belongs to the employee, and add device management only where the company owns the hardware or needs device-level settings. Both can target the same user. For the basics of Intune itself, see [Microsoft Intune explained simply](https://www.m365.fm/community/u/mirko-p/blog/microsoft-intune-explained-simply/).

## What do users and admins need?

Microsoft lists four user requirements: a Microsoft Entra account, an Intune license on that account, membership in a security group targeted by the policy for that app, and signing in to the app with the Entra account.

A few details catch people out:

- **Licensing.** Intune device-only licenses don't support app protection policies or Conditional Access. Most organizations get Intune through a Microsoft 365 bundle such as E3 or E5. Word, Excel and PowerPoint also need a Microsoft 365 Apps license that includes the mobile apps, and Outlook needs an Exchange Online mailbox.
- **Android.** The Intune Company Portal must be installed to receive policies, even without enrollment. Microsoft also requires Android devices to be registered with Microsoft Entra ID to keep receiving MAM policy for Microsoft 365 apps.
- **Supported apps.** A policy only reaches apps built for it. Microsoft's protected apps list includes Outlook, Teams, OneDrive, Word, Excel, PowerPoint, OneNote, SharePoint, Edge and To Do. Line-of-business apps can add support with the Intune App SDK or the App Wrapping Tool.

## Which protection level should you start with?

Microsoft's data protection framework defines three levels:

- **Level 1, enterprise basic:** PIN, encryption and selective wipe, plus basic checks such as blocking jailbroken or rooted devices.
- **Level 2, enterprise enhanced:** adds data transfer restrictions and a minimum OS version.
- **Level 3, enterprise high:** adds stricter data transfer rules, stronger PIN settings and Mobile Threat Defense.

Microsoft says level 2 applies to most mobile users who access work or school data, and I agree: start most users there. Level 1 protects data at rest but still lets users paste work content into any app, which is the leak most companies actually worry about.

## What are the limits of Intune app protection policies?

App protection is a narrower boundary than many expect. These are the documented limits:

- **No device-level settings.** On unenrolled devices, apps aren't deployed, and certificate profiles, Wi-Fi and VPN settings aren't provisioned.
- **iOS share sheet.** The share extension can still open work data in unmanaged apps. Intune encrypts the corporate data before it leaves, so it can't be opened outside the managed app.
- **Selective wipe is not instant.** The app must start and sign in with the work account, or check during use every 30 minutes.
- **Unsupported apps sit outside the fence.** An app without the Intune SDK ignores the policy.
- **Windows is a smaller story.** On Windows, app protection focuses on Microsoft Edge, and the Entra grant documentation still lists it as in preview, while iOS and Android are generally available.

## Do you need Conditional Access with app protection policies?

Yes, if company data must be reachable only from apps that carry a policy. On its own, a policy protects data only in apps that already carry it. Conditional Access closes the gap. The **Require app protection policy** grant lets a user reach selected cloud apps only from a client app that has an Intune app protection policy.

This grant needs the device registered in Entra ID through a broker app: Microsoft Authenticator on iOS or Company Portal on Android. The older **Require approved client app** grant is being retired, and Microsoft Learn is not consistent on the date. The grant reference still says early March 2026. The migration guide extends the date to June 30, 2026 and says the grant and every policy that uses it then become read-only: admins can't create or edit such policies, only disable or delete them, while enabled policies keep being enforced. Check the migration guide for the current status. For new policies, Microsoft says to use only Require app protection policy. Microsoft's setup guides start a new [Conditional Access](https://www.m365.fm/entity/conditional-access/) policy in report-only mode, so check its effect in the sign-in logs before you switch it on.

For a worked setup with one app, read [Intune app protection policies for the SharePoint app without device enrollment](https://www.m365.fm/community/u/mirko-p/blog/intune-app-protection-policies-sharepoint-app-without-device-enrollment/). If vendors and personal laptops are the problem, see [limit access instead of requiring device compliance](https://www.m365.fm/community/u/mirko-p/blog/let-vendors-and-byod-in-without-requiring-device-compliance/).

## Sources

- https://learn.microsoft.com/en-us/intune/intune-service/apps/app-protection-policy
- https://learn.microsoft.com/en-us/intune/app-management/ref-protected-apps
- https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/licenses
- https://learn.microsoft.com/en-us/intune/intune-service/apps/app-protection-framework
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-grant
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/migrate-approved-client-app
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-windows-app-protection
