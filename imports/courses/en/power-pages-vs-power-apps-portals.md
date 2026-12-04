# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Pages vs Power Apps Portals: Retire Old Portals (53 characters) |
| Meta description | Power Apps portals became Power Pages. What changed, how to spot a legacy portal and how to move it to the enhanced data model and Bootstrap 5. (143 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-pages-vs-power-apps-portals/` |
| Main keyword | Power Pages vs Power Apps portals |
| Search intent | Informational and practical: "Is Power Pages just a new name for Power Apps portals? What is different, is my old portal still supported, and what do I have to do to modernize it?" Audience: makers, Power Platform admins and owners of existing customer or partner portals |
| Secondary keywords | what is Power Pages, Power Apps portals retirement, legacy portal migration, Power Pages enhanced data model, standard data model migration, Bootstrap 5 migration Power Pages, Power Pages web roles, Power Pages table permissions, Power Pages licensing, Power Pages pricing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4587 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Pages vs Power Apps portals difference". The first page is old. The top results are a 2022 Microsoft Tech Community post ("Differences between PowerApps Portals and Power Pages"), a 2022 partner post (theta.co.nz), TechTarget's "Power Pages vs. Power Apps: What's the difference?" and several partner comparisons (enjoysharepoint.com, softwebsolutions.com). The pages could only be judged from titles and snippets, because our research environment's page budget was used up.

| Page | Type | Strengths | Gaps |
|---|---|---|---|
| techcommunity.microsoft.com (2022) | community blog | explains the rename and the new design studio | written before the enhanced data model, Bootstrap 5 migration, server logic and the 2026 deprecations |
| theta.co.nz (December 2022) | partner blog | licensing change from logins and page views to users per site | 2022 prices and features |
| techtarget.com | trade press | Power Pages vs Power Apps for internal and external users | no migration path for existing portals |
| enjoysharepoint.com, softwebsolutions.com | partner comparisons | feature tables | mix up Power Pages with canvas apps, no admin view |

**Gaps this article fills:** No ranking page tells the owner of an old portal, in December 2026 terms, which pieces of a portal are now legacy (standard data model, Bootstrap 3, wildcard Web API settings, old licensing, retired tools), where Microsoft flags them in the admin center, and how the official migration tools work. This article does that for beginners, with a checklist, a phased plan and current licensing. Deep Power Pages security design and AI site creation are covered in the Power Platform Advanced course on m365.fm and are not repeated here.

---

# Power Pages vs Power Apps Portals: What Changed and How to Retire a Legacy Portal

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Power Pages is the product that used to be called Power Apps portals; Microsoft's licensing documentation calls it "Power Pages (formerly Power Apps portals)" [3]. Your old portal still runs and already opens in the Power Pages design studio, because Power Apps portals Studio was retired on February 26, 2024 [2]. What is "legacy" today is the layer underneath: the standard data model, Bootstrap 3, deprecated settings and old license types. Microsoft ships tools to move a site to the enhanced data model and Bootstrap 5 [11][12].

> **Key takeaways**
> - Power Pages and Power Apps portals are one product line. New sites are created only in Power Pages [2].
> - A Power Pages site is an external website on top of Dataverse. Visitors are Dataverse contacts, and table permissions plus web roles decide what they see [6][8][9].
> - New sites use the enhanced data model by default. Older sites run on the standard data model with `adx_` tables until you migrate them [10][11].
> - The Power Platform admin center lists production sites that still need Bootstrap 5, the enhanced data model or a CDN [14].
> - Licensing is per site and per month: authenticated users in packs of 100, anonymous users in packs of 500, as of December 2026 [3].
> - Migrate in a copy of production first. The migration tool writes a customization report and can revert a site [11].

> **About this unit:** This is unit 5 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains how Power Pages relates to the old Power Apps portals and how to retire a legacy portal. The previous unit covers [code apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-code-apps/). The next unit covers [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/).

## Power Pages vs Power Apps portals: one product, two eras

The first video in this unit, "Microsoft Power Pages: Build External Portals Fast", introduces Power Pages as the low-code tool for customer portals, partner dashboards and self-service sites. It mentions the rebrand from Power Apps portals in passing. The second video, "Legacy Power Apps Portals: Hidden Risks and Costs", looks at the other side: portals that were built years ago, still work and are therefore ignored.

Both views are right. The name, the tools and the licensing changed in steps, as Microsoft's own list of changes shows [2]:

| When | What changed | Source |
|---|---|---|
| June 2022 | List OData feeds and the portal content editor deprecated | [2] |
| October 2022 | New sites are private by default (website version 9.4.9.xx) | [2] |
| June 2023 | Power Apps portals admin center no longer available; use the Power Pages admin hub in the Power Platform admin center | [2] |
| September 2023 | Creating a portal from Power Apps redirects to Power Pages | [2] |
| October 2023 | Portals created in Power Apps show up in Power Pages | [2] |
| February 26, 2024 | Power Apps portals Studio retired; all sites open in the Power Pages design studio | [2] |
| June 2026 | OData list feeds and the portal content editor to be removed; table permissions enforced for forms and lists on websites | [2] |
| September 14, 2026 | Wildcard value (`*`) in Web API field settings no longer supported for any website | [2] |

For new work there is no choice: you build in Power Pages. For existing work the better question is: "How much of my site still runs on the old foundations?"

### What stayed the same

A lot stayed the same, so many owners never noticed:

- Sites still store their data and configuration in Dataverse [1].
- Site visitors are still Dataverse contact records [6].
- Web roles and table permissions still control access [8][9].
- Liquid templates, forms, lists and the Web API still exist [6].
- The Portal Management app, a model-driven app, still handles advanced settings. With the enhanced data model it is called Power Pages Management [5].

### What changed

| Area | Power Apps portals era | Power Pages today |
|---|---|---|
| Where you build | Power Apps portals Studio, opened from Power Apps | Power Pages design studio at make.powerpages.microsoft.com [2][4] |
| Where you administer | Power Apps portals admin center | Power Pages sites in the Power Platform admin center [2][21] |
| Data model for configuration | standard data model: many `adx_` tables | enhanced data model: system tables, virtual tables and the Site Component table, default for new sites [10][11] |
| Front-end framework | Bootstrap 3.3.6 | Bootstrap 5 for new sites; migration tool for old ones [13][12] |
| Licensing | logins and page views, tied to Power Apps or Dynamics 365 base licenses | users per website per month, can be bought standalone [3] |
| Dataverse capacity for a new site | 1 GB per extra website | none required to provision a site [3] |
| Pro-code options | Liquid and client-side JavaScript | also server logic and single-page applications [15][16] |
| AI | none built in | Copilot site creation, agents on the site [17][19] |

## What Power Pages is, in plain words

Microsoft describes Power Pages as "a secure, enterprise-grade, low-code software as a service (SaaS) platform for creating, hosting, and administering modern external-facing business websites" [1]. Three words in that sentence matter for beginners.

**External-facing.** Power Pages is for people who are not employees: customers, partners, suppliers, citizens, students. Employees can use a site too, but internal apps usually belong in Power Apps. Unit 3 of this course explains [canvas and model-driven apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/), which are the usual choice inside your company.

**Hosting.** Microsoft runs the web server. The site host updates automatically. Production sites have no downtime during host updates; trial sites can be down for six to ten minutes [21].

**Business websites.** A Power Pages site is not a brochure site. Its value is that it reads and writes the same Dataverse data your apps, flows and agents use [1]. A customer who submits a request on the site creates a row that your model-driven app shows to the service team a second later. No sync, no export.

### When Power Pages fits

| Your need | Good fit? | Why |
|---|---|---|
| Customers check the status of their cases or orders | yes | Contact and Account access types limit each visitor to their own rows [9] |
| Partners register deals or upload documents | yes | web roles per partner type, forms that write to Dataverse [8][9] |
| Public event registration with a form | yes | anonymous form with a narrow table permission [9] |
| A marketing website with no business data | usually no | you pay for Dataverse features you do not use |
| An internal app for 20 employees | usually no | a canvas or model-driven app is simpler |
| A fully custom React front end on Dataverse | possible | single-page application sites [16], or code apps from unit 4 for internal users |

The last row links back to the previous unit. [Code apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-code-apps/) are for internal users. Power Pages single-page applications are for external visitors.

## How a site is built today

You start at make.powerpages.microsoft.com. The first visit offers a free 30-day trial [4][18]. You pick an environment, a template or a blank layout, a name and a web address. Microsoft advises against creating sites in the default environment, because it is shared by all users in the tenant and you risk sharing data by accident [18].

Instead of a template you can describe the site in a sentence. Copilot then proposes a name, an address, a home page layout and more pages. This feature is generally available in all regions except DoD and requires the enhanced data model [19].

### The design studio

The design studio has four main workspaces for the main jobs: building pages, styling, data and setup [4]. A Security workspace in the side menu holds table permissions, roles and site visibility [9][7]. For settings the studio does not show, the Portal Management app opens from the ellipsis menu. After changes there, select **Sync** in the studio [4][5].

### The pro-code layer

Power Pages has always allowed code. What changed is how much and where it runs:

- **Liquid** is the template language for dynamic content. The second video calls undocumented Liquid code "shadow logic" that audits cannot see. Fair warning: it hides in web templates and snippets that admins rarely check.
- **Client-side JavaScript** runs in the visitor's browser. It can improve the experience but cannot enforce data rules, because the visitor controls the browser.
- **Server logic** runs JavaScript on the server. It is hidden from the browser, protected by web roles and table permissions, and can call external services and Dataverse [15].
- **Single-page application sites** let developers bring React, Angular or Vue code. You manage them only through source code and the Power Platform CLI, and Power Platform Git integration is not supported for them [16].

If an old portal enforces business rules in client-side JavaScript, server logic is the modern place for those rules.

### Agents on the site

You can add an agent that answers visitor questions from your site content, or one that is built from a form and helps visitors create records. You can also connect an agent built in Microsoft Copilot Studio [17]. Unit 14 of this course shows how to build [your first agent](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/). One older AI feature is already going away: AI form fill assistance on forms (preview) is deprecated as of November 2026 [2].

## Security in plain words

Security is where old portals and new sites differ most in practice. The model has layers [6]:

1. **Site visibility.** New sites are private. Only makers and organization users you grant access to, up to 50, can open a private site, and they sign in with Microsoft Entra ID. Sites in developer environments can't be made public. When you change visibility, the site restarts [7].
2. **Authenticated users.** Each signed-in visitor is a Dataverse contact. Providers include Microsoft Entra External ID, Microsoft and LinkedIn [6].
3. **Web roles.** A web role is "a collection of permissions to the content of your site" [8]. Every signed-in user gets the Authenticated Users role. Visitors who do not sign in get the Anonymous Users role, which respects only table permissions [6][8].
4. **Table permissions.** Access to Dataverse rows through lists, forms, Liquid and the Web API is restricted by default. You open it with a table permission linked to a web role [9].
5. **Page permissions.** These protect whole pages for selected web roles [6].
6. **Security scan.** It checks the site for common threats such as cross-site scripting and insecure libraries [6].

The access type of a table permission decides which rows a role sees [9]:

| Access type | Rows the visitor sees | Typical use |
|---|---|---|
| Global | all rows of the table | a public product list |
| Contact | rows linked to the signed-in contact | "my cases" |
| Account | rows linked to the contact's company | "all orders of my company" |
| Self | only the visitor's own contact row | a profile page |
| Parent (Portal Management app only) | rows related to a row the visitor can already see | order lines under an order |
| Custom (preview) | rows that match a FetchXML filter | only on sites with enhanced authorization |

### The 2026 change to authorization

The second video says the 2026 release wave 1 "unifies" portal users with Dataverse identities: contacts get synced as Dataverse system users, and web roles map to Dataverse security roles. Microsoft's Power Platform developer blog describes this as **enhanced authorization**, which Microsoft Learn labels preview [26]. Each web role is mapped to a Dataverse security role, table permissions become record filter privileges, and Dataverse enforces access at the data layer [22].

One detail in the video needs a correction. The video says Microsoft synchronizes existing sites automatically. The blog says "Customers can opt in to this feature as they transition to the new model", and that the feature is turned on only after its migration completes [22]. Two side effects matter for old portals: plug-ins now run in the external user's mapped context and can fail, and secured Dataverse columns are protected by default [22]. Test both before you opt in.

## Is your portal legacy? A seven-point check

Use this list on every site that was created before 2024. Each "yes" is a work item, not an emergency.

- [ ] **Standard data model.** Run `pac pages list -v` and check the data model version, or look at the site details in the admin center. "Standard" means the site still uses `adx_` configuration tables [11].
- [ ] **Bootstrap 3.** Open the `bootstrap.min.css` web file of the site and check the version [12].
- [ ] **Wildcard Web API settings.** Any `Webapi/<table-name>/fields` setting with `*` stopped working on September 14, 2026 [2].
- [ ] **Removed features.** List OData feeds and the portal content editor were due for removal by June 2026, and Lucene.NET search users had to move to Dataverse search by October 1, 2024 [2].
- [ ] **Table permissions off.** Forms or lists that relied on the old "Enable Table Permissions" switch being off [2].
- [ ] **Security in the browser.** Business rules or access checks in client-side JavaScript.
- [ ] **Old licenses.** The site runs on Dynamics 365 portal add-ons or another legacy license type. The admin center licensing summary shows these [23].

### Let the admin center find them for you

You do not need to open every site. The actions page in the Power Platform admin center lists production websites that are not on Bootstrap 5, sites that are not on the enhanced data model and sites without a content delivery network [14]. In Power Pages capacity management, under **Billing** > **Licenses**, the license cards show production websites that still use Dynamics 365 portal add-ons or pay-as-you-go [23].

### Why "it still works" is not enough

The second video argues that waiting costs more than a phased move. Its cost figures are the presenter's estimates, not Microsoft data. The documented reasons:

- **Updates.** Standard data model sites need manual package updates. Enhanced data model sites get enhancements and fixes automatically [10].
- **Deployment.** Enhanced data model configuration is solution-aware and can go through pipelines. The standard model uses a configuration data export [10].
- **New features.** Copilot site creation requires the enhanced data model [19].
- **Deprecations.** Every item in the checklist above is a feature Microsoft already removed or is removing [2].

## Retire a legacy Power Apps portal: a phased plan

"Retire" rarely means switching the site off. It means moving the site to current foundations, or replacing it. Here is a plan that works for most small and medium portals.

### Phase 1: Inventory (one to two days)

1. List all sites in the Power Platform admin center under **Resources** > **Power Pages sites** [21].
2. For each site, note the owner, template, data model, Bootstrap version, license type, number of monthly users and the business process it serves.
3. Decide per site: **keep and modernize**, **rebuild** (small sites with heavy customization) or **retire** (no traffic, no owner).

### Phase 2: Prepare the environment

1. Create a full copy of production as a test environment. Microsoft's migration guide asks you to run the migration there first [11].
2. Turn on early upgrade for the test site, so host updates arrive there at least one week before the global rollout [21].
3. Make sure someone reads the Microsoft 365 message center. Release notices come two to five business days ahead [21].

### Phase 3: Bootstrap 3 to Bootstrap 5

Any Bootstrap 3 site can move to version 5, whatever its template and data model [12]. The steps use the Power Platform CLI: download the website folder, run the migration tool, review the changes, upload the result and clear the server-side cache [12]. Microsoft suggests testing on a developer site first [12]. Custom CSS and templates that use Bootstrap 3 classes need manual review.

### Phase 4: Standard to enhanced data model

The migration utility in the Power Platform CLI moves the site's configuration from the `adx_` tables into the Site Component table and then switches the site [11]. As of December 2026 you need [11]:

- Power Platform CLI 2.11.2 or later
- `CDSBasePortal` 9.3.2607.x or later and `PowerPages_Core` 1.0.2605.x or later
- System Administrator, Dynamics 365 Administrator or Power Platform Administrator to switch or revert the data model

The guide lists supported templates: Starter layouts 1 to 5, Application processing, Blank page, Program registration, Schedule and manage meetings, FAQ and the Dynamics 365 Community, Customer Self-Service, Employee Self-Service and Partner portals [11]. If your site's template is not on the list, do not run the tool [11]. An older overview page still says some Dynamics 365 templates "can't be migrated yet" [10], so confirm on the day you plan.

The work has four phases: pre-checks, configuration, migrate and activate, validate [11]. The most useful step for beginners is the **customization report**. It is a CSV file that lists custom columns, relationships, Liquid or FetchXML code, workflows and plug-ins that touch `adx_` tables. Creating it does not change the site [11]. Every line needs an owner and a test.

In multi-environment setups, you migrate configuration in development, move it as a solution, and in test and production migrate only the related records [11]. If validation finds a critical issue, the tool can revert to the standard data model. Decide in advance who makes that call, because changes made after the switch are not carried back automatically [11].

### Phase 5: Security clean-up

1. Replace every Global access permission that is not truly public with Contact or Account access [9].
2. Give anonymous visitors read-only access, if any.
3. Move business rules from client-side JavaScript into server logic or Dataverse [15].
4. Replace wildcard Web API column settings with explicit column lists [2].
5. Run the security scan and fix its findings [6].
6. Plan whether and when to opt in to enhanced authorization, after testing plug-ins and secured columns [22].

### Phase 6: Licensing and go-live

Check that the site has the right capacity assigned in Power Pages capacity management [23], then switch the production site during a maintenance window [11]. Keep the old configuration export until the site has run cleanly for a full billing month.

## Worked example: a partner portal from 2021

A machinery distributor built a partner portal in 2021 from the Dynamics 365 Partner Portal template. Around 180 partner users sign in each month. Nobody has changed the site in two years.

**Inventory result.** Standard data model, Bootstrap 3, Dynamics 365 portal add-on license, three table permissions with Global access, a Liquid template that filters deals by a hidden URL parameter, and client-side JavaScript that hides the "discount" field for small partners.

**Decision.** Keep and modernize. The template is on the supported list [11].

**Plan.**

| Week | Work | Result |
|---|---|---|
| 1 | Copy production, update packages, early upgrade on test | test site on current packages |
| 2 | Bootstrap 5 migration, fix two custom templates | modern layout, same pages |
| 3 | Customization report: 11 items, mostly Liquid on `adx_` tables | owners assigned |
| 4 | Enhanced data model migration in test, validation | site switched in test |
| 5 | Security: Global to Account access, discount rule moved to server logic, discount column secured | partners see only their company's deals |
| 6 | Licensing: two authenticated packs (200 users), production switch | old add-on retired |

The hidden discount field was the real risk: any partner could read it in the browser's developer tools. Now the value never leaves the server for small partners.

**Licensing math.** 180 users fit into two packs of 100 authenticated users. At the Tier 1 list price of $200 per pack per month, that is $400 per month as of December 2026 [3]. Partners who already hold a Dynamics 365 enterprise license or Power Apps Premium do not count against the pack [3]. The numbers in this example are illustrative.

## Licensing and limits as of December 2026

Power Pages licensing is capacity-based, per website and per month. Prices below are commercial list prices from Microsoft's licensing FAQ, as of December 2026 [3]:

| Capacity | Pack size | Tier 1 (from 1 pack) | Tier 2 | Tier 3 |
|---|---|---|---|---|
| Authenticated users per website per month | 100 users | $200 per pack | $75 (from 100 packs) | $50 (from 1,000 packs) |
| Anonymous users per website per month | 500 users | $75 per pack | $37.50 (from 20 packs) | $25 (from 200 packs) |

Pay-as-you-go meters exist for both user types [3]. The subscriptions include Dataverse capacity: 5 GB of database storage per tenant plus 2 GB of database and 16 GB of file storage per authenticated pack, or 500 MB of database and 4 GB of file storage per anonymous pack [3].

How users are counted [3]:

- An authenticated user is counted once per site per calendar month, however often they sign in.
- An anonymous user is counted by a browser cookie. A visitor on two browsers counts twice.
- Trial sites, private sites, sign-in pages, error pages, bots and static files do not count.
- A visitor who browses anonymously and signs in on the same day counts only as authenticated.

Internal users with **Power Apps per user** (Power Apps Premium) licenses can use unlimited sites. Power Apps per app users get one site. Dynamics 365 enterprise users get unlimited sites in the same environment as their licensed app [3]. Power Apps Premium costs $20 per user per month and rises to $22 for terms that start on or after January 1, 2027 [24].

Other limits worth knowing:

- **Trials.** A trial gives you 30 days. When it expires, the site is suspended, and you have seven days to convert it to production [1]. An older trial FAQ adds that a trial site in a production or sandbox environment lasts 90 days [20].
- **Private site sharing.** Up to 50 organization users [7].
- **Developer environments.** Sites there can't be made public [7]. Microsoft also suspends unmanaged developer environments in a staged process, which affects Power Pages developer sites in them [25]. Unit 18 covers the governance side.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Treating "it still loads" as "it is fine" | removed features fail silently, security drifts | run the seven-point check twice a year |
| Building the first site in the default environment | data shared with every maker in the tenant | use a dedicated environment [18] |
| Global access for convenience | every signed-in user sees every row | Contact or Account access [9] |
| Hiding data with JavaScript | data still reaches the browser | table permissions, secured columns, server logic [9][15] |
| Migrating production first | no rollback plan, surprised users | copy of production, customization report, maintenance window [11] |
| Skipping the customization report | Liquid and plug-ins on `adx_` tables break after the switch | assign an owner to each line [11] |
| Ignoring message center notices | host updates surprise you | early upgrade on a test site [21] |

## FAQ

### Is Power Pages the same as Power Apps portals?

Yes, in the sense that Power Pages is the current name and product for what was Power Apps portals [3]. Existing portals run as Power Pages sites and open in the Power Pages design studio [2]. The difference is that Power Pages added a new design studio, a new data model, new licensing and new pro-code options.

### Are Power Apps portals being retired?

The name and the old tools are gone: Power Apps portals Studio was retired on February 26, 2024, and the portals admin center in June 2023 [2]. Your site is not switched off. Individual features of old portals were removed, and Microsoft recommends moving production sites to the enhanced data model and Bootstrap 5 [2][14].

### How do I know if my site uses the standard or the enhanced data model?

Run `pac pages list -v` with the Power Platform CLI, or check the site details in the Power Platform admin center. A site on the standard data model shows "Standard" [11]. The admin center actions page also lists production sites still on the standard model [14].

### Can I go back if the enhanced data model migration fails?

Yes. The migration tool has a revert command that switches the site back to the standard data model. Changes made after the switch are separate records, so review them before you revert [11].

### How much does Power Pages cost?

As of December 2026, authenticated users cost $200 per pack of 100 users per site per month, and anonymous users $75 per pack of 500, with lower prices at higher tiers and pay-as-you-go options [3]. Internal users with Power Apps Premium or a Dynamics 365 enterprise license have use rights included [3].

### What is the difference between Power Pages and Power Apps?

Power Apps builds apps for your own employees, licensed per user. Power Pages builds websites for people outside your company, such as customers and partners, licensed per site by monthly users. Both can use the same Dataverse data [1][3].

### Do I need Power Pages for an internal employee site?

Usually not. Internal apps fit canvas or model-driven apps better, and employees with Power Apps Premium already have Power Pages rights if you do need a site [3]. Power Pages shines when people outside your company need access to Dataverse data.

## Conclusion and next steps

Power Pages vs Power Apps portals is not a choice between two products. It is a check of how modern your site is. New sites start on the enhanced data model, Bootstrap 5 and current licensing. Old portals keep running, but they collect technical debt: manual updates, removed features, browser-side security and license types that only show up in the admin center.

Your next steps:

1. Open the Power Platform admin center actions page and list the sites it flags [14].
2. Run the seven-point check on each site and decide: modernize, rebuild or retire.
3. For the first site, create a copy of production, generate the customization report and plan the Bootstrap 5 and enhanced data model moves [11][12].
4. Tighten table permissions before you change anything else [9].

The next unit explains the database under every Power Pages site: [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/). Later units cover [who sees which data in Dataverse](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) and [DLP and governance basics](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/). See also our explainer [What Is Microsoft Power Pages?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/) and the entities [Power Pages](https://www.m365.fm/entity/power-pages/), [web roles](https://www.m365.fm/entity/web-roles/) and [table permissions](https://www.m365.fm/entity/power-pages-table-permissions/). All units are on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Dates are the page's ms.date or "last updated" date. Most Microsoft Learn pages were read from Microsoft's published source files of the pages, because the shared web-fetch budget was used up.

1. What is Power Pages? (ms.date April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/introduction (S, read from Microsoft's published source file of the page)
2. Important upcoming changes and deprecations in Power Pages (ms.date December 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/important-changes-deprecations (S, read from Microsoft's published source file of the page)
3. Power Platform licensing FAQs, section Power Pages (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S, read from Microsoft's published source file of the page)
4. Use design studio (ms.date February 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/getting-started/use-design-studio (S, read from Microsoft's published source file of the page)
5. Portal Management app overview (ms.date February 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/portal-management-app (S, read from Microsoft's published source file of the page)
6. Power Pages security (ms.date July 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/power-pages-security (S, read from Microsoft's published source file of the page)
7. Site visibility in Power Pages (ms.date October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/site-visibility (S, read from Microsoft's published source file of the page)
8. Create and assign web roles (ms.date April 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/create-web-roles (S, read from Microsoft's published source file of the page)
9. Configuring table permissions (ms.date February 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/table-permissions (S, read from Microsoft's published source file of the page)
10. Enhanced data model (last updated July 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/enhanced-data-model (S)
11. Migrate standard data model sites to enhanced data model (ms.date October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/migrate-enhanced-data-model (S, read from Microsoft's published source file of the page)
12. Migrate existing sites to Bootstrap version 5 (ms.date May 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/migrate-bootstrap (S, read from Microsoft's published source file of the page)
13. Bootstrap overview (ms.date March 19, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/bootstrap-overview (S, read from Microsoft's published source file of the page)
14. View performance recommendations (ms.date May 28, 2025). Microsoft Learn (Power Platform admin). https://learn.microsoft.com/en-us/power-platform/admin/performance-recommendations (S, read from Microsoft's published source file of the page)
15. Power Pages server logic overview (ms.date May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/server-logic-overview (S, read from Microsoft's published source file of the page)
16. Create and deploy a single-page application in Power Pages (ms.date July 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/create-code-sites (S, read from Microsoft's published source file of the page)
17. Add an agent: overview (ms.date July 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/getting-started/add-agent-overview (S, read from Microsoft's published source file of the page)
18. Create a site with Power Pages (ms.date April 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/getting-started/create-manage (S, read from Microsoft's published source file of the page)
19. Create an AI-generated site using Copilot (ms.date July 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/getting-started/create-site-copilot (S, read from Microsoft's published source file of the page)
20. Power Pages trial FAQ (ms.date May 31, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/getting-started/trial-faq (S, read from Microsoft's published source file of the page)
21. Upgrade a Power Pages site (ms.date October 16, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/upgrade-site (S, read from Microsoft's published source file of the page)
22. Narayanan, G.: A deep dive into Power Pages Enhanced Authorization (July 31, 2026). Microsoft Power Platform Developer Blog. https://devblogs.microsoft.com/powerplatform/power-pages-enhanced-authorization/ (S)
23. Manage and monitor capacity (Power Pages; ms.date March 17, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/admin/capacity-management (S, read from Microsoft's published source file of the page)
24. Power Apps Premium price update (published September 9, 2026; effective January 1, 2027). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
25. Important changes (deprecations) coming in Power Platform (ms.date November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, read from Microsoft's published source file of the page)
26. Enable enhanced authorization (preview) (ms.date July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/unify-pages-security-with-dataverse (S, Round A of sibling course)

Competitor pages for the competitive analysis: titles and snippets from web search only; the pages were not opened because the shared web-fetch budget was used up.

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 5 "Power Pages and old portals". Videos: LpMEQiPNgMo "Microsoft Power Pages: Build External Portals Fast" (English summary and German transcript used: rebrand, Dataverse, design studio, security, licensing, SPAs, server logic, agents), oR2EjykxGr0 "Legacy Power Apps Portals: Hidden Risks and Costs" (English summary and German transcript used: Liquid shadow logic, JavaScript injection, 2026 security unification, talent cost, AI readiness, cost of waiting).
- Video caveats: oR2EjykxGr0 says existing sites are synchronized automatically to the new Dataverse identity model; Microsoft's developer blog describes enhanced authorization as opt-in, enabled only after a successful migration [22]. Corrected in the article. Cost and talent figures in oR2EjykxGr0 are the presenter's estimates and are not repeated. LpMEQiPNgMo describes server logic and SPAs as "what comes next"; both are documented without a preview label as of December 2026 [15][16].
- Boundaries: Power Pages security design, AI site creation and plan designer are in the Power Platform Advanced course (`power-apps-plan-designer-power-pages`, not linked: other course). Dataverse basics in unit 6; Dataverse security roles in unit 9; governance in unit 18; code apps in unit 4.
- Our recommendations, not from a source: the seven-point check, the six-phase plan, the decision table "When Power Pages fits", the worked example (illustrative numbers).
- Source conflict: [10] (July 2026) says sites from the Community, Customer Self-Service, Employee Self-Service and Partner templates can't be migrated yet; [11] (October 2026) lists them as supported. The article follows the newer page and tells readers to confirm.
- Source conflict: trial duration in a non-expiring environment (90 days) comes from a 2023 FAQ [20]; the 2026 intro page states 30 days and seven days to convert [1].
- Volatile: Power Pages prices and tiers [3], Power Apps Premium price [24], migration prerequisites and versions [11], custom access type (preview) [9], enhanced authorization status [22], deprecation dates [2].

## Review log

### Round 1: draft 2026-12-04

- No source article for this course; researched from Microsoft Learn (Power Pages, Power Platform admin), Microsoft Licensing News and the Power Platform developer blog.
- The shared WebFetch budget ran out early. Most Learn pages were read from Microsoft's published Markdown source files; [10], [22] and [24] were opened with WebFetch. The Power Pages pricing page could not be opened; prices come from the licensing FAQ [3]. Open issue: compare prices with https://www.microsoft.com/en-us/power-platform/products/power-pages/pricing.
- Open issue: the exact date of the rename to Power Pages is not stated in the sources opened; the article avoids a date and cites the licensing FAQ wording "formerly Power Apps portals" [3].
- Internal links checked: course page (3x), units 3, 4, 6, 9, 14, 18 (artikel-slugs.txt); entities power-pages, web-roles, power-pages-table-permissions, mirko-peters (data/entities.json); blog post what-is-microsoft-power-pages-external-websites-explained (data/sidebar_related.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- WebFetch budget was used up (the Power Pages pricing page on microsoft.com could not be opened). Learn pages were re-read from Microsoft's published Markdown sources on raw.githubusercontent.com (MicrosoftDocs/power-pages-docs, MicrosoftDocs/power-platform).
- Prices re-verified against the licensing FAQ [3] (ms.date October 8, 2026): $200/$75/$50 per 100 authenticated users, $75/$37.50/$25 per 500 anonymous users, tier thresholds, included Dataverse capacity, counting rules, use rights. Open issue remains: cross-check with the microsoft.com pricing page.
- Template conflict confirmed: [10] (July 20, 2026) still says the four Dynamics 365 templates "can't be migrated yet"; [11] (October 2, 2026) lists them as supported. Article text already follows [11] and tells readers to confirm. Kept.
- Re-verified deprecation dates [2] (ms.date December 2, 2026), migration prerequisites [11], intro quote and trial terms [1]. Corrected the Lucene.NET item: it had a migration deadline (October 1, 2024), not a removal date.

### Round B: critic/SEO/expert 2026-12-04

- Short answer tightened to four sentences; it answers the main intent (same product, old portal still runs, what legacy means, migration tools) before the first H2.
- Main keyword added to two H2s ("Power Pages vs Power Apps portals: one product, two eras", "Retire a legacy Power Apps portal: a phased plan").
- Added FAQ "What is the difference between Power Pages and Power Apps?" (frequent search, TechTarget ranks for it); now 7 FAQ items. Trimmed filler to stay within 4,600 words.
- Checked: meta title 53, description 143 characters; course page linked 2x; previous unit 4 (power-apps-code-apps) and next unit 6 (what-is-dataverse) correct. No expert errors found in the migration, security and licensing sections.
- Open issue (unchanged): price cross-check with the microsoft.com Power Pages pricing page; competitive analysis still based on titles and snippets (fetch budget used up).
- Word count (`wc -w`, H1 to end of conclusion): 4587.
- No exam codes, no em dashes, no YouTube links.
