---
title: "Microsoft 365 Service Health: Incidents, Advisories and Alerts"
summary: "Microsoft 365 service health shows known problems with Teams, Exchange and more. Find it in the admin center under Health > Service health, and set up alerts."
status: approved
publish: true
author: mirko-p
date: 2026-12-02
render: v2
topics: [microsoft-365-admin-center, microsoft-365-message-center, microsoft-365, teams, exchange-online]
video: 7ldV-pv6fIU
video_title: "Microsoft 365 Service Health - Simply Explained"
video_date: 2026-11-08
keypoints:
  - "Service health shows whether Microsoft 365 services such as Teams, Exchange Online and SharePoint have a known problem."
  - "Find it in the Microsoft 365 admin center under Health > Service health. Service Support admins and Helpdesk admins can view it."
  - "An advisory affects some users while the service is still available. An incident means the service or a major function is unavailable."
  - "Email notifications go to up to two addresses per admin, for all issues or for a single issue you follow."
  - "Planned maintenance is not shown in Service health. It is announced in Message center."
faq:
  - q: "Does Service health show planned maintenance?"
    a: "No. Planned maintenance and upcoming changes are announced in Message center, mainly in the Plan for change category. Service health is about what is broken now."
  - q: "Can I see past Microsoft 365 incidents?"
    a: "Yes. The Issue history tab shows resolved issues from the last 7 or 30 days. Once a post-incident report is published, the issue status shows it, with root cause and next steps."
  - q: "Who can see Microsoft 365 service health?"
    a: "Admins can view it in the Microsoft 365 admin center. Microsoft Learn notes that people with the Service Support admin and Helpdesk admin roles can view service health, so you don't need to give Global Administrator rights to helpdesk staff."
  - q: "What does Extended recovery mean in Service health?"
    a: "Microsoft is rolling out the fix to most users, but it takes time to reach all systems, or a temporary fix is in place. Service restored follows once the underlying problem is resolved."
  - q: "What if I can't sign in to the admin center during an outage?"
    a: "Microsoft Learn points to the public service status page for issues that prevent sign-in to your tenant, and to the @MSFT365status account on X for information on certain events."
---

Microsoft 365 Service health is the page in the Microsoft 365 admin center (Health > Service health) that shows whether Microsoft already knows about a problem with Teams, Exchange Online, SharePoint and other services. When Teams won't load for your whole floor, it answers the question "is it our network or Microsoft?" within a minute, before anyone opens a ticket or starts rebooting laptops.

Everything here follows the Microsoft Learn article on checking service health, linked at the end.

## What is Microsoft 365 Service health?

Service health is a page in the Microsoft 365 admin center that shows the current state of Microsoft's cloud services for your tenant: Exchange Online, Microsoft Teams, SharePoint, OneDrive, Office on the web, Dynamics 365 and more. If Microsoft knows about a problem and is working on it, you see it here, together with a running log of updates.

The point is speed. If the issue is already listed, you know it is not your configuration, you can tell users what is happening and you can stop troubleshooting something you cannot fix.

## How do you check Microsoft 365 service health?

1. Sign in to the Microsoft 365 admin center at admin.microsoft.com with an admin account.
2. In the left navigation, go to **Health** > **Service health**. Alternatively, select the **Service health** card on the Home dashboard.

You don't need Global Administrator rights. Microsoft Learn notes that people with the **Service Support admin** and **Helpdesk admin** roles can view service health, which is usually the better choice for helpdesk staff. The Microsoft 365 Admin mobile app also shows Service health and can send push notifications.

## What you see on the page

- **Overview** (default) lists all services, their health state and active incidents or advisories.
- **Issues for your organization to act on** appears only when Microsoft detected a problem in your environment that needs your action.
- **Active issues Microsoft is working on** lists current incidents and advisories.
- **Issue history** shows resolved issues from the last 7 or 30 days.
- **Reported issues** shows problems your tenant reported with **Report an issue**.

Select an issue title to open its details: ID, last update, estimated start time, affected services, issue type, origin, status, user impact and the full feed of updates.

## What is the difference between an incident and an advisory?

Microsoft uses two levels of bad news:

- **Advisory:** Microsoft is aware of a problem that affects some users, but the service is still available. There is often a workaround, and the problem can be intermittent or limited in scope.
- **Incident:** a critical issue. The service or a major function is unavailable, for example users cannot send or receive email or cannot sign in. Incidents have noticeable impact on users.

## Status definitions

Each issue carries a status that tells you where Microsoft is in the process:

| Status | What it means |
|---|---|
| Investigating | Microsoft is aware of a potential issue and gathering information. |
| Service degradation | An issue is confirmed that might affect use of a service or feature, for example slowness or intermittent interruptions. |
| Service interruption | Users can't access the service. The issue is significant and reproducible. |
| Restoring service | The cause is known and corrective action is in progress. |
| Extended recovery | The fix is rolling out to most users but takes time to reach all systems, or a temporary fix is in place. |
| Investigation suspended | Microsoft needs more information or logs from customers. |
| Service restored | The underlying problem is resolved. |
| False positive | The service is healthy, or the cause was outside the service. |
| Post-incident report published | A report with root cause and next steps is available for the issue. |

## How do you get service health email alerts?

Nobody should stare at a dashboard all day. On the Service health page, select **Customize** > **Email**, turn on **Send me email notifications about service health**, and choose:

- up to two email addresses,
- whether you want incidents, advisories or both,
- which services you want to hear about.

You can also follow a single active issue with **Manage notifications for this issue**. The two-address limit applies per admin account, so a shared team mailbox or distribution list is a practical target. Under **Customize** > **Custom view** you can also hide services you don't use.

## Service health or Message center?

Planned maintenance is **not** shown in Service health. Microsoft announces planned changes in **Message center**, where messages in the **Plan for change** category tell you when a change happens, what it affects and how to prepare. A simple rule: Service health is about what is broken now, Message center is about what will change next.

## When the admin center itself is down

If you cannot sign in to the admin center, Microsoft Learn points to the public service status page and to the @MSFT365status account on X. Bookmark both before you need them.

## Our recommendation

This section is our suggestion. Give your helpdesk the Service Support admin role, set up email alerts for the three or four services that hurt most when they fail, and make "check Service health" the first step of every outage runbook. For Teams problems, our guide on [collecting Teams logs and checking service health](https://www.m365.fm/community/u/mirko-p/blog/how-to-collect-teams-logs-and-check-service-health/) shows the next steps.

## Related

- [Microsoft 365 admin center](https://www.m365.fm/entity/microsoft-365-admin-center/)
- [Microsoft 365 Message center](https://www.m365.fm/entity/microsoft-365-message-center/)
- [Azure Service Health](https://www.m365.fm/entity/azure-service-health/)

## Sources

- [How to check Microsoft 365 service health (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/enterprise/view-service-health)
