# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Apps Plan Designer, Generative Pages and Power Pages (58 characters) |
| Meta description | How plans, generative pages, Copilot and Power Apps vibe build apps with AI, and how to run Power Pages portals securely. Status and limits, December 2026. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-apps-plan-designer-power-pages/` |
| Main keyword | Power Apps plan designer |
| Search intent | Practical and evaluative: "How do I let AI build a Power Apps solution, which AI route should I use, and how do I take it to external users with Power Pages without leaking data?" Audience: makers, solution architects, Power Platform admins |
| Secondary keywords | plans in Power Apps, generative pages, Power Apps vibe, Copilot in Power Apps create app, Power Pages security, Power Pages table permissions, Power Pages enhanced authorization, Power Pages pricing, Power Pages SPA code sites, Power Pages server logic |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,563 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Apps plan designer generative pages Power Pages 2026" and "Power Apps plan designer vs generative pages vs Copilot create app comparison". Page one holds Microsoft Learn (plans, generative pages, the Copilot landing page, a training unit "Describe the value of Plan Designer"), Microsoft Power Platform blog posts, a Tech Community post on building generative pages, a DEV Community comparison and community recaps.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Plans in Power Apps" (updated November 18, 2026) | 900 | official status (generally available), roles, developer environment routing | no comparison with other AI routes, no governance advice |
| learn.microsoft.com "Generative pages in model-driven apps" (updated December 1, 2026) | 3,000 | regions, language, table limit, production warning | one route only; does not explain where pages fit next to plans and vibe |
| dev.to/wyattdave "Comparing different ways to create apps with AI" (2026) | 1,500 | hands-on test of generative pages, vibe and code apps | no plans, no Power Pages, no licensing, no governance; small sample by the author's own words |
| Power Pages pages on Learn (introduction, table permissions, site visibility) | 500 to 2,000 each | correct security model | spread over many pages; no single go-live checklist; enhanced authorization covered only in a blog post |

**Gaps this article fills:** No page puts the four AI routes (Copilot table creation, plans, generative pages, Power Apps vibe) side by side with status, requirements and the right use. None connects AI-built apps to Power Pages, the product that takes the same Dataverse data to external users, or gives a single security checklist with private-by-default visibility, table permissions, enhanced authorization, the security scan and the web application firewall. This article adds a route decision table, a review workflow for AI output, a Power Pages architecture and license section and two worked examples. Canvas versus model-driven (unit 3) and Dataverse modeling (unit 5) are only linked.

---

# Power Apps Plan Designer, Generative Pages and Power Pages: Build Apps With AI

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Plans (the plan designer) is the copilot-first tool in Power Apps that turns a described business scenario into a full solution: Dataverse tables, canvas and model-driven apps, Power Pages sites, flows and agents. It is generally available [1]. Generative pages build single pages inside model-driven apps from a prompt [2], and Power Apps vibe is a preview web app builder [4]. Power Pages is the product for external websites on the same Dataverse data, with security based on web roles and table permissions [8][9]. Treat every AI result as a draft you review before it reaches users.

> **Key takeaways**
> - There are four AI routes to an app in December 2026: Copilot table creation, plans, generative pages and Power Apps vibe. They differ in scope, status and requirements [1][2][3][4].
> - Plans needs a Dataverse environment, and makers without rights are routed to their own developer environment [1]. Generative pages need an environment in the United States, Great Britain, Australia or Singapore for in-browser authoring, and US English prompts [2].
> - Microsoft says you are "ultimately responsible for validating the code" that generative pages produce [2]. Power Apps vibe is a preview and not for production [4].
> - Power Pages sites are private by default [10]. Dataverse records are restricted until you add table permissions linked to web roles [9].
> - Enhanced authorization, announced in July 2026, enforces Power Pages access inside Dataverse by mapping external users to system users and web roles to security roles [13].
> - Power Pages is licensed per site: $200 per month for 100 authenticated users, $75 per month for 500 anonymous users, as of December 2026 [16].

> **About this unit:** This is unit 4 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers building apps with AI and taking Dataverse data to external users with Power Pages. The previous unit helps you choose between [canvas and model-driven apps](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/). The next unit covers [Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/).

## What changed: from drawing screens to describing outcomes

For years, building a Power App meant dragging controls onto a canvas or configuring forms and views. In 2025 and 2026, Microsoft added several ways to describe what you need and let AI produce a first version. The first video in this unit, "Generative Pages vs Canvas Apps in Power Apps", argues that you should stop building canvas apps by hand. It is a deliberately provocative opinion. Canvas apps are not retired. In September 2026 Microsoft made the canvas authoring agent plugin generally available and added Fluent 2 screen templates for canvas apps [5].

What is true is that the starting point moved. You can now describe a scenario and get tables, apps, flows and even a website draft. The maker's job shifts from building every control to reviewing a data model, a security design and generated code. That shift is real, and it needs a process, because AI drafts look finished long before they are.

## The four AI routes to an app

| Route | Where | What you get | Status and requirements (December 2026) |
|---|---|---|---|
| Copilot table creation | Power Apps home, **Start with data** > **Create new data** | Dataverse tables and relationships from a description, then an app to edit [3] | needs a Dataverse database and the System Customizer role; region availability and cross-region data movement may apply [3] |
| Plans (plan designer) | Power Apps home, plans entry point | a "complete Power Platform solution": Dataverse tables, canvas apps, model-driven apps, Power Pages sites, flows and Copilot Studio agents [1] | generally available, enabled by default; needs Dataverse and an eligible locale [1] |
| Generative pages | inside a model-driven app | a page as React code with business logic, linked to up to six Dataverse tables [2] | in-browser authoring in the US, Great Britain, Australia or Singapore; US English prompts; connectors and custom APIs in preview [2] |
| Power Apps vibe | vibe.powerapps.com | plan, data model and app "in a single design surface" [4] | preview, not for production; needs a Copilot license for work content; canvas and model-driven apps not supported [4] |

### Plan designer: a solution, not a screen

Plans describes itself as "a copilot-first development tool that lets you quickly create comprehensive business solutions" [1]. You describe the use case in natural language and can add images, such as a process diagram or a screenshot of a legacy app [1]. The result spans the whole platform, which makes plans the right starting point when the scenario has several parts: data, an internal app, maybe an external portal and an automation.

Four details matter for admins and architects [1]:

- **Dataverse is required.** The environment must include a Dataverse database.
- **Developer environment routing.** If the current environment doesn't meet the requirements and the maker can use developer environments, they are routed to their own developer environment. Environment makers are redirected there when they save tables. Since November 15, 2026, new developer environments must be managed, so this routing only works where your admin allows it.
- **Roles.** System Administrator, System Customizer and Environment Maker see the entry point. Custom roles need specific privileges on the Plan, Publisher, Entity, Attribute, Solution and Relationship tables; sharing a plan needs the Share privilege on Plan.
- **Plans can't be switched off by a setting.** Microsoft states that plans is generally available, enabled by default and "can't be turned off except through Microsoft Support".

For the maker experience of plans and generative pages, Microsoft states that no additional AI or message credits are needed [2].

### How to create a plan, step by step

1. Sign in to Power Apps and select **Start with a plan** > **Create a plan** on the Home screen [18].
2. Describe the scenario, for example "Employees need to log vacation days, and managers need to approve them." Add a process diagram or a screenshot if you have one, then select **Generate** [18].
3. Review **User requirements**. The requirements agent proposes user roles and needs. Edit them inline or ask Copilot for changes, then select **Looks good** [18].
4. Review the **Data model**. **Show details** opens the data workspace with tables, relationships and a diagram [18]. This is the most important review step.
5. Review the **Technology proposal**, such as a canvas app, a model-driven app and a flow, and check which roles and tables each one uses [18].
6. Select **Save tables**, name the solution and choose a publisher. Apps, flows, sites and agents can be created only after the plan and tables are saved [18].

### Generative pages: AI inside model-driven apps

Generative pages are "an AI-driven experience designed to simplify, accelerate, and improve your app design process in model-driven apps" [2]. The system generates React code for the front end and the business logic, and you refine the page in conversation [2]. The first video's main claim, that generative pages "understand structure", holds: you link Dataverse tables, and the page works with their columns, lookups and choices [2].

Since September 2026, generative pages can be placed inside a model-driven form, not only as standalone pages in navigation, and they can use connectors such as SharePoint and SQL in public preview [5].

The limits are specific [2]:

- Up to six Dataverse tables per page.
- Prompts up to 50,000 characters.
- In-browser authoring only for environments in the United States, Great Britain, Australia or Singapore, with US English prompts.
- "Collaboration isn't supported", so only one maker should work on a page at a time.
- Connector support, custom API support and Application Insights telemetry are preview features.

The video also describes reversible changes in the app agent and built-in accessibility. Treat accessibility as something you test, not something you assume. Microsoft's own wording is that the agent makes "a best-effort attempt" at production-ready code, "including considerations for accessibility and security best practices", but "you're ultimately responsible for validating the code" [2].

### Power Apps vibe: fast, but preview

Power Apps vibe "combines plans, data models, and apps in a single design surface" [4]. It is a preview feature, and "Preview features aren't meant for production use" [4]. Two restrictions make it a separate track from the rest of Power Apps: you need a Copilot license for work content, and "Canvas and model-driven apps aren't supported" in the experience [4]. If you export an app and redeploy it with the PAC CLI, it becomes a new app and disconnects from the original plan [4].

Use vibe to explore ideas and to show stakeholders a working draft. Do not run a business process on it until it is generally available.

### Copilot table creation: the smallest step

The oldest route is still useful. From **Start with data** > **Create new data**, you describe the information to track, and Copilot generates Dataverse tables and relationships. You change them by typing short instructions such as "Add columns to track start and end time", then **Save and open app** [3]. If the maker lacks rights in the current environment, Power Apps asks them to build in their own environment and creates a developer environment if needed, where your admin allows managed developer environments (required since November 15, 2026) [3]. For a single app on two or three tables, this is often faster than a full plan.

## Which route for which job

| Situation | Best route | Why |
|---|---|---|
| A new scenario with data, an internal app, a flow and maybe a portal | Plans | one description, all components, in a solution [1] |
| An existing model-driven app needs a dashboard-style page or a better form experience | Generative page | runs inside the model-driven app on its tables [2] |
| A single tracking app on a few tables | Copilot table creation, then a canvas or model-driven app | small, quick, easy to review [3] |
| An idea you want to show next week, not run next month | Power Apps vibe | fastest draft, but preview [4] |
| A page that must look exactly like a brand guide | custom page or canvas app built by hand | AI output follows its own design system |
| An external site for customers or partners | Power Pages, optionally drafted by plans or Copilot in Power Pages | external users, web roles, table permissions [1][7] |

The choice between canvas and model-driven still applies to what plans generates. Unit 3 covers it in depth: [canvas vs model-driven apps](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/).

## A review workflow for AI-built apps

AI shifts the risk from "it takes too long to build" to "it looks done but nobody checked it". A fixed review process fixes that. This is our recommended sequence.

1. **Start in a developer or sandbox environment.** Plans already routes many makers there [1]. Never generate into the default environment, where every licensed user is a maker (unit 8 covers environment strategy).
2. **Review the data model before any screen.** Check table names, column types, required columns, choice values and relationships. A wrong data type is cheap to fix now and expensive after go-live. Unit 5 covers [Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/).
3. **Name the publisher and the solution.** AI drafts get default names. Set a publisher prefix your organization uses before you build further.
4. **Read generated code like a pull request.** For generative pages, ask: which tables are written, which columns are shown, what happens on error, are there hard-coded values or test data? Microsoft is explicit that validation is your job [2].
5. **Design security on purpose.** Add security roles for internal apps (unit 7) and table permissions for Power Pages [9]. AI does not know who should see salary data.
6. **Test with a normal user.** A System Administrator sees every row and column, so admin tests prove nothing about security.
7. **Move through ALM.** Export the solution as managed and deploy it through a pipeline (unit 19). Remember that only one maker should edit a generative page at a time [2].
8. **Record what was generated.** Keep the prompt and the plan with the solution. When someone asks in a year why a table exists, the prompt is the answer.

### What AI-built apps don't remove

- **Licensing.** An app generated on Dataverse needs a premium license for every user, exactly like a hand-built one (unit 3).
- **Governance.** Data policies, environment routing and Managed Environments still apply.
- **Ownership.** A generated app with no owner fails the same way a hand-built one does.

## Power Pages: Dataverse for people outside your company

The second video of this unit introduces Power Pages. Microsoft defines it as "a secure, enterprise-grade, low-code software as a service (SaaS) platform for creating, hosting, and administering modern external-facing business websites" [6]. Sites use "the same shared business data stored in Microsoft Dataverse" as your apps, flows and agents [6]. The video adds the history: the product was Power Apps portals until it got its own name in 2022.

The key architecture point: Power Pages is not a marketing website builder. It is a data-connected portal. A customer who submits a form creates a Dataverse record that your internal model-driven app, flow or agent can act on immediately. That is why it belongs in this unit next to AI-built apps: plans can generate a Power Pages site as part of a solution [1].

### Building a site

You can start in three ways:

- **Copilot in Power Pages.** On make.powerpages.microsoft.com you describe the site. Copilot generates a site name and address, a home page layout and further pages with text and images, and adds them to the sitemap [7]. This is generally available in all regions except DoD and requires the enhanced data model [7].
- **Templates and the design studio.** The video walks through the four workspaces: pages, styling, data and setup.
- **Code sites (single-page applications).** A code site "runs entirely in the user's browser" and is managed only through source code and CLI tools [14]. You upload it with `pac pages upload-code-site` [14]. Limits apply: no pages or styling workspace, no Liquid, single language only, no out-of-the-box lists and forms, and limited SEO because of client-side rendering [14]. Code sites use the same security model as other sites [14].

For logic on the server, **server logic** lets makers "run JavaScript securely on the server" [15]. It can call external APIs, run Dataverse operations and keep API keys off the client. Tenant admins can block outbound HTTP calls per site [15].

### The trial clock

A trial gives you a full-featured environment "for 30 days at no cost". When it expires, "the site is suspended but not deleted immediately. You have seven days to convert your trial site to production" [6]. Put the conversion date in the project plan on day one.

## Power Pages security in layers

The video's message "security is automatic" is half right. Some defaults are safe. Data access still has to be designed.

| Layer | What it does | Default and action |
|---|---|---|
| Site visibility | private or public | "All sites you create in Power Pages are private by default" [10]. Only Power Platform or Dynamics 365 admins, or System Administrators (allowed by default; a tenant setting can restrict them), can make a site public via **Security** > **Site visibility** [10] |
| Authentication | who signs in | providers such as Microsoft Entra External ID, Microsoft and LinkedIn [8] |
| Web roles | groups of external users | link users to table and page permissions; access is cumulative across roles [8] |
| Page permissions | who sees which page | protect content per page [8] |
| Table permissions | who sees which Dataverse records | records are restricted by default until a permission is linked to a web role [9] |
| Web application firewall | blocks common web attacks | production sites only, not trial; enabled by default when converting a trial to production, admins can opt out [12] |
| Security scan | finds weak settings | **Run Deep Scan** in the Security workspace; anonymous pages by default, authenticated pages optional; English (US) reports [11] |

### Table permissions: the layer that leaks

Microsoft states that "Access to Dataverse records is automatically restricted in Power Pages" for forms, lists, Liquid and the Web API [9]. To open access, you create a table permission and associate it with one or more web roles. "For a table permission to take effect, it has to be associated to one or more web roles" [9].

| Access type | Scope | Typical use |
|---|---|---|
| Global | all records of the table | public product catalog, FAQ |
| Contact | records linked to the signed-in user | "my support cases" |
| Account | records linked to the user's account | "all orders of my company" |
| Self | the user's own contact record | profile page |
| Parent (child permission) | records related to a record the user can already see | order lines under an order |
| Custom (preview) | records matching a FetchXML filter | sites with enhanced authorization only [9] |

The most common leak is a Global read permission on a table that holds customer data, attached to the Authenticated Users role "to make the list work". Every signed-in user then sees every row.

### Enhanced authorization

The video mentions "native Dataverse authorization" in public preview. In July 2026 Microsoft described the feature as Enhanced Authorization: "authorization for external users is now enforced natively in Dataverse" [13]. Each external user (a contact) is mapped to a Dataverse system user per site, and each web role is mapped to a Dataverse security role. These system users get no direct Dataverse access and need no extra license [13]. Makers opt in, the existing configuration is translated, and the feature is enabled only after migration completes [13]. Microsoft Learn labels the feature preview (July 2026) [19], so check the current state in your tenant before you design around it. The Custom access type requires a site with enhanced authorization [9].

## Power Pages licensing (as of December 2026)

| Plan | Price | Includes |
|---|---|---|
| Authenticated users per website | $200 per site per month for 100 users, paid yearly | 2 GB database and 16 GB file capacity per subscription [16] |
| Anonymous users per website | $75 per site per month for 500 users, paid yearly | 0.5 GB database and 4 GB file capacity per subscription [16] |
| Free trial | 30 days | full features [6][16] |

Capacity is sold in packs and assigned at the environment level [16]. Two rights from the licensing FAQ also matter [17]:

- **Power Apps Premium** users can "access unlimited websites", so internal staff who also sign in to the portal are covered.
- **Power Apps per app** covers one custom app or one Power Pages website for $5 per user per app per month, and it is stackable.

Dynamics 365 enterprise users get unlimited Power Pages websites that map to their licensed Dynamics 365 application in the same environment [17].

## Worked example 1: a supplier portal drafted with plans

**Scenario.** A purchasing team handles 80 suppliers by email. They want suppliers to upload certificates, see open purchase orders and report delivery delays. Internally, buyers need a queue.

**Steps.**

1. In a developer environment, the maker describes the scenario in plans: suppliers, contacts, certificates, purchase orders, delay reports; an internal app for buyers; an external site for suppliers; a flow that alerts the buyer on a new delay report [1].
2. The plan proposes five tables, a model-driven app, a Power Pages site and a flow. The maker renames the publisher prefix, changes "Delay Reason" from text to a choice column and adds a required lookup from delay report to purchase order.
3. Security: in Power Pages, a Supplier web role gets Account access on purchase orders (read) and certificates (read, create), and a child permission on order lines [9]. No Global permissions.
4. The site stays private during testing [10]. The team runs a Deep Scan including authenticated pages and fixes two findings [11].
5. On conversion to production, the WAF stays enabled [12]. The solution moves through the pipeline.

**License math (illustrative, December 2026 list prices).** 80 suppliers with about 2 users each = 160 authenticated users, so two packs of 100: 2 × $200 = $400 per month [16]. Six buyers on Power Apps Premium: 6 × $20 = $120 per month, or 6 × $22 = $132 for terms starting from January 1, 2027. Buyers can also use the portal under Premium [17].

## Worked example 2: a generative page in an existing service app

**Scenario.** A service desk runs a model-driven app on Dataverse with cases, assets and contacts. Team leads want one page that shows open cases by asset type with a filter for overdue items and a button to reassign.

**Steps.**

1. Check the environment region. The environment is in Germany, which is not one of the four regions for in-browser authoring [2]. The team uses the documented AI code generation tools outside the browser path instead, which Microsoft lists as available worldwide on public clouds [2], or builds the page in a US test environment and moves it as a solution. Generative pages are solution-aware, but only the first prompt and the published code move with them, not the agent conversation [2].
2. Prompt in US English, linking three tables: case, asset, contact (well below the six-table limit) [2].
3. Review the generated React code: the reassign button writes the owner column; the filter uses the due date column. One hard-coded sample value is removed.
4. Test with a team lead account that has the real security role.
5. Add the page to the app and deploy through the pipeline. One maker owns the page because collaboration isn't supported [2].

**Result.** A page that would have taken days as a custom page was drafted in an hour and reviewed in another. The review, not the generation, took most of the time, which is how it should be.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Treating a plan's output as finished | AI chooses names, types and relationships you did not review | review the data model before screens |
| Generating into the default environment | no ALM, every user is a maker | developer environment, then solution and pipeline [1] |
| Building production processes on Power Apps vibe | preview, not for production [4] | prototype in vibe, build in plans or by hand |
| Several makers on one generative page | collaboration isn't supported [2] | one owner per page |
| Global table permissions on customer data | every signed-in user sees every row | Contact or Account access [9] |
| Making a site public before the security scan | weak settings are exposed | run Deep Scan first [11], then change visibility [10] |
| Forgetting the trial date | site suspended after 30 days, seven days to convert [6] | convert early, note the date |
| Assuming AI output is accessible | Microsoft calls it best effort [2] | test with keyboard and a screen reader |

## Limits and licensing (as of December 2026)

- **Plans:** generally available, enabled by default, Dataverse required, eligible locale required; can be turned off only through Microsoft Support [1].
- **Generative pages:** model-driven apps only, six tables per page, 50,000-character prompts, four regions and US English for in-browser authoring; connectors and custom APIs in preview [2]. No extra AI credits for the maker experience [2].
- **Power Apps vibe:** preview, Copilot license for work content, no canvas or model-driven apps [4].
- **Power Pages:** $200 per site per month for 100 authenticated users, $75 for 500 anonymous users [16]; WAF for production sites only, not in Singapore Local, China or UAE [12]; security scan reports in US English [11]; code sites with limits listed above [14].
- **Users of generated apps:** same premium license rules as hand-built apps [17].

## FAQ

### What is the plan designer in Power Apps?

Plans, often called the plan designer, is a copilot-first tool in Power Apps. You describe a business scenario, and it generates Dataverse tables, canvas and model-driven apps, Power Pages sites, flows and Copilot Studio agents. It is generally available as of December 2026 [1].

### What is the difference between plans and generative pages?

Plans builds a whole solution across the platform [1]. Generative pages build one page inside a model-driven app, as React code linked to up to six Dataverse tables [2].

### Is Power Apps vibe ready for production?

No. As of December 2026, Power Apps vibe is a preview feature, and Microsoft says preview features "aren't meant for production use" [4].

### Do generative pages replace canvas apps?

No. Generative pages work only in model-driven apps [2], and Microsoft still develops canvas apps, for example with the canvas authoring agent plugin made generally available in September 2026 [5].

### Is a Power Pages site public when I create it?

No. "All sites you create in Power Pages are private by default." An admin changes visibility under **Security** > **Site visibility** [10].

### How much does Power Pages cost?

As of December 2026, $200 per site per month for 100 authenticated users and $75 per site per month for 500 anonymous users, paid yearly, plus a 30-day free trial [16].

### How do I stop Power Pages users from seeing other customers' data?

Use table permissions with Contact or Account access, linked to web roles, instead of Global access [9]. Run the security scan before going public [11].

## Conclusion and next steps

AI has changed how Power Apps projects start. Plans can draft a full solution, generative pages add AI-built pages to model-driven apps and Power Apps vibe shows where the product is heading. None of them removes the work that makes an app safe: a reviewed data model, deliberate security, ALM and an owner. Power Pages takes the same Dataverse data to customers and partners. Its defaults are good, but table permissions decide whether a portal protects or leaks data.

**Your next steps**

- [ ] Create a plan for one real scenario in a developer environment and review its data model line by line
- [ ] Check whether your environments are in a region where generative pages can be authored in the browser
- [ ] List every Power Pages site in your tenant with its visibility, WAF status and last security scan
- [ ] Replace any Global table permission on customer data with Contact or Account access
- [ ] Continue with unit 5 on [Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-advanced/)

Related reading on m365.fm: [What Is Microsoft Power Pages?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/) · [Turn an Excel spreadsheet into a Power App with Copilot](https://www.m365.fm/community/u/mirko-p/blog/turn-an-excel-spreadsheet-into-a-power-app-with-copilot/) · Unit 7: [Dataverse security roles](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/) · Unit 19: [ALM pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/) · Glossary: [generative pages](https://www.m365.fm/entity/generative-pages/), [Power Apps vibe](https://www.m365.fm/entity/power-apps-vibe/), [Power Pages](https://www.m365.fm/entity/power-pages/), [Power Pages table permissions](https://www.m365.fm/entity/power-pages-table-permissions/), [Power Pages server logic](https://www.m365.fm/entity/power-pages-server-logic/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Plans in Power Apps (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/plan-designer/plan-designer (S)
2. Generative pages in model-driven apps (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages (S)
3. Create an app by describing it to Copilot (last updated April 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-conversations-create-app (S)
4. Create an app with a plan in Power Apps vibe (preview; last updated July 13, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/vibe/create-app-data-plan (S)
5. Treacy, T.: What's new in Power Platform: September 2026 feature update (September 17, 2026). Microsoft Power Platform Blog. https://microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-september-2026-feature-update (S)
6. What is Power Pages (last updated April 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/introduction (S)
7. Create a site with Copilot (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/getting-started/create-site-copilot (S)
8. Power Pages security (last updated July 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/power-pages-security (S)
9. Configure table permissions (last updated July 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/table-permissions (S)
10. Site visibility in Power Pages (last updated October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/site-visibility (S)
11. Security scan (page date November 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/security-scan (S)
12. Enable Web Application Firewall for a website (last updated February 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/configure-web-application-firewall (S)
13. Power Pages Enhanced Authorization (July 31, 2026). Microsoft Power Platform Developer Blog. https://devblogs.microsoft.com/powerplatform/power-pages-enhanced-authorization/ (S)
14. Create and deploy a single-page application in Power Pages (last updated July 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/configure/create-code-sites (S)
15. Server logic overview (last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/power-pages/configure/server-logic-overview (S)
16. Power Pages pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-pages/pricing (S)
17. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
18. Create a plan (last updated February 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/plan-designer/create-plan (S)
19. Enable enhanced authorization (preview) (ms.date July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/security/unify-pages-security-with-dataverse (S, Round A of sibling course)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 4 "AI-built apps and Power Pages". Videos: wf4jylkKx1M "Generative Pages vs Canvas Apps in Power Apps" (opinion piece; "stop building canvas apps" flagged; canvas apps are not retired [5]), LpMEQiPNgMo "Microsoft Power Pages: Build External Portals Fast" (German transcript and summary reviewed).
- Video flags: LpMEQiPNgMo says every site has a WAF and a CDN automatically; Learn says WAF is for production sites only and enabled by default on conversion from trial [12], and the security overview names Azure Front Door as an integration option [8]. The article follows Learn. Its "native Dataverse authorization in public preview" is described with Microsoft's July 2026 name Enhanced Authorization [13]; status not stated by Microsoft. It lists Google among sign-in providers; [8] names Entra External ID, Microsoft and LinkedIn (Google not repeated in the article).
- Boundaries: unit 3 (app type choice) linked only; unit 5 (data modeling), unit 7 (security roles), unit 8 (environments), unit 19 (ALM) linked only. Copilot Studio agents only named as plan output.
- Not from a source: the route decision table's last rows, the eight-step review workflow (our recommendation), both worked examples and license math (illustrative), the "most common leak" statement.
- Worked example 2: the alternative path for non-listed regions relies on [2] saying the AI code generation tools "are available worldwide on public clouds"; the detailed external tools page was not opened. [2] documents that generative pages are solution-aware (first prompt and published code move); a cross-region move was not tested.
- Example arithmetic: 2 × $200 = $400; 6 × $20 = $120; 6 × $22 = $132.
- Volatile: plans GA status and Copilot switch [1]; generative page regions and previews [2]; vibe preview [4]; Enhanced Authorization status [13]; Power Pages prices [16]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 4 section of `microsoft-power-platform-guide.md`, the German transcripts and summaries of wf4jylkKx1M and LpMEQiPNgMo, and 17 sources opened today.
- Changes against the big guide: plans now documented as generally available and enabled by default [1]; generative pages can be placed in forms and use connectors in preview [5]; Copilot site creation GA [7]; site visibility, security scan, WAF, Enhanced Authorization, code sites and server logic added [10]-[15].
- Internal links checked in repo data: course page (2x plus about box), units 3, 5, 7, 19 (slug list); blog posts what-is-microsoft-power-pages-external-websites-explained and turn-an-excel-spreadsheet-into-a-power-app-with-copilot (approved, publish true); entities generative-pages, power-apps-vibe, power-pages, power-pages-table-permissions, power-pages-server-logic, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Open: Enhanced Authorization GA or preview status; whether plans' "eligible locale" list matches the generative pages regions (not documented on [1]).
- Word count (`wc -w`, H1 to end of conclusion): 4365.

### Round A: fact check 2026-12-04

- Re-checked today: [1] plans GA, enabled by default, roles and privileges; [2] regions, US English, 50,000 characters, collaboration, validation quote, solution awareness; [4] vibe preview and limits; [7] Copilot site creation GA except DoD; [9] Custom access type (preview) needs enhanced authorization; [10] visibility roles; [12] WAF production only, opt-out, Singapore Local/China/UAE; [13] blog; [16] prices and capacities; [17] per app and Power Pages rights.
- Corrections: the Microsoft Support switch statement now refers to plans, not "Copilot features" [1]; site visibility: System Administrators allowed by default, a tenant setting can restrict them [10]; per app price wording "per user per app per month" [17]; worked example 2 now cites [2] for solution-aware generative pages (only first prompt and published code move).
- WAF production-only claim confirmed. Open: Enhanced Authorization preview vs GA is stated neither in [13] nor in [9]; text keeps the "check your tenant" caveat.

### Round B: critic/SEO/expert 2026-12-04

- Main keyword "Power Apps plan designer" had no how-to: added "How to create a plan, step by step" (Start with a plan > Create a plan, requirements, data model, technology proposal, Save tables) from the new source [18], opened today (last updated February 18, 2026). H3 renamed to "Plan designer: a solution, not a screen".
- Meta title 58 and description 155 characters; FAQ 7 questions; course page 2x; previous (unit 3) and next (unit 5) links correct.
- Checked the Power Pages pricing page [16]: capacity packs of 100 (authenticated) and 500 (anonymous) per site per calendar month; the page does not say "unique users", so the example keeps its wording.
- Open: Enhanced Authorization status (from Round A).
- Word count (`wc -w`, H1 to end of conclusion): 4,563.
