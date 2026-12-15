---
title: "Compliant Network Check in Conditional Access: Setup Guide"
summary: "Use the compliant network check in Conditional Access to block sign-ins that bypass your tenant's Global Secure Access. How to enable and test it."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [global-secure-access, entra-internet-access, conditional-access, token-theft, entra-id]
video: 45pQseecjkQ
video_title: "Why VPNs are Dead: Microsoft Entra Internet Access Explained"
video_date: 2026-12-13
keypoints:
  - "The compliant network check is a Conditional Access condition that confirms a user connects through the Global Secure Access service of your own tenant."
  - "Unlike IP-based named locations, the compliant network check needs no list of egress IP addresses and no VPN hairpinning."
  - "Entra ID enforces the check at sign-in, so a stolen refresh token replayed from a device outside the compliant network is denied."
  - "Without Continuous Access Evaluation, a stolen access token stays valid for its full lifetime, by default 60 to 90 minutes."
  - "The compliant network check is part of Internet Access for Microsoft services, which is included in Microsoft Entra ID P1 and P2."
  - "Turning on Conditional Access signaling creates the named location All Compliant Network locations with the type Network Access."
faq:
  - q: "Does the compliant network check work for users from another tenant?"
    a: "No. Microsoft Learn describes the check as tenant-specific. A policy that requires the compliant network in contoso.com can't be satisfied by a user who connects through the Global Secure Access service of fabrikam.com."
  - q: "Does the policy kick out users who are already signed in?"
    a: "No. An existing session isn't interrupted when the client is disabled. The compliant network condition is evaluated again the next time a sign-in is required, after the app session expires."
  - q: "Can I turn off Conditional Access signaling later?"
    a: "Only after you remove the policies that depend on it. Microsoft Learn warns that users can be blocked from resources if active policies rely on the compliant network check and signaling is disabled. Delete those Conditional Access policies first, then turn signaling off."
  - q: "Do service principals get blocked by this policy?"
    a: "No. Conditional Access policies that target users don't block calls made by service principals. To control those, use Conditional Access for workload identities, and replace service accounts in scripts with managed identities where you can."
  - q: "What about phones with the Global Secure Access client?"
    a: "On iOS and Android, the Global Secure Access client is part of the Microsoft Defender app. Microsoft Learn says to exclude the Defender resources from these policies, following its article on Defender mobile app exclusions."
---

The compliant network check is a Conditional Access condition in Microsoft Entra that confirms a sign-in comes through your tenant's Global Secure Access service. To enable it, turn on Conditional Access signaling in Global Secure Access, then create a Conditional Access policy that blocks every location except **All Compliant Network locations**. Users then need the Global Secure Access client running to sign in.

## What is the compliant network check in Global Secure Access?

