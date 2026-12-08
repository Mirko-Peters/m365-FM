---
title: "Microsoft Viva Learning Explained: What's Free vs Premium"
summary: "Microsoft Viva Learning is the learning app in Teams. See which content sources and manager features are free with Microsoft 365 and which need a license."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [viva-learning, teams, sharepoint, linkedin, learning-management-system, microsoft-learn]
video: "xHYwbaoM-jM"
video_title: "Microsoft Viva Learning Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Microsoft Viva Learning is a learning app in Microsoft Teams that brings content from several providers into one searchable place."
  - "Microsoft 365 and Office 365 Enterprise subscriptions include Viva Learning with basic features. Premium features need a Viva Learning or Viva Suite license."
  - "Microsoft Learn, Microsoft 365 Training and a selection of free LinkedIn Learning courses are available by default."
  - "Viva Learning ingests up to 1,000 SharePoint files as learning objects without a Viva Learning or Viva Suite license. Linked objects such as YouTube links need a license to open."
  - "Managers can recommend content to up to 30 users or groups with an optional due date. Mandatory assignments synced from an LMS are a premium feature."
  - "Rule of thumb: run the free tier with SharePoint content first and buy premium only when you need LMS sync or reports."
faq:
  - q: "Is Viva Learning turned on by default in Teams?"
    a: "Yes. Microsoft states that Viva Learning is enabled by default for all Teams users. Admins can turn it off org-wide on the Manage apps page in the Teams admin center, or allow and block it for specific users with a custom app permission policy."
  - q: "Can users open Viva Learning outside of Teams?"
    a: "Yes. Viva Learning has a web app at aka.ms/VivaLearningWeb that supports Microsoft Edge and Google Chrome, with Safari in preview. On iOS and Android, users open it in Teams mobile under More."
  - q: "Do I need a Viva Learning license to use our LinkedIn Learning subscription in Viva Learning?"
    a: "No. Microsoft lists the full LinkedIn Learning catalog as requiring a LinkedIn Learning Enterprise subscription, but no Viva Suite or Viva Learning license. Without that enterprise subscription, users only get the selected free LinkedIn Learning courses."
  - q: "Why don't my SharePoint training files show up in Viva Learning?"
    a: "The most common cause is permissions. Viva Learning only ingests files shared with Microsoft 365 Groups or Security groups and ignores user-based permissions. Also allow up to 24 hours after adding the folder URL, and wait one hour after creating a new site before you add it."
  - q: "Can a manager see whether employees finished a recommended course?"
    a: "Only partly. The recipient decides whether to share progress, and that toggle is off by default. Progress is also hidden if the organization disabled progress tracking or the recommendation went to a group with more than 10,000 users."
---

Microsoft Viva Learning is the learning app inside Microsoft Teams that pulls courses from Microsoft Learn, LinkedIn Learning, SharePoint and other providers into one searchable catalog. Microsoft 365 and Office 365 Enterprise subscriptions include it with basic features. Premium features such as LMS connections, assignment sync, academies and adoption reports need a Viva Learning or Viva Suite license.

Many teams buy premium too early or expect free features that don't exist. This guide shows what you get for free, what needs a license, and where the setup usually fails.

## What is Microsoft Viva Learning?

