---
title: "What Is Microsoft Edge for Business? Profiles, Controls, Copilot"
summary: "Microsoft Edge for Business is the managed work mode of Edge. It turns on with an Entra ID sign-in, needs no install and splits work and personal windows."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [microsoft-edge, intune, conditional-access, dlp, copilot-chat, microsoft-defender-smartscreen]
video: QsFDapGuTxY
video_title: "Microsoft Edge for Business: What You Need to Know"
video_date: 2026-12-07
keypoints:
  - "Microsoft Edge for Business is not a separate download. It turns on when a user signs in to Edge with a Microsoft Entra ID work or school account."
  - "Work and personal windows keep their own favorites, caches and storage, and no link is created between the Entra ID account and the personal Microsoft account."
  - "The personal window is a lightly managed profile: security, compliance and Edge update policies still apply to it."
  - "Automatic switching from personal to work is on by default, while switching from work to personal is off by default."
  - "The Microsoft Edge management service lives in the Microsoft 365 admin center under Settings > Microsoft Edge and needs Edge 115.0.1901.7 or later."
  - "Edge management service policies are overridden by conflicting Group Policy or MDM policies on the device unless an override policy is set."
  - "Microsoft supports Internet Explorer mode in Edge through at least 2029 and promises at least one year of notice before it ends."
  - "Microsoft Defender Application Guard for Edge is deprecated and is no longer available starting with Windows 11, version 24H2."
faq:
  - q: "Does Microsoft Edge for Business cost extra?"
    a: "No separate purchase is described for the browser itself. Edge for Business turns on with an Entra ID sign-in and is generally available on managed devices in Edge 116 or later. Some data protection features are licensed separately: watermark protection lists Microsoft 365 E5 or E3, and protected clipboard lists E5 or E3 with Intune MAM, depending on the scenario."
  - q: "Can I turn off the personal window completely?"
    a: "Yes. Microsoft Learn points to the policies for restricting which accounts can be used to sign in to Microsoft Edge. With those set, users only get the work browser."
  - q: "Will users lose their bookmarks when Edge for Business turns on?"
    a: "No. Microsoft Learn says passwords, favorites and other data tied to the work profile are kept in Edge for Business. The Edge for Business icon replaces the Edge icon in the taskbar and shortcuts."
  - q: "Does Edge for Business work on devices the company doesn't own?"
    a: "Yes, through Intune mobile application management. MAM for Windows requires Windows 11 22H2 (build 22621) or later, Intune 2309 or higher and Edge 117.0.2045.31 or higher. iOS and Android are managed through Intune MAM as well."
  - q: "How long does a policy change take to reach the browser?"
    a: "It depends on the feature. Microsoft Learn says Copilot Mode settings can take up to 90 minutes to reach targeted devices, and protected clipboard needs about one hour for browser policies and up to a day for full propagation. Check the result on the device at edge://policy."
---

Microsoft Edge for Business is the work mode of the Microsoft Edge browser. It turns on when a user signs in with a Microsoft Entra ID work or school account, and it splits browsing into a managed work window and a separate personal window. Nothing new is installed. IT controls the work side through Intune, Group Policy or the Edge management service.

In short, Edge for Business is regular Edge plus a set of IT policies that attach to a work sign-in. The rest of this article covers how it turns on, how the two windows differ, who sets the rules, and what security and Copilot controls come with it.

## How does Microsoft Edge for Business turn on?

There is no separate download. Microsoft Learn says Edge for Business is enabled by signing in to the browser with a Microsoft Entra ID account and is generally available on managed devices in Edge 116 or later.

When it turns on, the Edge for Business icon replaces the Edge icon on the taskbar and in shortcuts. Existing data isn't wiped. Passwords, favorites and other data tied to the work profile are kept in Edge for Business.

## How do the work and personal profiles in Edge for Business differ?

The work window is tied to the Entra ID account and fully managed by IT. The personal window is tied to a personal Microsoft account and is lightly managed.

| | Work window | Personal window |
|---|---|---|
| Account | Microsoft Entra ID (work or school) | Personal Microsoft account |
| Who sets the rules | IT, through policies | The user, within baseline policies |
| Policies that apply | All configured Edge policies | Security, compliance and Edge update policies |
| Favorites, cache, storage | Separate | Separate |
| Copilot Chat enterprise data protection | Yes (Entra ID sign-in) | No (personal account) |

Microsoft Learn states that work and personal data are not shared between the windows and that no link is created between the Entra ID account and the Microsoft account.

### How does automatic profile switching work?

Switching from personal to work is on by default, so a work site opened in the personal window can move to the work window. Switching from work to personal is off by default, and users can turn it on. Per-site choices are stored under **Profile preferences for sites** at `edge://settings/profiles/multiProfileSettings`.

If an organization wants no personal window at all, it uses the policies that restrict which accounts can sign in to Microsoft Edge.

## Who controls Microsoft Edge for Business settings?

IT controls the work window with policies, and the user controls the personal window. Admins typically use one of three tools:

- **Microsoft Intune** for device-managed and MAM scenarios.
- **Group Policy** with the Edge administrative template.
- **Microsoft Edge management service** in the Microsoft 365 admin center under **Settings > Microsoft Edge**. It requires the Microsoft Edge Administrator role, supports Windows, macOS, iOS and Android, and needs Edge 115.0.1901.7 or later. It isn't available to GCC customers.

