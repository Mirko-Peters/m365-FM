# SEO metadata

| Field | Value |
|---|---|
| Meta title | AppSource Power Apps Templates: Check Before You Build (54 characters) |
| Meta description | Where to find ready-made Power Platform apps and templates in Microsoft Marketplace (formerly AppSource), how to evaluate them and when to build instead. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/appsource-power-apps-templates/` |
| Main keyword | AppSource Power Apps templates |
| Search intent | Informational and commercial investigation: "Is there a ready-made Power Apps solution or template for my problem, where do I find it, and how do I know if it is any good?" Audience: makers, team leads and admins who are about to start a new app |
| Secondary keywords | Microsoft AppSource, Microsoft Marketplace Power Platform, Power Apps templates, Power Automate templates, AppSource vs Azure Marketplace, install app from AppSource Power Platform, evaluate AppSource apps, catalog in Power Platform, Teams sample app templates |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,086 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "appsource power apps templates" and "Microsoft Marketplace AppSource Azure Marketplace unified". The results are Microsoft Learn pages (enterprise templates for Power Platform, sample app templates in Teams, catalog in Power Platform), the GitHub repository of Microsoft's Power Platform templates, old Power Apps blog posts from 2016 about app templates, Power BI template app pages, and news coverage of the September 2025 merge of AppSource and Azure Marketplace.

| Page type | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn template pages | 600 to 1,500 | exact install steps for one template family | each covers one source; no comparison, no evaluation checklist |
| Old Power Apps blog posts (2016 onward) | 400 to 800 | show the original "start from a template" idea | outdated screens and names |
| News on the Marketplace merge | 500 to 1,000 | explain that AppSource became part of Microsoft Marketplace | written for partners and buyers in general, not for Power Platform makers |
| Partner listings | 200 to 600 | concrete solutions | sales text, no independent evaluation |

**Gaps this article fills:** Beginners need one map of where ready-made Power Platform solutions live in December 2026 (Microsoft Marketplace, built-in templates, Microsoft's enterprise templates, your own catalog), a simple buy, adapt or build decision and a checklist for judging a listing before anyone installs it. This article adds those, plus the licensing traps (premium connectors, Dataverse, managed solutions) and what the Dataverse for Teams deprecation means for the old Teams sample apps.

---

# AppSource Power Apps Templates: Find and Evaluate Ready-Made Solutions Before You Build

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Before you build a Power Apps solution, search for one that already exists. Partner apps, consulting offers and templates that used to be on AppSource are now in the Microsoft Marketplace, which merged AppSource and Azure Marketplace in September 2025 [1][2]. Microsoft also offers flow templates in Power Automate, enterprise templates for Power Platform and, inside your company, the catalog in Power Platform [5][7][8]. Judge any listing on publisher, licenses, data, support and exit before you install it in a test environment.

> **Key takeaways**
> - "AppSource" is now part of the Microsoft Marketplace. Old links and many guides still use the old name [1][2].
> - Ready-made does not mean free: check which Power Platform licenses the solution needs, especially for premium connectors and Dataverse [9].
> - Install Dataverse-based solutions in a test environment first. Admins install them from the Power Platform admin center, and only into environments with a database [4].
> - The Teams sample app templates run on Dataverse for Teams, which is deprecated. New Dataverse for Teams environments cannot be created since November 15, 2026 [6][10].
> - Your best templates may be internal. The catalog in Power Platform lets makers share and install approved templates and components [7].

> **About this unit:** This is unit 20 of 20, the last unit of **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [running a citizen developer program and custom connectors](https://www.m365.fm/learn/course/power-platform-foundations/citizen-developer-program/). After this unit, take the final test on the course page.

## Why "check before you build" is the cheapest habit

Every unit of this course taught you how to build something. This last one teaches you when not to.

Most business problems that beginners bring to Power Apps are not unique. Visitor sign-in, asset tracking, inspections, leave requests, expense approvals, onboarding checklists, help desk tickets: thousands of organizations have built these before. Some of those solutions are sold or given away by partners. Some exist as templates inside Microsoft's own tools. Some were already built by a colleague two floors down.

A ready-made solution gives you three things a fresh build does not:

- **Time.** You start with a working app instead of an empty screen.
- **Tested design.** Somebody else already found the edge cases.
- **A second opinion.** Even if you build yourself in the end, a good template shows you a data model and screens you can learn from.

The video in this unit, "Microsoft AppSource Explained: What It Is and How It Works", makes the same point with a clinic that finds a patient feedback template instead of hiring a developer. It also says a template often covers "80 percent" of the need. That is a rule of thumb from the video, not a measured number. Sometimes it is 95 percent, sometimes 30.

## AppSource is now part of the Microsoft Marketplace

For years Microsoft ran two storefronts. AppSource was for business users and listed apps for Dynamics 365, Power Platform, Microsoft 365 and Teams. Azure Marketplace was for technical buyers and listed infrastructure and Azure services.

On September 25, 2025, Microsoft announced that "Azure Marketplace and Microsoft AppSource are now unified" in the **[Microsoft Marketplace](https://www.m365.fm/entity/microsoft-marketplace/)** [1]. Microsoft describes it as one place to discover, buy and manage cloud solutions, AI apps and agents from partners [2]. The video covers this merge correctly.

What this means for you as a Power Platform beginner:

- Searches for "AppSource" still lead to the same solutions, now under the Marketplace brand. You will still see the old name in Power Platform screens, documentation and blog posts.
- The Marketplace lists AI apps and agents, business applications, extensions for Dynamics 365, Microsoft 365, Teams and Power Platform, and professional services side by side [3].
- Buying options include self-serve purchase, buying through a partner and private offers with custom terms [2].

The m365.fm entry on [Microsoft AppSource](https://www.m365.fm/entity/microsoft-appsource/) keeps the history if you meet the old name in older material.

## Where ready-made Power Platform solutions live

The Marketplace is the biggest source, but not the only one. Here is the map as of December 2026.

| Source | What you find | Who installs it | Good for |
|---|---|---|---|
| Microsoft Marketplace | partner apps (often Dataverse solutions), consulting offers, Teams and Microsoft 365 apps [1][3] | admin, into a chosen environment [4] | complete business solutions, industry apps |
| Power Automate templates | ready-made flows by scenario, such as saving attachments or posting messages [5] | any maker | first automations |
| Enterprise templates for Power Platform | Microsoft-built solutions for common business processes, listed in the Marketplace [8] | central IT team or a partner | well-documented processes you want to adapt |
| Catalog in Power Platform | templates and components your own organization approved [7] | makers, after an admin sets up the catalog | reuse inside the company |
| Teams sample app templates | Power Apps samples for Teams, such as Employee ideas or Inspection [6] | team owners | legacy only: they rely on Dataverse for Teams, which is deprecated [6][10] |
| Dynamics 365 apps | first-party Microsoft apps on Dataverse | admin, with a Dynamics 365 license [4] | sales, service, field service |

### Microsoft Marketplace

The Marketplace is a catalog of partner offers. For Power Platform, you typically find Dataverse solutions (tables, model-driven or canvas apps, flows), canvas app packages, connectors to partner services and consulting offers such as "app in a day" workshops [1].

Many listings show buttons such as **Free trial**, **Get it now** or **Contact me**. "Contact me" usually means a sales conversation, not an instant install.

### Power Automate templates

Power Automate has a template gallery. You open **Templates** in the left navigation of make.powerautomate.com, search for a scenario and confirm the connections. The flow is then created in your environment, and you can change any trigger or action [5]. Microsoft's own tip: if no template fits, build from scratch [5]. Unit 2 shows [your first flows](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/).

### What about built-in Power Apps templates?

Many older guides send you to a template gallery inside Power Apps. As of December 2026, Microsoft Learn's former page on creating a canvas app from a template opens the page on blank canvas apps instead, and the documented start is **Create** > **Create from blank** in make.powerapps.com [14]. So for a Power Apps template you can rely on, look at the Marketplace, the enterprise templates and your own catalog below.

### Enterprise templates for Power Platform

Microsoft publishes enterprise templates as starting points for specific use cases. Examples include Expense Reimbursement, Hardware Request and Management, Appointment Booking, Meeting Room Services, Onboarding Buddy, Employee Kudos, Parking Reservation and SAP Procurement [8]. They are available in the Marketplace (still called AppSource on the Learn page), are built for central teams to install, extend and deploy, and each has its own install guide [8]. Two facts beginners miss: they require Power Platform premium licensing, and they are published as is, with support through the Templates for Power Platform GitHub repository [8]. They are a good middle ground: from Microsoft, documented, and closer to real business needs than a demo.

### Catalog in Power Platform

The catalog is your company's private shelf. Makers and developers submit solutions, an approver accepts them, and other makers find and install the latest version [7]. Items can be a full app, a template for an app or flow, or components such as custom connectors, Power Apps component framework controls and AI prompts [7].

Rules as of December 2026 [7]:

- An admin must set up the catalog first, including permissions.
- It works only with Dataverse environments.
- Submitting needs a Managed Environment; installing works from any environment.
- A **template** item is a copy that makers can change freely. Later updates to the original do not flow into the copy.

If you run a citizen developer program (unit 19), the catalog is where your champions publish what works.

### Teams sample app templates

Microsoft's sample app templates for Teams (for example Employee ideas, Inspection and Issue reporting) are provided as-is from a GitHub repository, with support through GitHub issues [6]. They were built for Dataverse for Teams. That platform is deprecated: since November 15, 2026 you cannot create new Dataverse for Teams environments, existing ones that are not upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027 [10]. Do not start a new project on these templates. If your team already uses one, plan the upgrade to Dataverse. Unit 7 explains [where your data should live instead](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/).

## Buy, adapt or build: a simple decision

Ask four questions in order.

| Question | If yes | If no |
|---|---|---|
| 1. Does a Microsoft product you already license solve it (a Dynamics 365 app, a Microsoft 365 feature, an existing agent)? | use it | go to 2 |
| 2. Is there a Marketplace solution that covers the core process and passes the checklist below? | trial it, then buy | go to 3 |
| 3. Is there a template (enterprise template, flow template, internal catalog item) close enough to adapt? | adapt it | go to 4 |
| 4. Is the process simple enough for a maker, or important enough for IT? | build it (units 2 to 17 of this course) | rethink the request |

Two rules make the table work:

- **Count the cost of change, not only the purchase.** A Marketplace app you cannot change may cost less up front but force your process to fit it. An adapted template becomes yours to maintain.
- **Do not adapt what you buy too heavily.** If you change a partner's managed solution beyond configuration, updates from the partner become painful. Either accept the design or build your own.

## How to search the Marketplace well

A few habits save a lot of time:

1. **Search by process, not by product.** "visitor management" finds more than "Power Apps visitor app".
2. **Filter by product.** Narrow results to Power Platform or Dynamics 365 to see solutions that install into your environments, or to Microsoft 365 and Teams for apps that run there.
3. **Read the "Overview" and "Plans + pricing" tabs.** The overview tells you what is installed. Pricing tells you whether it is free, a trial, bring your own license or a paid subscription.
4. **Look at the publisher.** Click through to the publisher profile and see what else they offer. A partner with ten related solutions in your industry is usually a safer bet than a one-off listing.
5. **Check the dates.** Look for a recent update and release notes. An app last updated years ago may not support current features.

The video also mentions finding apps directly from Teams and the Microsoft 365 apps. That is true for Teams and Office add-ins. Power Platform solutions are installed by an admin into an environment, as described below [4].

## Evaluate a listing: the ten-point checklist

Use this checklist before anything is installed. It takes about 30 minutes per serious candidate.

| # | Check | What to look for |
|---|---|---|
| 1 | Publisher | a real company with a website, a support contact and other listings |
| 2 | What is installed | Dataverse solution, canvas app, connector or SaaS service outside your tenant? |
| 3 | Licenses for users | does it use Dataverse, premium connectors or a custom connector? Then your users need Power Apps Premium or similar licenses [9] |
| 4 | Partner license | is there a separate subscription per user or per tenant? |
| 5 | Data location | does data stay in your Dataverse, or is it sent to the partner's cloud? |
| 6 | Permissions | what does the app ask for at sign-in or during install (admin consent, Graph permissions)? |
| 7 | Security and compliance | does the publisher document certifications, a privacy policy and terms? |
| 8 | Support and updates | who fixes bugs, how fast, and how often are updates released? |
| 9 | Fit | does it cover the core of your process without heavy changes? |
| 10 | Exit | can you export your data and remove the solution cleanly? |

Three points deserve more detail.

### Licenses are the most common surprise

A free solution can still cost money. Power Platform licensing applies to the user, not to the template. If the app stores data in Dataverse or calls premium connectors, every person who uses it needs a standalone license such as Power Apps Premium [9]. As of December 2026, Power Apps Premium lists at $20 per user per month, rising to $22 for new purchases and renewals from January 1, 2027 [9][11][13]. For 200 users that is $4,000 a month before the partner's own fee. Check this before you show a demo to the business.

### Know what "installed" means

A Dataverse solution from the Marketplace is installed into one environment. The Power Platform admin center lists Dynamics 365 apps and Marketplace solutions per environment, with **Install app**, **Open Marketplace** and **Update** commands [4]. You can only install these apps into an environment that has a Dataverse database [4]. Plan the environment first: a test or sandbox environment for evaluation, then production.

### Listing is not certification

The video says partners on the Marketplace "are already certified". Be careful with that. A Marketplace listing means the publisher passed Microsoft's publishing process for that offer. It does not mean Microsoft reviewed the app's code against your security requirements. Look for the publisher's own documentation on security and compliance, and involve your security team for anything that touches personal or financial data.

## How installation works, step by step

For a Dataverse-based solution from the Marketplace, the usual path is:

1. **Pick a test environment.** It needs a Dataverse database [4]. A sandbox or developer environment is fine. Since November 15, 2026, the Developer Plan no longer creates one; ask your admin for a managed developer environment, for example through environment routing (unit 19) [12].
2. **Start the install.** From the listing, select **Get it now** or **Free trial** and sign in with your work account. Alternatively, an admin opens the environment in the Power Platform admin center, goes to **Resources** > **Dynamics 365 apps** and selects **Open Marketplace** [4].
3. **Choose the environment and accept terms.** Review which packages will be installed, agree to the terms and install [4].
4. **Watch the status.** The environment-level view shows the installation status, and Microsoft documents troubleshooting steps for failed installs [4].
5. **Assign security roles.** Most solutions add their own security roles. Give them to the test users. Unit 9 explains [Dataverse security roles](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/).
6. **Test with real cases.** Run three real scenarios from your process end to end.
7. **Decide.** Buy, adapt, or uninstall and move on.

For a canvas app or flow template from a catalog or GitHub, the steps are similar: import the solution into a test environment, fix the connections, test, then promote.

## Trials, buying and private offers

Many Marketplace offers start with a free trial. Use it in a test environment, not production, and set a calendar reminder for the trial end.

When you buy, there are three paths [2]:

- **Self-serve:** browse, compare and buy directly in the Marketplace.
- **Through a partner:** a reseller or cloud solution provider buys and manages it for you.
- **Private offer:** the publisher creates custom pricing or terms just for your organization.

Many offers also have free trials or test drives, and payment can be by credit card, invoice or MACC credits [3]. If your company has a Microsoft Azure Consumption Commitment (MACC), purchases of eligible Marketplace solutions can count toward it; filter for "Azure benefit eligible" offers [3]. Microsoft's Marketplace page states that 100 percent of eligible purchases count toward the commitment [2]. Ask your procurement or cloud team before you buy, because it can change who pays and how.

The video also mentions co-sell, where Microsoft's sales teams work with the partner on a deal. For a small team buying a Power Apps solution, this rarely matters. For a large purchase, ask the partner whether it applies.

## Worked example: visitor management for three offices

A facilities manager wants a visitor sign-in app for three offices: pre-registration, a check-in screen at reception, badge printing and a host notification.

**Step 1: Already licensed?** No Microsoft 365 or Dynamics 365 feature covers this.

**Step 2: Marketplace.** A search for "visitor management" filtered to Power Platform shows several partner solutions. Two pass the first look: one is a Dataverse solution with model-driven and canvas apps, the other is a SaaS service with a Teams app.

**Checklist results:**

| Check | Dataverse solution | SaaS with Teams app |
|---|---|---|
| Data location | your Dataverse | partner's cloud |
| User licenses | Power Apps Premium for reception and hosts who use the app [9] | none for Power Platform; partner subscription |
| Partner fee | per location | per location |
| Badge printing | via a partner component | built in |
| Exit | data stays in Dataverse | export to CSV on request |

**Step 3: Templates.** The facilities manager also checks the company catalog and finds a "room booking" template from another site. It covers pre-registration but not reception or badges.

**Decision:** The company already has Power Apps Premium for its reception staff, and hosts only receive an email from a flow. The Dataverse solution keeps data in the tenant and fits the existing licenses. A 30-day trial in a sandbox confirms it handles 50 visitors a day. The team buys it and publishes its own configuration notes to the catalog for the next site.

Without the checklist, the team would probably have built its own app, and spent three months on badge printing alone.

## Worked example: the old Inspection app in Teams

A plant team installed the Inspection sample app in Teams in 2023. It still works, but the admin sees the deprecation notice.

- The app runs in a Dataverse for Teams environment. New environments of this type cannot be created since November 15, 2026; existing ones are suspended on September 15, 2027 [10].
- The team has two choices: upgrade the environment to Dataverse, which needs licenses for users, or move to a different solution.
- The admin searches the Marketplace for "inspection" and finds two partner solutions on Dataverse, then compares them to the upgraded sample app using the checklist.

The lesson: a free template is not free forever. Check what platform it depends on and whether that platform has a future.

## Myths and common mistakes

The video lists several myths. Here they are with our notes:

- **"AppSource is only for Microsoft products."** Not true. Most offers are from partners; they work *with* Microsoft products [1][3].
- **"Once I install an app, I must keep it."** Not true. Solutions can be uninstalled, but plan the exit, because uninstalling can remove data stored in the solution's tables. Export first.
- **"AppSource and Azure Marketplace are different places."** No longer true since September 2025 [1].

Common mistakes beginners make:

- **Installing straight into production.** Always use a test environment first [4].
- **Ignoring user licenses.** The app is free, the Power Apps Premium licenses for 200 users are not [9].
- **Heavy customization of a managed partner solution.** Every partner update becomes a risk.
- **Starting new work on Teams sample apps.** Their platform, Dataverse for Teams, is deprecated [10].
- **Searching only outside.** The internal catalog may already have a better fit [7].
- **Trusting screenshots.** Always run real cases in a trial.

## Limits and licensing (as of December 2026)

| Topic | What to know |
|---|---|
| Marketplace | AppSource and Azure Marketplace merged into Microsoft Marketplace in September 2025 [1] |
| Buying options | self-serve, through partners, private offers; free trials; eligible purchases count toward MACC [2][3] |
| Enterprise templates | require Power Platform premium licensing; published as is [8] |
| Installing Dataverse apps | needs an environment with a database; Dynamics 365 apps need a Dynamics 365 license to enable them at environment creation [4] |
| User licenses | Dataverse and premium connectors need standalone licenses such as Power Apps Premium [9] |
| Power Apps Premium price | $20 per user per month; $22 for new purchases and renewals from January 1, 2027 [9][11][13] |
| Catalog in Power Platform | Dataverse only; submitting needs a Managed Environment [7] |
| Teams sample app templates | as-is from GitHub; depend on Dataverse for Teams, deprecated: creation ended November 15, 2026, suspension September 15, 2027, decommissioning October 30, 2027 [6][10] |
| Developer environments | Developer Plan sign-up no longer creates one since November 15, 2026 [12] |

## FAQ

### Is AppSource still available?

The AppSource catalog lives on inside the Microsoft Marketplace, which combined AppSource and Azure Marketplace in September 2025 [1]. Old links and many Power Platform screens still use the name AppSource.

### Where can I find Power Apps templates?

In the Microsoft Marketplace for partner solutions, in Microsoft's enterprise templates for Power Platform, in your organization's catalog in Power Platform, and for flows in the Power Automate template gallery [1][5][7][8].

### Are AppSource apps free?

Some are free, many offer a free trial and others are paid subscriptions [2]. Even free Power Platform solutions can require Power Apps Premium licenses for users if they use Dataverse or premium connectors [9].

### How do I install an app from AppSource into Power Platform?

Select **Get it now** or **Free trial** on the listing, or have an admin open the environment in the Power Platform admin center and choose **Open Marketplace**. Then select the environment, accept the terms and install [4]. The environment needs a Dataverse database.

### How do I know if an AppSource app is safe?

Check the publisher, what the app installs, which permissions it asks for, where data is stored and what security documentation the publisher provides. A listing alone is not a security review. Involve your security team for sensitive data.

### Can I still use the Teams sample app templates?

Existing installs keep working for now, but they rely on Dataverse for Teams, which is deprecated. Unupgraded environments are suspended on September 15, 2027 [10]. Do not start new projects on them.

### Should I buy a solution or build my own Power App?

Buy when a solution covers your core process, passes a licensing and security check and does not need heavy changes. Build when the process is unique or small, or when no solution fits.

## Conclusion and next steps

The fastest app is the one you do not have to build. In December 2026, ready-made Power Platform solutions come from four places: the Microsoft Marketplace (formerly AppSource), Microsoft's own templates, the Power Automate template gallery and your company's catalog. None of them is automatically the right answer. A ten-point check of publisher, licenses, data, support and exit, plus a trial in a test environment, tells you whether a listing fits.

This was the last unit of the course. You now know the parts of the platform, how to build apps, flows and agents, where data should live, how to keep things secure and governed, and how to check for ready-made answers first.

Your next steps:

1. Pick the next app idea on your list and run it through the buy, adapt or build table before you open Power Apps.
2. Search the Microsoft Marketplace for that process and run the checklist on the two best candidates.
3. Ask your admin whether your organization has a catalog in Power Platform, and what is in it [7].
4. If your team still uses a Teams sample app, put the Dataverse for Teams dates in your calendar [10].
5. Take the final test on the **[Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/)** to earn your certificate from M365.FM.

If you want to review the start of the course, [unit 1 gives the map of the Power Platform](https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365, Power Platform and Copilot adoption and governance.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Microsoft Learn pages marked "GitHub source" were loaded from the public MicrosoftDocs repositories (raw.githubusercontent.com/MicrosoftDocs/...) because curl to learn.microsoft.com is blocked by the proxy and the shared web fetch budget was used up for most of the session (pages without that note were opened with WebFetch); the URLs below are the published Learn addresses. Dates are the `ms.date` values or the dates shown on the pages.

1. Introducing Microsoft Marketplace: thousands of solutions, millions of customers, one Marketplace (September 25, 2025). Official Microsoft Blog. https://blogs.microsoft.com/blog/2025/09/25/introducing-microsoft-marketplace-thousands-of-solutions-millions-of-customers-one-marketplace/ (S)
2. Microsoft Marketplace: your trusted source for cloud solutions, AI apps, and agents. Microsoft. https://www.microsoft.com/en-us/marketplace (S)
3. Introduction to Microsoft Marketplace (Microsoft Marketplace overview, last updated September 2, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/marketplace/appsource-overview (S)
4. Manage Dynamics 365 apps (May 29, 2025). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-platform/admin/manage-apps (S)
5. Create a cloud flow from a template in Power Automate (May 12, 2022). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-automate/get-started-logic-template (S)
6. Use sample app templates in Microsoft Teams (November 9, 2026). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-apps/teams/use-sample-apps (S)
7. Catalog in Power Platform (February 4, 2026). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/catalog-overview (S)
8. What are Enterprise templates for Power Platform? (no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/solution-templates/overview (S)
9. Power Platform licensing FAQs (October 8, 2026). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
10. Important changes (deprecations) coming in Power Platform, section "Deprecation of Microsoft Dataverse for Teams environments" (November 23, 2026). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S)
11. Power Apps pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing (S)
12. Power Apps Developer Plan Guide: Features and Benefits (October 26, 2026). Microsoft Learn, GitHub source. https://learn.microsoft.com/en-us/power-platform/developer/plan (S)
13. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S, Round A)
14. Create a blank canvas app from scratch (last updated May 20, 2026; the former "Create a canvas app from a template" URL redirects here). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-blank-app (S, Round B)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 20 "Ready-made apps from AppSource". Video: 6DfV0K2BqfY "Microsoft AppSource Explained: What It Is and How It Works" (English summary and German transcript reviewed).
- Video flags (stated in the text): "80 percent of your need" is a rule of thumb; "partners are already certified" corrected (a listing is not a security review); finding apps from Teams applies to Teams and Office apps, Power Platform solutions are installed by an admin. Not repeated: "over 400 million Microsoft 365 users" (not rechecked).
- Boundaries: Dataverse for Teams alternatives (unit 7), security roles (unit 9), citizen developer program and catalog governance (unit 19) only linked or summarized.
- Not from a source: the buy, adapt or build table, the search habits, the ten-point checklist, both worked examples, the myths commentary and the common mistakes (our guidance). Marketplace UI labels ("Get it now", "Free trial", "Contact me", "Plans + pricing") are from the Marketplace UI, not cited.
- Volatile: price [11] and the $22 increase [13], Dataverse for Teams dates [10], Developer Plan rules [12], Marketplace buying options [2][3], enterprise template list [8]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcript and the Microsoft sources above. No pre-written source article exists for this course.
- Learn pages loaded from raw.githubusercontent.com/MicrosoftDocs (power-platform, powerapps-docs, power-automate-docs) because curl to learn.microsoft.com is blocked by the proxy and the shared WebFetch budget was exhausted at the time of research.
- Dataverse for Teams dates resolved from the include files of [10]: creation ends November 15, 2026; suspension September 15, 2027; decommissioning October 30, 2027.
- Power Apps Premium $20 confirmed on [11] and in [9]; the $22 increase from January 1, 2027 is not shown on the pricing page HTML we loaded. It was verified today by the course research lead and is marked as "announced".
- Internal links checked: course page (3x), units 1, 2, 7, 9, 19 (previous) from artikel-slugs.txt (unit 20 is the last unit; no next unit); entities microsoft-marketplace, microsoft-appsource, mirko-peters in data/entities.json.
- After the hourly fetch budget reset, opened [1], [3] and [8] with WebFetch. Corrections from [8]: enterprise templates need premium licensing and are published as is (removed "free"). [3] does not mention the merge; the merge date comes from [1]. Learn page [3] is still dated September 2025.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 3999.

### Round A: fact check 2026-12-04

- $22 price: added source [13], Microsoft Licensing News (opened with WebFetch; announced September 9, 2026; $20 to $22 for new purchases, renewals and co-terminations from January 1, 2027; existing subscriptions keep their price to term end). Same source and wording as units 1 and 19.
- Dataverse for Teams dates re-resolved from the include files of [10] (ms.date November 23, 2026): creation ends November 15, 2026, suspension September 15, 2027, decommissioning October 30, 2027. Match unit 7.
- [6] re-read from GitHub (ms.date November 9, 2026): as-is from GitHub, support via GitHub issues, deprecation include present. Confirmed.
- Developer environment sentence in the install steps aligned with [12]: sign-up no longer creates one; ask the admin for a managed developer environment.
- Marketplace merge on September 25, 2025 from [1] kept (opened in Round 1); [3] still dated September 2, 2025 and does not mention the merge.
- Actual word count after Round A (wc -w, H1 to end of conclusion): 4007.
- Open: none.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer names where templates live and how to judge them; kept. Meta title 54, description 152 characters. Course page 2x, previous unit (19) correct; last unit, no next link. FAQ 7 questions.
- Expert gap: searchers for "Power Apps templates" expect the in-product template gallery. Added a short section: Learn's former "Create a canvas app from a template" page now redirects to the blank canvas app page (Create > Create from blank), so the documented template sources are the Marketplace, enterprise templates and the catalog [14] (new source, opened with WebFetch).
- Actual word count after Round B (H1 to end of conclusion): 4,086.
- Open: whether make.powerapps.com still shows sample app templates on its home page was not checked in the product (no tenant access).
