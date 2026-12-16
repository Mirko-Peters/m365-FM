---
title: "Is Microsoft 365 Down? How to Tell an Outage From a Local Problem"
summary: "Is Microsoft 365 down or is it just you? Check Service health and the public status page, read issue type and origin, then test your network before you wait."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [microsoft-365-admin-center, microsoft-365, teams, exchange-online, microsoft-365-message-center]
video: eTndl8atQrY
video_title: "Microsoft 365 Service Health: Is it Down or is it You?"
video_date: 2026-12-06
keypoints:
  - "Service health in the Microsoft 365 admin center (Health > Service health) lists the problems Microsoft has confirmed for the services your tenant uses."
  - "If you can't sign in to the admin center, Microsoft points to the public status page at status.cloud.microsoft and the @MSFT365status account on X."
  - "Microsoft does not treat interruptions caused by third-party providers or by changes in your own environment as service incidents."
  - "The Issue origin field on each issue shows whether the problem was found at Microsoft or in your environment."
  - "If a problem is not listed, Report an issue lets Microsoft compare your report with data from other organizations; the Reported issues tab tracks it."
  - "The Microsoft 365 network connectivity test at connectivity.m365.cloud.microsoft checks egress distance, DNS, proxy and front door selection from a user's location."
faq:
  - q: "How long after an outage starts does it appear in Service health?"
    a: "Service health shows issues Microsoft has confirmed, so there can be a gap at the start of an outage. If many users fail at once and the page is still green, keep checking the status page, run your local tests in parallel and use Report an issue if nothing appears."
  - q: "Can a regular user check whether Microsoft 365 is down?"
    a: "Service health requires an admin role, such as Service Support admin or Helpdesk admin. Without one, the public status page at status.cloud.microsoft and the @MSFT365status account on X are the official places to look."
  - q: "How often does Microsoft update an active incident?"
    a: "The Microsoft 365 service description says incident updates are provided hourly, unless the Service health post states a different cadence. Refreshing every few minutes rarely shows anything new, so set up email notifications for the issue instead."
  - q: "Will I get a root cause report after a Microsoft 365 outage?"
    a: "For incidents with broad and noticeable impact across many organizations, Microsoft delivers a preliminary post-incident review in Service health within 48 hours of resolution and a final one within five business days. Smaller incidents get a closure summary instead."
  - q: "Can Microsoft 365 be down for only part of my organization?"
    a: "Yes. An advisory means a problem affects some users while the service is still available, so one colleague can work normally while another cannot. Read the User impact line on the issue to see who is affected."
---

To check whether Microsoft 365 is down, open **Health > Service health** in the Microsoft 365 admin center and look for an incident or advisory on the affected service. If you can't sign in, use the public status page at status.cloud.microsoft. If both are clear, treat the problem as local and test your network, identity and client.

Below is the triage order I use when Teams, Outlook or SharePoint fails for more than one person. For a tour of the Service health page itself, see [Microsoft 365 Service Health: Incidents, Advisories and Alerts](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-service-health-explained-incidents-advisories-alerts/).

## Where can you check if Microsoft 365 is down right now?

Microsoft's own channels for confirmed issues are Service health, the public status page and one X account. Only Service health is specific to your tenant.

