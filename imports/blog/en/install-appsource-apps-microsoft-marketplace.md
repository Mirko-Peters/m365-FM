---
title: "How to Install AppSource Apps From Microsoft Marketplace"
summary: "Install AppSource apps from Microsoft Marketplace: steps for SaaS apps, Dynamics 365 apps, Office add-ins and Teams apps, and the admin center each one needs."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [microsoft-marketplace, microsoft-appsource, power-platform-admin-center, microsoft-365-admin-center, teams-admin-center]
video: 6DfV0K2BqfY
video_title: "Microsoft AppSource Simply Explained"
video_date: 2026-10-30
keypoints:
  - "AppSource content now lives in Microsoft Marketplace at marketplace.microsoft.com, one catalog that also holds former Azure Marketplace content."
  - "SaaS apps are bought with Get it now or Free Trial, then must be configured on the provider's site within 30 days or the subscription is deleted."
  - "Dynamics 365 apps are installed into a Power Platform environment that has a database and Enable Dynamics 365 apps set to Yes."
  - "Office add-ins and Teams apps for the whole organization are deployed by admins in the Microsoft 365 admin center under Settings > Integrated apps."
  - "Marketplace add-ins can take 24 to 72 hours to appear on the Office ribbon after deployment."
  - "Deleting a managed solution deletes all its components and any data associated with it, so removing a Dynamics 365 app is not always risk-free."
faq:
  - q: "Does the appsource.microsoft.com address still work?"
    a: "Microsoft Learn now sends buyers to marketplace.microsoft.com and labels older material as content previously available on AppSource. Some Microsoft pages still link to the AppSource address, for example the Teams admin documentation for an app's Details + support tab. Bookmark the Microsoft Marketplace address and treat old AppSource links as pointers to the same catalog."
  - q: "Why can't I select my environment when installing a Dynamics 365 app?"
    a: "The environment list only shows environments that are in a ready state, have a database and match the selected geographic region. The environment also needs Enable Dynamics 365 apps set to Yes, which requires a valid Dynamics 365 license. Fix the environment first, then start the install again."
  - q: "What happens if a Dynamics 365 app install fails?"
    a: "The app shows the status Installation failed in the environment view of the Power Platform admin center. Select Details to read the error. Include those details if you open a support case with Microsoft or the app publisher."
  - q: "Do Marketplace add-ins update automatically?"
    a: "Yes. Microsoft Learn says add-ins from the Marketplace update automatically when the developer updates the manifest. Line-of-business add-ins you uploaded yourself only update when an admin uploads the new manifest and deploys it with the Update button."
  - q: "Can users install Teams apps without an admin?"
    a: "Only if your Teams org-wide app settings allow it. Admins can block all third-party apps, allow individual apps per user or group with app-centric management, and approve requests that users send from the Teams client. In GCC, GCC High and DoD tenants all third-party apps are blocked by default."
---

To install AppSource apps today, you go to Microsoft Marketplace, because AppSource content now lives there. How you install depends on the app type: SaaS apps are bought on marketplace.microsoft.com, Dynamics 365 apps go into a Power Platform environment, and Office add-ins and Teams apps are deployed from the Microsoft 365 admin center.