[Microsoft Viva Learning](https://www.m365.fm/entity/viva-learning/) is a learning hub that lives in Teams, on the web and in Teams mobile. It doesn't create courses. It aggregates them from content providers so employees can discover, share and track learning without leaving their daily tools.

Microsoft's own description covers three groups of users:

- **Learners** get a personalized view, search, bookmarks, sharing in Teams chats and channels, and an embedded player for LinkedIn Learning courses.
- **Managers** can recommend content to people, share it with the team and track the reported completion status.
- **Admins** set up content sources and licensing. That takes Teams admin, SharePoint admin and Knowledge Administrator permissions. The Knowledge Administrator is a Microsoft Entra role that manages learning content sources.

Viva Learning is enabled by default for all Teams users. In the Teams desktop app, users select **More (...)** and then **Viva Learning**.

## Is Microsoft Viva Learning free? What needs a license

Yes, the basic version of Viva Learning is free with Microsoft 365 and Office 365 Enterprise subscriptions. Anything that connects external systems, structures learning or reports at organization level needs a Viva Learning or Viva Suite license.

| Capability | Included with Microsoft 365 | Needs Viva Learning or Viva Suite |
|---|---|---|
| Microsoft Learn and Microsoft 365 Training content | Yes, on by default | No |
| Selected free LinkedIn Learning courses | Yes, on by default | No |
| Full LinkedIn Learning catalog | Needs a LinkedIn Learning Enterprise subscription | No |
| SharePoint content, up to 1,000 files | Yes | Only above 1,000 files and to open linked objects |
| Third-party providers and LMS connections | No | Yes |
| Assignments synced from an LMS | No | Yes |
| Learning paths and academies | No | Yes |
| Organization-wide adoption and usage reports | No | Yes |

Third-party providers also need an organizational subscription with that provider. Personal subscriptions can't be integrated.

One point confuses many admins. Microsoft's content sources page says you need a Viva Learning or Viva Suite license to connect external content sources, with LinkedIn Learning as the exception. SharePoint is not treated as external there. The SharePoint setup page and the Viva Learning product page both list SharePoint content under Microsoft 365, with the license only needed above 1,000 files and to open linked objects.

Viva Learning is also not being retired. Microsoft retired Viva Goals on December 31, 2025, but Viva Learning is still listed as an active Viva app in the Microsoft 365 admin center.

My rule of thumb: start on the free tier with Microsoft content plus your own SharePoint training. Buy premium when you need mandatory assignments from an existing [learning management system](https://www.m365.fm/entity/learning-management-system/) or reports for HR and compliance.

## Where does Viva Learning content come from?

Content comes from providers that an admin configures under **Admin > Manage Providers > Add Provider** in the Viva Learning app. Microsoft Learn, Microsoft 365 Training and selected LinkedIn Learning courses are enabled by default.

The three sources most organizations use are:

1. **Microsoft content:** Microsoft Learn and Microsoft 365 Training, free and ready the moment the app is available.
2. **LinkedIn Learning:** the free selection by default, the full catalog if you already pay for LinkedIn Learning Enterprise.
3. **Your own training in SharePoint:** onboarding guides, policies and process videos that already exist.

Supported SharePoint file types are Word, PowerPoint, Excel, PDF, audio (.m4a, .mp3), video (.mov, .mp4, .avi) and linked objects. Without a Viva Learning or Viva Suite license, users can discover linked objects but can't open them.

## How do you add SharePoint as a Viva Learning content source?

A global administrator or Knowledge Administrator who also owns the SharePoint site adds SharePoint as a provider, then lists training folders in a central SharePoint list called the Learning App Content Repository.

The steps from Microsoft's documentation:

1. In Viva Learning, go to **Admin > Manage Providers > Add Provider** and select **SharePoint**.
2. Enter the site URL where Viva Learning creates the central repository.
3. In that site, open **Site contents > Learning App Content Repository**.
4. Select **New**, enter a **Title** and the **Folder URL** of each training folder, then **Save**.

Content appears within 24 hours. Metadata and permission changes also take up to 24 hours.

The step that breaks most rollouts is permissions. Viva Learning doesn't support user-based permissions. It only ingests files shared through Microsoft 365 Groups or Security groups. If someone shared the training folder with ten named people, nothing shows up. This is one more reason to follow [groups over direct permissions](https://www.m365.fm/community/u/mirko-p/blog/direct-permissions-versus-groups-a-simple-rule/).

Three smaller traps: wait one hour after creating a new site before you add it, raise a support ticket if you use a custom SharePoint domain, and in Multi-Geo tenants keep the repository site and the linked folders in the central location.

## How do managers recommend and track learning in Viva Learning?

Managers select **Recommend** on a course, pick up to 30 users or user groups, add an optional note and an optional due date, and send it. Learners see it on the **My Learning** tab and get a Teams notification.

The status shows as **Not started**, **In progress** or **Completed** on the **Manage** tab under **Check status**. There are limits:

- Recipients choose whether to share progress, and that toggle is off by default.
- Progress isn't shown if the organization disabled progress tracking or the course went to a group with more than 10,000 users.
- You can't recommend the same course again while the earlier recommendation is still open.

Recommendations are not the same as assignments. Microsoft describes assignments as courses your organization marks as mandatory. Learners only see them with a premium license and a provider that has learner record sync enabled.

My recommendation: tell managers early that free recommendations are a nudge, not a compliance record. If audit evidence for mandatory training matters, plan for premium with LMS sync from the start.

## How do you roll out Viva Learning without wasting the free tier?

Treat it as an adoption project, not an app switch. The app is already there. What's usually missing is curated content and a reason to open it. This matches the wider pattern in [why Microsoft 365 rollouts stall](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do/).

A practical order:

1. Confirm Viva Learning is allowed in the Teams admin center and decide whether to pin it for users.
2. Assign a Knowledge Administrator who owns content sources.
3. Move your onboarding and policy training into group-permissioned SharePoint folders and add them to the repository.
4. Connect LinkedIn Learning if you already license it.
5. Pilot with one team. Let one manager recommend one short course and check status after a week.
6. Review whether you actually need LMS sync, academies or reports before buying premium.

If nobody opens the free catalog after a month, premium licenses won't fix it. Fix the content and the manager habits first.

## Sources

- https://learn.microsoft.com/en-us/viva/learning/overview-viva-learning
- https://learn.microsoft.com/en-us/viva/learning/set-up-viva-learning
- https://learn.microsoft.com/en-us/viva/learning/content-sources-365-admin-center
- https://learn.microsoft.com/en-us/viva/learning/configure-sharepoint-content-source
- https://learn.microsoft.com/en-us/viva/new-microsoft-viva-admin-experience
- https://www.microsoft.com/microsoft-viva/learning
- https://support.microsoft.com/office/01bfed12-c327-41e0-a68f-7fa527dcc98a
- https://support.microsoft.com/en-us/viva/learning/recommend-and-manage-content-in-viva-learning
- https://support.microsoft.com/en-us/viva/learning/take-action-on-assigned-and-recommended-content-in-viva-learning
