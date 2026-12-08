# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Platform Architecture: How the Parts Fit (2026) (53 characters) |
| Meta description | How Power Apps, Power Automate, Power BI, Copilot Studio and Dataverse fit together: layers, environments, connectors, integration points and licensing. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-platform-architecture/` |
| Main keyword | Power Platform architecture |
| Search intent | Informational and practical: "How do the Power Platform products fit together, and how do I design a solution across them without licensing or governance surprises?" Audience: makers who outgrew single apps, Microsoft 365 admins, IT leads and solution owners |
| Secondary keywords | Power Platform components, how Power Apps and Power Automate work together, Power Platform environments, Dataverse architecture, Power Platform connectors standard vs premium, Power Apps visual Power BI, Power Automate visual Power BI, Power Platform licensing 2026 |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,583 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Platform architecture components environments Dataverse connectors 2026" and "Power Platform architecture explained how Power Apps Power Automate Power BI Copilot Studio fit together".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com training module "Power Platform architecture" (units on environments and data) | short units, about 500 each | official vocabulary, environments, data | training format split over many pages; no licensing consequences, no integration limits, no 2026 changes |
| learn.microsoft.com Power Platform and Copilot Studio Architecture Center (key concepts, reference architectures) | hub with many articles | deep reference architectures, updated monthly in 2026 | assumes you already know how the parts relate; no beginner-to-practitioner map |
| c-sharpcorner.com blog "Microsoft Power Platform: Power Apps, Power BI, Power Automate, Power Pages, Copilot Studio" | about 1,000 | short product list | product brochure level; no environments, no connectors tiers, no limits, no sources |
| packtpub.com "Power Platform Solution Architect's Handbook" chapter | book excerpt | structured architecture thinking | paywalled, from 2022, no Copilot Studio, no current licensing |

**Gaps this article fills:** No ranking page explains the platform as a set of layers with a control plane, and shows the real integration points between products with their limits (for example the 1,000-record cap in both Power BI visuals). None reflects the late-2026 changes: Dataverse for Teams is deprecated, unmanaged developer environments are suspended from December 15, 2026, and the Power Apps Premium list price rises on January 1, 2027. This article gives a layer model, an integration table, a licensing table as of December 2026, two worked examples and a design checklist. Details of each layer are left to the later units of the course and only linked.

---

# Power Platform Architecture: How Power Apps, Power Automate, Power BI and Copilot Studio Fit Together

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** The Power Platform is not six separate tools. It is one tenant-wide platform with a shared control plane (Microsoft Entra ID, environments, data policies and the admin center), a shared data option (Dataverse) and shared plumbing (connectors). Power Apps, Power Pages, Power BI and Copilot Studio are the faces people use. Power Automate and Power Fx carry the logic between them. Design a solution by deciding the data layer and the environment first, then pick the products that sit on top.

> **Key takeaways**
> - Microsoft lists six parts under Power Platform: Power Apps, Power Automate, Power BI, Power Pages, Dataverse and Copilot Studio [4].
> - The environment is the unit of isolation. It belongs to one Entra tenant and one geography, and holds zero or one Dataverse database [1].
> - Connectors are the shared plumbing. The connector tier, not the product, decides whether users need a premium license [2][6].
> - Integration points have hard limits. The Power Apps visual and the Power Automate visual in Power BI both pass at most 1,000 records [7][8].
> - Microsoft 365 licenses cover apps and flows with standard connectors. Dataverse, premium, on-premises and custom connectors need a standalone plan [2].
> - As of December 2026, Power Apps Premium lists at $20 per user per month and rises to $22 on January 1, 2027 for new purchases and renewals [3].
> - Dataverse for Teams is deprecated, and unmanaged developer environments are suspended from December 15, 2026 [1][2]. Plan new work without them.

> **About this unit:** This is unit 1 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit gives you the architecture map that the other 19 units fill in. The next unit covers [Power Fx in Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/) and where each formula language runs.

## Why architecture matters before the first app

Most Power Platform estates are not designed. They grow. A flow copies form answers into a list. Someone adds an app. A manager asks for a report. A year later a department depends on twelve artifacts that live in the default environment, run on one person's connections and use three different data stores.

The first video of this unit shows the opposite path: one expense approval that uses every product on purpose. An employee submits an expense in an app, a flow routes it, a report shows the totals and an agent answers "what is still open?". The second video is a tour of Power Apps itself, including where apps appear in Microsoft 365 and how Entra ID controls who can open them.

This article adds what decides whether a solution survives its second year: boundaries, integration points and cost.

Three questions drive every Power Platform design:

1. **Where does the data live?** A SharePoint list, Dataverse, SQL Server or a line-of-business system. This decides security, scale and licensing.
2. **Which environment does the work belong in?** This decides who can build, who can run it and which data policy applies.
3. **Which connectors does the solution touch?** This decides the license tier for every user and whether the data policy allows the combination.

Product choice comes after these three answers, not before.

## The layer model: four layers and a control plane

Microsoft does not publish one official layer diagram for the Power Platform. The model below is ours. It is a practical way to sort decisions, and every fact in it comes from Microsoft documentation.

| Layer | What sits there | Main question |
|---|---|---|
| Experience | Power Apps (canvas and model-driven), Power Pages, Power BI reports, Copilot Studio agents | Who uses it and on which device or channel? |
| Logic | Power Automate cloud and desktop flows, Power Fx formulas, Dataverse business rules and plug-ins | Where does a rule run, and when? |
| Data | Dataverse, or external sources through connectors (SharePoint, SQL Server, Dynamics 365, third-party APIs) | Who owns the data, and how is it secured? |
| Connectivity | Standard, premium and custom connectors; the on-premises data gateway | Which services are touched, and at which license tier? |
| Control plane | Microsoft Entra ID, environments, security roles, data policies, the Power Platform admin center | Who may build, run and see what? |

Read the table from the bottom up. The lower layers decide what is possible. The upper ones are easiest to change later.

### Experience layer

Microsoft describes each product in one line on its Power Platform page [4]:

- **Power Apps:** "Build intelligent, custom business apps fast with enterprise-ready controls."
- **Power Pages:** "Create data-driven websites fast, using trusted data and governance to keep experiences secure."
- **Power BI:** "Make better decisions with real-time insights and scalable reporting."
- **Copilot Studio:** "Build and manage agents at scale with built-in security, compliance, and administrative oversight."

In architecture terms, the difference is the audience and the interaction:

| Product | Audience | Interaction | Typical data path |
|---|---|---|---|
| Canvas app | employees | screens designed by the maker | connectors or Dataverse |
| Model-driven app | employees | screens generated from the Dataverse model | Dataverse only |
| Power Pages site | people outside your organization | website, anonymous or signed in | Dataverse |
| Power BI report | readers and decision makers | read and filter | semantic model over many sources |
| Copilot Studio agent | employees or customers | conversation in Teams, Microsoft 365 Copilot, websites | knowledge sources, tools and flows |

The choice between canvas and model-driven apps is unit 3 of this course: [canvas vs model-driven apps](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/). External portals with Power Pages are unit 4.

### Logic layer

Business logic can live in three places, and Microsoft's own guidance ranks them. "Power Fx should be the primary method for creating business logic in Power Apps" [10]. Power Automate "serves as an asynchronous mechanism to offload processing from the Power App" [10]. When a rule controls changes to the database, "Dataverse plug-ins combined with Power Fx are the recommended solution" [10].

That gives a simple rule of thumb:

- A value that must be right while a user looks at a screen: Power Fx in the app.
- Work that must happen once, after an event, across several services: a cloud flow.
- A rule that must hold no matter which app, flow or integration writes the record: Dataverse.

Unit 2 goes deeper into where Power Fx runs and where flows use a different expression language.

### Data layer

Dataverse is the platform's own data store. Microsoft defines it plainly: "Dataverse lets you securely store and manage data that's used by business applications" [5]. It adds what a list or a spreadsheet lacks: business units, role-based, row-based and column-based security, calculated columns, business rules and code-based logic [5]. Dynamics 365 applications such as Sales and Customer Service store their data in Dataverse, so Power Apps can work directly against that data without a separate integration [5].

You do not have to use Dataverse. Many good solutions run on SharePoint lists or SQL Server. Data modeling is unit 5, and the trade-offs between the stores are unit 6: [Dataverse vs SharePoint lists](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-vs-sharepoint-lists/).

### Connectivity layer

Connectors wrap services so that apps, flows and agents can call them without code. Microsoft's connector reference covers "all connectors currently provided for Microsoft Power Automate, Microsoft Power Apps, and Azure Logic Apps" and marks each one as Standard or Premium [6]. The tier depends on the product: a connector can be Premium in Power Automate and Power Apps but Standard in Logic Apps [6].

The tier matters more than any other design detail for cost. The licensing FAQ states it directly: "A standalone Power Apps or Power Automate plan license is required to access all Premium, on-premises, and custom connectors" [2]. The SQL Server, Azure SQL, Azure Blob Storage, Dynamics 365, Event Hubs and Service Bus connectors are classified as Premium [2].

### Control plane

The control plane is everything an admin configures before makers start. Entra ID provides identity. Environments provide isolation. Security roles decide who can build and who can run. Data policies decide which connectors may be combined. The Power Platform admin center ties them together. Governance at scale is unit 8: [Managed Environments and data policies](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

## Environments: the unit of isolation

If you remember one term from this unit, make it **environment**. Microsoft describes an environment as a space for storing, managing and sharing an organization's business data, apps, chatbots and flows, which also separates apps with different roles, security requirements or audiences [1].

Four properties make the environment the core architecture decision:

1. **One tenant.** Each environment belongs to one Entra tenant. Its resources are accessible only to users in that tenant [1].
2. **One geography.** Each environment is bound to one geographic location, and the items in it stay there [1].
3. **Zero or one database.** Each environment can have zero or one Dataverse database [1].
4. **Its own data boundary.** Apps in an environment connect only to data sources deployed in the same environment [1].

### Environment types as of December 2026

| Type | Purpose | What to know |
|---|---|---|
| Default | experiments and light personal productivity | created per tenant; every new Power Apps user gets the maker role; can't be deleted [1] |
| Production | permanent business work | requires 1 GB of available database capacity [1] |
| Sandbox | development and test | can be copied and reset [1] |
| Trial | short tests | expires after 30 days [1] |
| Developer | a maker's own space | unmanaged developer environments can't be created from November 15, 2026 and are suspended from December 15, 2026; only managed developer environments remain, one per user [1] |
| Dataverse for Teams | apps inside Teams | deprecated; no new environments since November 15, 2026 [1][2] |

The last two rows changed in late 2026. Move valuable work out of unmanaged developer environments now [1], and build new team apps in a regular environment; unit 6 has the migration path.

### The default environment is not a production environment

Microsoft's guidance on the default environment is clear. It is for experimentation and lightweight trials, it has no backup guarantees, and every licensed user has the maker role there [1]. Microsoft recommends renaming it to something descriptive and giving the System Administrator role to a few trusted users only [1].

An architecture rule follows from that: anything a department depends on gets its own environment, or at least a shared production environment that is not the default.

### A typical environment layout

For a mid-sized organization, a common layout looks like this. It is our recommendation, not a Microsoft rule.

| Environment | Type | Dataverse | Who builds | Purpose |
|---|---|---|---|---|
| Personal productivity | default (renamed) | no own solutions | everyone | personal flows, small list apps |
| Department dev | sandbox | yes | department makers | development and test |
| Department prod | production | yes | nobody directly; deploys via pipeline | the apps people depend on |
| IT integration | production | yes | IT | flows that touch SQL Server, ERP or HR systems |

Deployment between dev and prod is unit 19: [ALM with pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

## Identity and access: who can build, run and see

Every Power Platform artifact runs under an Entra identity. That shapes three design questions.

**Who can open the environment?** Admins assign the Environment Admin and Environment Maker roles to users or security groups [1]. Environment Admins can manage roles, provision Dataverse and set data policies. Environment Makers can create apps, connections, custom connectors and flows [1]. Security groups can't be assigned to developer environments [1].

**Who can see the data?** Role assignment at the environment level does not grant access to the Dataverse database. That access is granted separately [1]. Inside Dataverse, layered security decides what each user sees, which is unit 7.

**Whose connection runs the work?** A connection is one account's sign-in to a connector. When a flow runs with the maker's connection, it can read whatever the maker can read. Designs that depend on one person's account break when that person leaves. For flows that run for many people, plan a service account or service principal ownership from the start.

## Where the products meet: integration points and their limits

The value of the platform is in the joins between products, and each join has limits. These are the ones you meet first.

| From | To | How | Limit or condition |
|---|---|---|---|
| Canvas app | cloud flow | a control calls the flow with `FlowName.Run(...)` from Power Fx; the flow uses the Power Apps trigger [9] | the flow keeps running even if the user closes the app [9] |
| Cloud flow | canvas app | the flow returns values to the app | design for asynchronous work; Microsoft calls flows an asynchronous mechanism [10] |
| Power BI report | canvas app | Power Apps visual passes report data through `PowerBIIntegration` [7] | up to 1,000 records; the visual can't filter the report or send data back to it [7] |
| Power BI report | cloud flow | Power Automate visual adds a button that runs a flow with the report's filtered data [8] | at most 1,000 records; not supported for embedded analytics or Publish to web [8] |
| Copilot Studio agent | flow logic | agents use Power Fx for variables and conditions [13] | US-style number formats only [13] |
| Dataverse | everything | one store used by Power Apps, Power Automate and Power BI [5] | needs Dataverse capacity and premium licensing [2] |

Three details from this table save real projects:

1. **The 1,000-record cap.** A Power BI page that shows 20,000 rows can pass only 1,000 of them to an app or a flow [7][8]. If the business process needs all rows, the flow must query the source itself, not rely on the visual.
2. **Flows built from the report.** The Power Automate visual only sees report fields if you create the flow from inside the report, not in the Power Automate portal [8].
3. **Sharing is separate.** An app embedded in a Power BI report must be shared on its own [7], and readers need run permission on a flow [8]. A report that "works for me" often fails for the first reader for this reason.

### Power Automate limits that shape architecture

Flows have hard limits that change design decisions [12]:

| Limit | Value |
|---|---|
| Run duration | 30 days; pending approvals time out after that |
| Run history retention | 30 days |
| Actions per flow | 500 |
| Nesting depth | 8 |
| Apply to each | 5,000 items on the Low performance profile, 100,000 on others |
| Requests per 24 hours | about 10,000 (Low), 200,000 (Medium), 500,000 (High) |
| Failing or throttled flows | turned off after 14 days |

Two consequences. A process that waits longer than 30 days for a human cannot be one flow run; it needs state in a table and a new run per step. And 30 days of run history is not an audit trail; unit 9 shows how to log outside the run history: [Power Automate error handling](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/).

## Licensing architecture as of December 2026

Licensing is part of the architecture because one connector can change the license tier for every user of a solution.

### What Microsoft 365 already includes

The licensing FAQ says Microsoft 365 customers "can continue to run standalone apps to extend and customize Microsoft 365 using standard connectors," and "there's no limit on the number of applications" [2]. A limited set of Dataverse capabilities was added to Microsoft 365 licenses, but "a standalone Power Apps, Power Automate, or Copilot Studio plan is still needed to run apps/flows/bots with Dataverse" [2].

### What needs a standalone plan

| Design choice | License consequence |
|---|---|
| App or flow only uses SharePoint, Outlook, Teams, Excel in OneDrive | covered by Microsoft 365 [2] |
| Any Premium connector, such as SQL Server or Dynamics 365 | standalone Power Apps or Power Automate plan for each user [2] |
| A custom connector to your own API | standalone plan [2] |
| On-premises data through the gateway | standalone plan [2] |
| Dataverse as the data store | standalone plan plus Dataverse capacity [2] |
| Unattended desktop flows | Power Automate Process, per bot [2] |

### List prices

US list prices with annual billing, as of December 2026:

| Plan | Price | Source |
|---|---|---|
| Power Apps Premium | $20 per user per month; $22 from January 1, 2027 | [3] |
| Power Apps Premium, 2,000-seat minimum | $12; $14 from January 1, 2027 | [3] |
| Power Automate Premium | $15 per user per month | [2] |
| Power Automate Process | $150 per bot per month | [2] |

The January 2027 price applies to new purchases, renewals and co-terminations on or after that date. "Existing subscriptions will retain their current price through the end of their subscription term" [3]. Power Apps rights included in Microsoft 365 and Dynamics 365 plans are not affected [3].

If you plan a premium rollout and your renewal falls in early 2027, the timing of the purchase is now an architecture budget question.

## Worked example 1: the expense approval from the video

The first video uses an expense approval to show all products working together. Here is the same scenario with architecture decisions attached. The numbers are illustrative.

**Scenario:** 150 employees submit expenses. Expenses over $500 need a manager approval. Finance wants a monthly report. Employees want to ask "what is still open?".

| Layer | Decision | Reason |
|---|---|---|
| Control plane | a "Finance" production environment plus a sandbox for development | department work does not belong in the default environment [1] |
| Data | Dataverse tables for Expense and Approval | row-level security so employees see only their own expenses [5] |
| Logic | Power Fx in the app for totals and validation; a cloud flow for routing; a Dataverse rule that rejects negative amounts | each rule in the place Microsoft recommends [10] |
| Experience | a canvas app for mobile submission, a Power BI report for finance, a Copilot Studio agent for status questions | three audiences, three faces on one data store |
| Connectivity | Dataverse, Office 365 Users, Approvals, Teams | Dataverse makes the solution premium [2] |

**License math (illustrative, list prices):** every employee who runs the app on Dataverse needs a premium plan. With Power Apps Premium at $20, that is 150 × $20 = $3,000 per month. A renewal on or after January 1, 2027 at $22 costs 150 × $22 = $3,300 per month [3]. If these users need only this one app, Power Apps per app at $5 per user per app costs 150 × $5 = $750 per month [2]. Price both options before you pick a plan.

**The cheaper alternative:** store expenses in a SharePoint list, keep only standard connectors, and accept list-level permissions instead of row-level security. The solution then runs on Microsoft 365 licenses [2]. The trade-off is security and scale, not features. Unit 6 helps you decide.

**What the video does not show:** the agent's access. An agent that answers "what is still open?" must see only the asking user's expenses. That needs the agent to query Dataverse as the user, not with a maker's connection. Unit 14 covers agent knowledge sources.

## Worked example 2: the app that turned premium overnight

**Scenario:** A team built a canvas app on a SharePoint list for 60 field technicians. It ran on Microsoft 365 licenses. A developer then added one screen that reads part numbers from the ERP's SQL Server database.

**What happened:** the SQL Server connector is Premium [2]. From that moment every technician who opens the app needs a standalone license. Nobody budgeted for it.

**Architecture fixes, in order of preference:**

1. **Keep the app standard.** Let a flow owned by IT copy the part numbers from SQL Server into a SharePoint list every night. Only the flow's owner needs a premium license. The app stays on standard connectors.
2. **Accept premium on purpose.** If live data matters, license the users and move the app's data to Dataverse at the same time, since you pay for it anyway.
3. **Check the data policy.** If the environment's data policy blocks SQL Server combined with SharePoint, neither path works without a policy change. Unit 8 explains data policies.

The lesson is that connector choice is a licensing decision. Review it before the first premium connector goes into a shared app.

## Architecture checklist before you build

Use this list for every solution that more than one person will depend on:

- [ ] The data store is chosen on purpose: SharePoint list, Dataverse or an external system.
- [ ] The solution lives in a named environment, not the default environment.
- [ ] The environment has a data policy, and the solution's connectors are allowed together.
- [ ] Every connector is checked for its tier, and the license impact is costed.
- [ ] Flows that run for many people use a service account or service principal, not a person.
- [ ] Development happens in a sandbox, inside a solution, and reaches production through a pipeline.
- [ ] Each integration point is checked against its limit (1,000 records for Power BI visuals, 30 days for flow runs).
- [ ] Error handling and logging exist before the first user sees the solution.
- [ ] An owner and a deputy are named for every app, flow and agent.

## Common mistakes

1. **Building production apps in the default environment.** Every licensed user is a maker there and there are no backup guarantees [1].
2. **Ignoring connector tiers.** One Premium connector changes the license for every user [2].
3. **Treating run history as an audit log.** It is kept for 30 days [12].
4. **Long waits inside one flow.** Runs end after 30 days, including pending approvals [12].
5. **Relying on a Power BI visual for full data sets.** Both visuals stop at 1,000 records [7][8].
6. **Planning new Dataverse for Teams apps.** The environment type is deprecated [1][2].
7. **Flows on a personal account.** When the person leaves, the flow fails silently.

## Limits and honest critique

The Power Platform is strong when processes are clear, data is moderate in size and the people who build are close to the business. It is weaker in three areas.

**Complex transactions.** Flows are asynchronous and stateless between runs. A process that needs strict transactional consistency across systems belongs in Dataverse plug-ins or in code, not in a chain of flows. Microsoft's own guidance points rules that control database changes to Dataverse [10].

**Licensing complexity.** The license tier follows connectors and data, not products. That is logical but hard to explain to budget owners. Price changes, like the January 2027 increase [3], make long-term cost planning harder.

**Sprawl.** The open default environment is the reason the platform spreads fast, and also the reason estates get messy. Governance is not optional at scale.

The second video compares low-code with AI coding tools such as Claude Code. Treat that segment as opinion. Its claim that Copilot in model-driven apps became generally available with a 2026 release wave was not verified and is not used here.

## What the videos say and what changed

| Video statement | Status in December 2026 |
|---|---|
| "Try it free with a developer plan" | still possible, but unmanaged developer environments are suspended from December 15, 2026; use a managed developer environment [1] |
| Teams as a place to build small apps | Dataverse for Teams is deprecated; no new environments since November 15, 2026 [1][2] |
| Prices shown or implied | Power Apps Premium rises from $20 to $22 on January 1, 2027 [3] |
| Product list (BI, Apps, Automate, Copilot Studio, Dataverse) | still correct; Power Pages is also part of the platform [4] |

## FAQ

### What are the main components of the Power Platform?

Microsoft lists Power Apps, Power Automate, Power BI, Power Pages, Dataverse and Copilot Studio [4]. In practice, connectors, environments, Power Fx and the admin center are just as important, because they tie the products together.

### How do Power Apps and Power Automate work together?

A control in a canvas app calls a flow with a Power Fx formula such as `FlowName.Run(...)`, and the flow starts with the Power Apps trigger [9]. Microsoft recommends Power Fx for logic inside the app and flows for asynchronous work across several services [10].

### Is Power BI part of the Power Platform?

Yes. Microsoft still lists Power BI on its Power Platform page [4]. Power BI connects to apps and flows through the Power Apps visual and the Power Automate visual, each limited to 1,000 records [7][8].

### What is a Power Platform environment?

An environment is a container for apps, flows, agents and data. It belongs to one Entra tenant and one geography and can hold zero or one Dataverse database [1].

### Do I need Dataverse to use the Power Platform?

No. Apps and flows can run on SharePoint, Excel or other sources through connectors. Dataverse adds layered security, business logic and a shared data model, and it needs a standalone license [2][5].

### Is the Power Platform included in Microsoft 365?

Partly. Microsoft 365 licenses cover apps and flows with standard connectors and no limit on the number of apps. Premium, on-premises and custom connectors and Dataverse need a standalone plan [2].

### How much does Power Apps Premium cost in 2026?

As of December 2026, the US list price is $20 per user per month with annual billing. It rises to $22 on January 1, 2027 for new purchases and renewals [3].

## Conclusion and next steps

Power Platform architecture is mostly about the parts users never see. The environment decides who can build and where data stays. The data store decides security and license tier. Connectors decide what the solution may touch and what it costs. Once those three are clear, choosing between an app, a flow, a report and an agent is the easy part.

Next steps:

1. Open the Power Platform admin center and list your environments. Mark which ones have Dataverse and which hold work people depend on.
2. Pick one existing solution and run the checklist above against it.
3. Move anything valuable out of unmanaged developer environments before December 15, 2026.
4. Continue with unit 2, [Power Fx in Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/), to see where each formula language runs.

The full course with all 20 units, the final test and the certificate is on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He helps organizations plan, build and govern solutions on Microsoft 365 and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked today.

1. Environments overview (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/environments-overview (S)
2. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
3. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
4. Microsoft Power Platform product page. Microsoft. https://www.microsoft.com/en-us/power-platform (S)
5. What is Microsoft Dataverse? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro (S)
6. Connector reference overview (updated November 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/connector-reference/ (S)
7. Power Apps visual for Power BI (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/powerapps-custom-visual (S)
8. Create a Power Automate visual for Power BI (last updated December 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-gb/power-BI/create-reports/power-bi-automate-visual (S)
9. Add a flow to a canvas app. Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/how-to/trigger-flow (S)
10. Integrating cloud flows with Power Apps (coding guidelines). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/integrating-cloud-flows-power-apps (S)
11. What's new in the Power Platform and Copilot Studio Architecture Center (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/architecture/whats-new (S)
12. Limits of automated, scheduled, and instant flows. Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S)
13. Create expressions using Power Fx in Copilot Studio (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-power-fx (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 1 "Power Platform at a glance". Videos: 17tFgAmcpbk "Power BI, Apps & Automate: Master the Power Platform Today" (developer plan tip flagged: unmanaged developer environments suspended from December 15, 2026), zSAhUDxEuBs "What is Microsoft PowerApps? The Complete Beginner's Guide" (Claude Code segment flagged as opinion; claim about Copilot in model-driven apps GA not verified, not used).
- Boundary to the sister course Power Platform Foundations: no product-by-product beginner tour; focus on layers, environments, connectors, integration limits and licensing.
- Boundaries inside this course: Power Fx and flow expressions only pointed to (unit 2); canvas vs model-driven (unit 3), Power Pages (unit 4), Dataverse modeling (unit 5), lists vs Dataverse (unit 6), security (unit 7), governance (unit 8), error handling (unit 9), agent knowledge (unit 14), ALM (unit 19) are linked, not explained.
- The layer model is our own framing and is labeled as such. The environment layout table, the checklist and both worked examples are our recommendations; example 1 arithmetic: 150 × $20 = $3,000; 150 × $22 = $3,300.
- Statements from general knowledge, not from an opened page: a connection is one account's sign-in; service account or service principal ownership advice; "flows are stateless between runs" in the critique. Source [10] supports the asynchronous character only.
- [12] showed no date in the fetched content; the big guide recorded ms.date November 10, 2026.
- Pay-as-you-go for Power Apps is labeled preview in [2]; not used in the article.
- Volatile: prices [2][3], environment type changes [1], Dataverse for Teams dates [1][2], flow limits [12]. Recheck monthly until March 2027.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 1 section of `microsoft-power-platform-guide.md`, the English video summaries of 17tFgAmcpbk and zSAhUDxEuBs and keyword scans of their German transcripts.
- Re-verified online today: [1] environment definition, types, default environment, developer environment dates, Dataverse per environment, roles; [2] Microsoft 365 rights, premium connectors list, Dataverse sentence, Premium and Process prices, Dataverse for Teams deprecation; [3] price update; [4] product list and taglines. New sources: [5] to [13].
- Internal links: course page (3x), units 2 (next), 3, 6, 8, 9, 19; units 4, 5, 7, 14 named without links to stay within the brief's 2 to 5 extra unit links (6 used incl. next) (slugs from artikel-slugs.txt), author entity mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,590.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked today: [1] developer environment dates (no new unmanaged ones from November 15, 2026, suspended from December 15, 2026), Dataverse for Teams dates, trial 30 days, production 1 GB, default environment guidance; [2] Premium connector list, M365 rights, $15 and $150 prices; [3] January 2027 price change and scope; [7][8] 1,000-record limits, sharing and embedded/Publish to web limits; [12] all flow limits (ms.date November 10, 2026); [13] US-style numbers.
- Corrections: integration table row now says agents (not "agents and agent flows") use Power Fx, because [13] gives no agent flow examples; [7] last-updated date (March 4, 2025) added.
- Layer model stays labeled as our own framing. Open: none.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; keyword in H1, intro and two H2s; meta title 53 and description 152 characters; FAQ 7 questions; course page linked 2x; next unit (2) correct, no previous unit (unit 1).
- Expert: worked example 1 now prices Power Apps per app (150 × $5 = $750) next to Premium [2], since a single-app rollout rarely needs Premium.
- Repetition cut: the developer environment warning appeared four times; merged the paragraph under the environment table and dropped the duplicate common mistake. Minor tightening.
- Neighbour overlap: the flow limits table stays here; unit 2 now links here instead of repeating it.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,583.