1. **Service health:** sign in at admin.microsoft.com, then go to **Health** > **Service health**, or select the **Service health** card on the Home dashboard. People with the Service Support admin or Helpdesk admin role can view it, so you don't need Global Administrator rights.
2. **Public status page:** if sign-in to the [Microsoft 365 admin center](https://www.m365.fm/entity/microsoft-365-admin-center/) fails, Microsoft Learn points to status.cloud.microsoft for known issues that block tenant sign-in.
3. **@MSFT365status on X:** Microsoft uses this account for information on certain events.

Third-party "is it down" sites usually aggregate user reports and know nothing about your tenant.

## Service health is green, so why is Microsoft 365 not working?

A green page means Microsoft has not confirmed a problem. It does not mean your problem is not real.

Microsoft is explicit about the scope: interruptions caused by third-party service providers, or changes made within a customer-managed environment, are not considered service incidents. Many common causes never appear on the page: an expired license, a Conditional Access policy change, a proxy rule, a DNS change, a broken VPN client or one user's outdated app.

There is also a timing gap. The page shows what Microsoft has confirmed, so in the first minutes of a real outage it can still look calm.

**My rule of thumb:** a green page rules out one suspect. It does not close the case.

## How can you tell if it's Microsoft 365 or just you?

Read the issue type and issue origin, then compare who is affected with your own setup.

| Signal | Points to Microsoft | Points to your side |
|---|---|---|
| Service health | Incident or advisory listed for the service | Nothing listed while users keep failing |
| Issue origin field | Found at Microsoft | Found in your environment |
| Overview section | Active issues Microsoft is working on | Issues for your organization to act on |
| Who is affected | Users in several locations and networks | One site, one department or one device type |
| Recent changes | None on your side | Policy, network, license or client changes in the last day |
| Network test | Clean results | High latency, distant egress, proxy or interception flagged |

The **Issue origin** field is the most direct answer: Microsoft Learn describes it as an indication of whether the issue was found at Microsoft or in your environment. The **Issues for your organization to act on** list only appears when Microsoft detects something in your environment that needs your action. If you see an entry there, waiting will not fix it.

An **advisory** means some users are affected but the service is still available, often with a workaround. An **incident** means the service or a major function is unavailable, for example users cannot send or receive email or cannot sign in. The **User impact** line on each issue describes who is affected.

## What should you check locally when Service health is green?

Test the path between your users and Microsoft, then the service-specific functions. Microsoft provides free tools for both.

- **Microsoft 365 network connectivity test** (connectivity.m365.cloud.microsoft): run it from an affected user's location. It flags network egress more than 500 miles (800 km) away, distant DNS resolvers, proxies, VPN split tunneling, Teams packet loss, latency and jitter, and TLS interception on required endpoints. Signed-in test reports are shared with your administrators.
- **Microsoft Remote Connectivity Analyzer** (testconnectivity.microsoft.com): simulates client logon and mail flow from the internet for Exchange Online, Teams and Copilot, and returns success, warning or fail results with guidance. It needs an admin account that can authenticate against the tested service. It does not support GCC or GCC High.
- **Admin center diagnostics:** select the **Help & Support** button in the admin center, describe the problem and select **Run tests**. For Teams there are diagnostics such as Teams Sign-In, Teams Federation and Teams presence. They cannot change your tenant.

If only Teams is affected and the client reports no connection, the steps in [Teams No Internet Connection: Fix Sign-In and Connection Problems](https://www.m365.fm/community/u/mirko-p/blog/teams-not-working-fix-sign-in-and-connection-problems/) cover the client side.

**My recommendation:** run the connectivity test from one affected and one unaffected location. Two results side by side usually show whether the difference is the network.

## What if the outage is not listed in Service health?

Use **Report an issue** on the Service health page. Microsoft compares your report with data and reports from other organizations to see how widespread the issue is and whether it originated with the service. If it did, Microsoft adds it as a new incident or advisory that you can follow. The **Reported issues** tab shows everything your tenant has reported and its status.

Report early. It also gives you a record if you later open a support case.

## What should you do during a confirmed outage?

Tell users, stop local troubleshooting and let updates come to you.

- **Communicate:** for an incident, send a short note that the problem is on Microsoft's side, with the issue ID and the user impact line.
- **Subscribe:** use **Manage notifications for this issue** to get email updates for up to two addresses per admin account.
- **Pace yourself:** Microsoft provides incident updates hourly unless the post states otherwise.
- **Follow up:** for broad incidents, a preliminary post-incident review arrives in Service health within 48 hours of resolution and a final one within five business days.

Planned maintenance is not shown in Service health. Microsoft announces it in Message center no later than five days in advance. Whether an outage counts against the service level agreement is a separate question, covered in [Microsoft 365 SLA: What It Covers in an Outage and What to Do](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-sla-outage-resilience/).

## What is the quick checklist: is Microsoft 365 down or is it you?

1. Service health, then status.cloud.microsoft if the admin center fails.
2. Read issue type, issue origin and user impact.
3. Nothing listed: map who is affected and what changed recently.
4. Run the network connectivity test and Remote Connectivity Analyzer.
5. Still unclear: Report an issue, then open a support case.

Bookmark the status page and both test tools before the next outage.

## Sources

- [How to check Microsoft 365 service health (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/enterprise/view-service-health)
- [Service health and continuity (Microsoft 365 service description)](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/service-health-and-continuity)
- [Microsoft 365 network connectivity test tool (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/enterprise/office-365-network-mac-perf-onboarding-tool)
- [Microsoft Remote Connectivity Analyzer (Microsoft Learn)](https://learn.microsoft.com/connectivity-analyzer/exchange-remote-connectivity-analyzer-tool)
- [Self-help diagnostics for Teams administrators (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/microsoftteams/teams-administration/admin-self-help-diagnostics)