The compliant network check is a network condition that confirms a user connects through the Global Secure Access service for a specific tenant. It belongs to Internet Access for Microsoft services, the Microsoft traffic profile of [Global Secure Access](https://www.m365.fm/community/u/mirko-p/blog/what-is-global-secure-access-microsoft-entra/).

The video frames the Global Secure Access client as a security badge: no client, no entry. That is a fair picture. A classic VPN checks you once at the tunnel and then trusts the network. The compliant network check asks Entra ID a narrower question at every sign-in: did this request arrive through our tenant's Global Secure Access edge? If not, Conditional Access can block it.

Microsoft Learn names three properties that matter for planning:

- **No IP lists.** The check is different from IPv4, IPv6, or country locations. You don't maintain egress IP ranges.
- **No hairpinning.** You don't need to route traffic back through a corporate VPN just to keep a known source IP for IP-based policies.
- **Tenant-specific.** Your policy can't be satisfied through another organization's Global Secure Access tenant.

## How does the compliant network check stop token theft?

It stops token replay because a stolen token used from outside your compliant network fails the policy. Entra ID enforces the check on the authentication plane, so a stolen refresh token used to request an access token from an outside device is denied immediately.

This is the attack the video describes: an adversary-in-the-middle phishing page captures the session after the user completes MFA. With a [token theft](https://www.m365.fm/entity/token-theft/) attack, the password and MFA are no longer the barrier, because the attacker already holds a valid token. The compliant network check adds a barrier the attacker can't copy: their device isn't connected to your tenant's Global Secure Access service.

There is one gap to understand. On the data plane, enforcement depends on Continuous Access Evaluation (CAE). Services integrated with Global Secure Access that support CAE, such as Microsoft Graph, reject a replayed access token in near real time. Without CAE, a stolen access token stays valid for its full lifetime, by default 60 to 90 minutes. The check shortens the attacker's window. It doesn't make an already issued access token worthless everywhere.

## Compliant network vs named locations vs compliant device: which control fits?

These controls answer different questions, so you combine them instead of picking one. Microsoft Learn describes combining the compliant network check with other conditions, such as strong authentication and device compliance, as defense-in-depth.

| Control | Question it answers | Maintenance | Weak spot |
|---|---|---|---|
| IP-based named location | Does the request come from a known IP range? | Keep egress IP lists current; remote users often need VPN hairpinning | Shared or changing IPs, off-network users |
| Compliant network check | Does the request come through my tenant's Global Secure Access service? | Deploy and keep the client running | Access tokens without CAE remain valid until they expire |
| Compliant device (Intune) | Is the device managed and compliant? | Intune enrollment and compliance policies | Says nothing about the network path |

My rule of thumb: if you already pay for Microsoft Entra ID P1 and still run IP-based policies for remote workers, the compliant network check is the first replacement to test.

## What do you need before you enable the compliant network check?

You need the right roles, a Microsoft Entra ID license, and the Global Secure Access client on every device the policy covers.

- **License:** Internet Access for Microsoft services is included in Microsoft Entra ID P1 or P2. The Microsoft Learn feature table lists the compliant network check under the Entra ID P1/P2 license (Microsoft traffic profile), so you don't need a separate Microsoft Entra Internet Access, Private Access or Microsoft Entra Suite license for it.
- **Roles:** Global Secure Access Administrator to manage Global Secure Access, and Conditional Access Administrator to turn on signaling and create the policy.
- **Client:** The Global Secure Access client must be installed and running, unless users sit behind a configured remote network. Clients exist for Windows, macOS, iOS, and Android.

## How do you enable the compliant network check step by step?

First turn on signaling, then create the Conditional Access policy. The steps follow Microsoft Learn.

**Turn on Conditional Access signaling**

1. Sign in to the Microsoft Entra admin center with both roles active.
2. Go to **Global Secure Access** > **Settings** > **Session management** > **Adaptive access**.
3. Turn on **Enable Conditional Access Signaling for Microsoft Entra ID**.
4. Go to **Entra ID** > **Conditional Access** > **Named locations** and confirm that **All Compliant Network locations** exists with the location type **Network Access**.

**Create the policy**

1. Go to **Entra ID** > **Conditional Access** and select **Create new policy**.
2. Under **Users**, include **All users** and exclude your emergency access accounts.
3. Under **Target resources**, include **All resources (formerly 'All cloud apps')**. If devices enroll in Intune, exclude **Microsoft Intune Enrollment** and **Microsoft Intune** to avoid a circular dependency.
4. Under **Network**, set **Configure** to **Yes**, include **Any location** and exclude **All Compliant Network locations**.
5. Under **Grant**, select **Block access**.
6. Set **Enable policy**, then select **Create**.

You don't need to exclude the Global Secure Access resources yourself. Microsoft Learn states they are excluded automatically when the compliant network condition is used.

My recommendation: create the policy in [report-only mode](https://www.m365.fm/entity/conditional-access-report-only-mode/) first and check the sign-in logs for a week. Devices without the client, kiosk machines, and mobile users show up there before they open help desk tickets.

## How do you test the compliant network check policy?

Disable the client and try a new sign-in. On a device with the client running, open myapps.microsoft.com or another app that uses Entra single sign-on. Then right-click the Global Secure Access icon in the Windows tray, select **Disable** and open a different app, such as the Azure portal. The sign-in should fail with "You can't access this right now."

If a legitimate user hits that screen in production, the usual causes are a stopped client or a device outside the pilot group. The [AADSTS53003 troubleshooting guide](https://www.m365.fm/community/u/mirko-p/blog/aadsts53003-blocked-by-conditional-access-how-to-fix/) walks through reading the sign-in log to find which policy blocked the request.

## Sources

- [Enable compliant network check with Conditional Access (Microsoft Learn)](https://learn.microsoft.com/entra/global-secure-access/how-to-compliant-network)
- [What is Global Secure Access? Licensing overview (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