Finding an app in the catalog is simple. The install is where people get stuck, because each app type lands in a different admin center with its own prerequisites. This guide covers the installation side. For what the catalog is and how purchases count toward an Azure commitment, see [Microsoft Marketplace explained](https://www.m365.fm/entity/microsoft-marketplace/).

## Where do you install AppSource apps now?

You start at Microsoft Marketplace. Microsoft Learn describes it as a single catalog for business applications, developer tools, infrastructure and AI apps and agents, and it refers to older material as "content previously available on AppSource." The [AppSource](https://www.m365.fm/entity/microsoft-appsource/) name still shows up in some Microsoft pages and links, but the place to buy and the place to deploy are two different things.

| App type | Where you get it | Where it gets installed | Who usually does it |
|---|---|---|---|
| SaaS app | marketplace.microsoft.com, **Get it now** or **Free Trial** | Provider's website (configuration), Microsoft 365 admin center (billing) | Buyer with a work account |
| Dynamics 365 / Power Platform app | Marketplace or Power Platform admin center | A Dataverse environment | Environment admin |
| Office add-in | Marketplace via the admin center | Users' Word, Excel, Outlook, PowerPoint | Microsoft 365 admin |
| Teams app | Teams store or admin center | Teams for allowed users | Teams admin |

My rule of thumb: find the app in Marketplace, but finish the install in the admin center that owns the target product. That keeps the deployment visible to the people who support it.

## How do you install a SaaS app from Microsoft Marketplace?

Select **Get it now** or **Free Trial** on the app's product page, pick a plan and billing options, and select **Place order**. Then configure the app on the provider's website.

The steps Microsoft documents:

1. Go to Microsoft Marketplace and select **Apps** in the top menu.
2. On the product page, select **Get it now** or **Free Trial**.
3. On your first purchase, select your billing country or region. You can't change it later.
4. Choose a plan, then the billing term, payment option, recurring billing and number of seats.
5. Enter the sold-to address, payment method and tax ID if required, and select **Place order**.
6. Select **Configure** on the order confirmation page or in the confirmation email.

You need a work or school account and a valid credit card from the purchase country. Step 6 is mandatory: if you don't finish setup on the provider's site within 30 days, the SaaS subscription is deleted automatically. All products you purchased are listed under **My Account** > **My Orders**, where you can also start the configuration later. Charges, upgrades and cancellations are managed in the Microsoft 365 admin center.

Not every trial stays free. Trial length and limits vary by plan, and you might be charged after the trial unless you cancel or upgrade as the plan describes.

## How do you install a Dynamics 365 app into an environment?

Use the [Power Platform admin center](https://www.m365.fm/entity/power-platform-admin-center/). The target environment must have a database and **Enable Dynamics 365 apps** set to **Yes**, which needs a valid Dynamics 365 license.

From the environment view:

1. Sign in to the Power Platform admin center and select **Manage** > **Environments**.
2. Select the environment, expand **Resources** and select **Dynamics 365 apps**.
3. Select **Install app**, pick an app with the status **Enabled**, and select **Next**.
4. Review the packages, select **Agree**, then **Install**.

**Open Marketplace** in the same view takes you to the catalog if the app isn't listed yet. The tenant view under **Manage** > **Dynamics 365 Apps** shows all apps with the status **Enabled**, **Configured** or **Not configured**. When an update is available, an **Update** button appears for the app in the environment view.

My recommendation: install into a sandbox environment first. The install adds packages to the environment's Dataverse database, so test it there before production.

## How do admins deploy Office add-ins and Teams apps?

Office add-ins and Teams apps for the whole organization are deployed in the Microsoft 365 admin center under **Settings** > **Integrated apps**. Teams apps are also governed in the Teams admin center.

To deploy an Office add-in from Marketplace:

1. Sign in to the Microsoft 365 admin center and select **Settings** > **Integrated apps**.
2. Select the **Add-ins** link near the top of the page, then **Deploy Add-in**.
3. Select **Next** in the **Deploy a new add-in** wizard and choose the option for Microsoft Marketplace (labeled **Office Store**).
4. Select the add-in and accept the terms and conditions.
5. Choose **Everyone**, **Specific users/groups** or **Just me**, then select **Deploy**.
6. Wait for the green checkmark, test the add-in as the page describes, and select **Next**.

The Integrated apps portal covers Office add-ins, Teams apps (including those that also work in Outlook and the Microsoft 365 app), SPFx apps and SaaS apps from AppSource that an admin consents to on behalf of the organization. You can deploy to specific users, Microsoft 365 groups, distribution lists and security groups. Nested groups, non-mail-enabled security groups and dynamic distribution groups aren't supported. Access to the portal requires a role such as Global administrator, AI administrator, Exchange administrator or Azure Application Administrator. Microsoft recommends the role with the fewest permissions and keeping Global administrator for emergencies.

Plan for the delay: Marketplace add-ins can take 24 to 72 hours to show up on the ribbon, and users may need to restart the Office app.

For Teams, go to **Teams apps** > **Manage apps** in the Teams admin center. Org-wide app settings decide whether third-party apps are allowed at all, and app-centric management decides which users or groups get a specific app. Some third-party apps show as **Blocked by publisher** until you follow the publisher's guidance to configure them and then allow them. For the permission side, see [how to audit Teams app permissions and admin consent](https://www.m365.fm/community/u/mirko-p/blog/audit-teams-app-permissions-and-admin-consent-policies/). For adding apps as tabs in a team, see [Teams tabs, wiki and apps](https://www.m365.fm/community/u/mirko-p/blog/microsoft-teams-tabs-wiki-and-apps-how-to-add-them/).

## How do you uninstall an AppSource app?

It depends on the app type. Office add-ins and SaaS subscriptions are easy to remove. Apps installed as managed solutions in Dataverse are the exception.

- **Integrated apps:** only the admin who deployed the app, or a Global admin, can remove it from the app's **Configuration** tab.
- **SaaS apps:** cancel in the Microsoft 365 admin center.
- **Dynamics 365 apps:** you can't delete an app installed through a managed solution directly. You delete the managed solution, and Microsoft warns that this deletes "all solution components and any data associated with the managed solution."

My recommendation: before you remove a Dataverse app, export the data you want to keep. "Just uninstall it" is fine for an add-in, but not for an app that has collected six months of records.

## What should you check before you install?

Check four things: the target environment or user group, the permissions the app requests, who pays after the trial, and how you would remove it. Write the answers down in a short ticket. When a vendor later asks for wider permissions or a renewal arrives, you'll know who approved the install and why.

## Sources

- https://learn.microsoft.com/en-us/marketplace/what-is-commercial-marketplace
- https://learn.microsoft.com/en-us/marketplace/purchase-software-appsource
- https://learn.microsoft.com/en-us/power-platform/admin/manage-apps
- https://learn.microsoft.com/en-us/microsoft-365/admin/manage/test-and-deploy-microsoft-365-apps
- https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-deployment-of-add-ins
- https://learn.microsoft.com/en-us/microsoftteams/manage-apps
- https://learn.microsoft.com/en-us/powerapps/maker/model-driven-apps/delete-model-driven-app