Cloud policies from the management service are assigned to Microsoft Entra groups and only reach users who are signed in to Edge. The detail most admins miss: **a conflicting GPO or MDM policy on the device wins over the management service**, unless you set `EdgeManagementPolicyOverridesPlatformPolicy`. Extension requests and organization branding are cloud-only features of the service.

My rule of thumb: pick one primary tool per setting, because a setting configured in several tools is hard to trace and the device policy wins.

## What is Internet Explorer mode in Edge for Business?

IE mode lets Edge render legacy sites with the Trident MSHTML engine from IE11 while modern sites use Chromium. Only sites you configure by policy use IE mode: either listed in the Enterprise Mode Site List or caught by **Send all intranet sites to Internet Explorer**. An IE logo on the left side of the navigation bar shows when a page runs in IE mode.

Microsoft commits to supporting IE mode through at least 2029 on supported operating systems, with at least one year of notice before it ends. My recommendation: treat that date as a migration deadline, not as permission to keep the site list growing.

## How do admins manage extensions in Edge for Business?

The Edge management service offers four installation policies per extension: Allow, Block, Force (installed, users can't remove it) and Normal (installed, users can disable it).

Beyond allow and block lists, admins can block extensions that require specific permissions and set **blocked hosts** so extensions can't touch sensitive sites. In Group Policy the same controls sit in `ExtensionSettings` with `blocked_permissions` and `runtime_blocked_hosts`. If you block extensions, users can request access, and requests appear on the **Requests** tab within up to 24 hours.

## Which security features does Edge for Business add?

| Feature | What it does | Status and requirements |
|---|---|---|
| Microsoft Defender SmartScreen | Warns about and blocks known malicious sites and downloads | Built in |
| Conditional Access | Grants or blocks access based on identity and device signals | Microsoft Entra ID P1 or higher |
| Microsoft Purview DLP | Stops sensitive content from leaving, including in Copilot Chat summaries | Microsoft Purview licensing |
| Watermark protection | Overlays "Confidential – Don't share", user name and time on content with a DLP restriction | Preview, Edge 142+, Microsoft 365 E5 or E3 |
| Protected clipboard | Blocks pasting data outside an admin-defined trusted boundary | Preview, E5 path or E3 with Intune MAM |

Microsoft Defender Application Guard is deprecated for Edge for Business, and starting with Windows 11, version 24H2, it is no longer available. Don't plan new isolation designs around it.

For the endpoint side of DLP, see [why an Endpoint DLP policy may not enforce](https://www.m365.fm/community/u/mirko-p/blog/endpoint-dlp-policy-not-enforcing-checklist/).

## How does Copilot work in Edge for Business?

When a user is signed in with a Microsoft Entra account, Copilot Chat in the Edge sidebar runs with enterprise data protection, shown by a green shield. Admins control page context with `EdgeEntraCopilotPageContext` and can remove the sidebar entirely with `HubsSidebarEnabled`, which also blocks all other sidebar apps.

**Copilot Mode** is a separate, admin-enabled experience. Microsoft Learn lists it as public preview, enabled through the `CopilotMode` setting on the **Copilot** tab of the Edge management service. Agent Mode is only mentioned as an upcoming capability. If you're unsure which Copilot your users get without a paid license, read [Copilot Chat vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/is-copilot-free-in-outlook-and-word-copilot-chat-vs-microsoft-365-copilot/).

## How do you roll out Microsoft Edge for Business?

Because Edge already ships with Windows, rollout is mostly sign-in plus policy. For personal or contractor devices, Intune MAM for Windows protects work data without enrolling the device; it needs Windows 11 22H2 or later, Intune 2309 or higher and Edge 117.0.2045.31 or higher.

My recommendation: start with a pilot group in the Edge management service, verify every setting at `edge://policy`, and only then decide whether the personal window stays.

More context: the [Microsoft Edge](https://www.m365.fm/entity/microsoft-edge/) and [Conditional Access](https://www.m365.fm/entity/conditional-access/) entity pages.

## Sources

- [Microsoft Edge for Business (Microsoft Learn)](https://learn.microsoft.com/deployedge/microsoft-edge-for-business)
- [Microsoft Edge management service (Microsoft Learn)](https://learn.microsoft.com/deployedge/microsoft-edge-management-service)
- [Extensions management in the Edge management service (Microsoft Learn)](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-management-service-extensions)
- [Use group policies to manage Microsoft Edge extensions (Microsoft Learn)](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-manage-extensions-policies)
- [What is Internet Explorer mode? (Microsoft Learn)](https://learn.microsoft.com/en-us/DeployEdge/edge-ie-mode)
- [Internet Explorer and Microsoft Edge lifecycle FAQ (Microsoft Learn)](https://learn.microsoft.com/lifecycle/faq/internet-explorer-microsoft-edge)
- [Microsoft Defender Application Guard in Edge (Microsoft Learn)](https://learn.microsoft.com/deployedge/microsoft-edge-security-windows-defender-application-guard)
- [Watermark protection (Microsoft Learn)](https://learn.microsoft.com/en-us/deployedge/microsoft-edge-management-watermark-protection)
- [Protected clipboard (Microsoft Learn)](https://learn.microsoft.com/deployedge/microsoft-edge-management-protected-clipboard)
- [Copilot Chat in Microsoft Edge (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/edge)
- [Copilot Mode in the Edge management service (Microsoft Learn)](https://learn.microsoft.com/deployedge/microsoft-edge-management-service-copilot-mode)
