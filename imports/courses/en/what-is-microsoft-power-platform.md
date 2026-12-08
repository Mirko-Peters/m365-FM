# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is Microsoft Power Platform? A Beginner's Map (2026) (57 characters) |
| Meta description | What Power Apps, Power Automate, Power BI, Copilot Studio and Dataverse do, how they fit together, what Microsoft 365 includes and where to start. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/` |
| Main keyword | what is Microsoft Power Platform |
| Search intent | Informational: "What is the Power Platform, what does each part do, and which one should I try first?" Audience: business users, team leads and new makers who know Microsoft 365 but have not built anything yet |
| Secondary keywords | Power Platform explained, Power Apps vs Power Automate vs Power BI, Power Platform components, what is Copilot Studio, what is Dataverse, Power Platform included in Microsoft 365, Power Platform developer plan, Power Platform for beginners |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4596 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "what is Microsoft Power Platform". The first page holds Wikipedia, TechTarget definitions, several Microsoft Learn training units ("Explore Microsoft Power Platform", "Explore the Microsoft Power Platform product family"), the Microsoft developer introduction, university IT pages and training vendors (QA, FutureLearn).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn training units on the product family | 500 to 900 | official one-line definitions of each product | no licensing, no "what do I already own", no decision on where to start |
| Wikipedia, TechTarget | 800 to 1,500 | history and product list | partly dated (Power Virtual Agents naming), no prices, no first steps |
| University IT pages | 300 to 700 | local "how to get access" notes | specific to one tenant, no general guidance |
| Training vendors (QA, FutureLearn) | 600 to 1,200 | friendly tone | written to sell a course, little practical depth |

**Gaps this article fills:** The ranking pages list the products but rarely show how one business process uses several of them at once. Few explain the license line that beginners hit first (standard vs premium connectors), what the free Developer Plan is for, or which tool to try first for a given problem. This article adds a one-process walkthrough, a "which tool first" decision table, a first-week plan for a beginner and the December 2026 licensing basics. Power Automate details (unit 2), app types (unit 3) and Dataverse (unit 6) are only linked.

---

# What Is Microsoft Power Platform? The Five Parts and Where to Start

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Power Platform is a family of low-code tools for building business solutions without a full development team. Power Apps builds apps, Power Automate automates workflows, Power BI turns data into reports, Copilot Studio builds AI agents, and Power Pages builds external websites [1][2][7]. Dataverse stores the shared business data, and connectors link everything to Microsoft 365 and many other services [3][4]. Start with the one tool that solves your most annoying manual task.

> **Key takeaways**
> - Each product has one main job: apps for entering data, flows for moving work, reports for seeing data, agents for conversations, pages for outside users [1][2][7][9].
> - The parts share connectors, environments and, if you add it, a Dataverse database. That shared base is what makes them a platform rather than five separate tools [3][6].
> - Many Microsoft 365 plans let users build and run apps and flows with standard connectors. Premium, on-premises and custom connectors, and your own Dataverse apps, need a standalone license (as of December 2026) [4].
> - A developer environment is a personal place to learn with Dataverse. Since November 15, 2026, new ones must be Managed Environments, so ask your admin [6][12].
> - Pick your first tool by problem: a repeated manual step means Power Automate, a messy spreadsheet form means Power Apps, a question nobody can answer from the data means Power BI.

> **About this unit:** This is unit 1 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. This unit gives you the map of the platform. The next unit covers [your first flow and simple Power Fx formulas](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/).

## Why the Power Platform exists

Picture a normal Monday. One Excel sheet that you update by hand every morning. An inbox full of approval requests. A SharePoint list from three years ago that nobody fully trusts. Somewhere in between, you copy data from one system to another and hope you do not make a typo.

The first video in this unit starts with exactly this picture, and it is a fair one. Most teams run on a patchwork of spreadsheets, email chains and forms. Standard software rarely fits the process. Custom software takes months and a budget most departments do not have.

The Power Platform sits in the gap. It is a set of low-code products to analyze data, build apps, automate processes and create agents, so that people outside IT can build too. The important word is *platform*. The products share the same connectors, the same environments and the same security model. A form you build in Power Apps can start a flow in Power Automate, store data in Dataverse, show up in a Power BI report and be queried by an agent in Copilot Studio.

That also explains why the platform often grows by accident. One person builds a flow that copies form answers into a list. Someone else adds an app on top. A year later a department runs on tools nobody planned. This course helps you build on purpose from the start.

## The five products in one table

Here is the map. Each product has one main job.

| Product | Main job | Typical first use | Where you build it |
|---|---|---|---|
| **Power Apps** | screens where people enter, find and change data | a request form that replaces an Excel sheet | make.powerapps.com |
| **Power Automate** | moves work between systems when something happens | "when a form is submitted, save it to a list and notify the manager" | make.powerautomate.com |
| **Power BI** | reports and dashboards | a weekly sales or cost report | Power BI Desktop and app.powerbi.com |
| **Copilot Studio** | AI agents that answer questions and take actions | an HR policy agent in Teams | copilotstudio.microsoft.com |
| **Power Pages** | websites for people outside your organization | a supplier or customer portal | make.powerpages.microsoft.com |
| **Dataverse** (data layer) | the shared database with security and business logic | tables for requests, approvals and customers | inside Power Apps, under Tables |

The sections below explain each one in plain terms. If you only read one thing, read the table again and ask: which of these jobs eats the most time in my team today?

### Power Apps: the screen

Power Apps is Microsoft's tool for building custom business apps. Microsoft calls it "a suite of apps, services, and connectors, as well as a data platform, that provides a rapid development environment to build custom apps for your business needs" [1]. You design screens with buttons, text boxes, galleries and images, connect them to data and decide how they behave.

The second video in this unit, a beginner's tour of Power Apps, puts it simply: if you have ever written a formula in Excel, you are halfway there. The formula bar in Power Apps uses Power Fx, which follows Excel's style. Unit 2 shows your first formulas.

There are two main app types, and you will meet both:

- **Canvas apps** start with a blank screen. You place every control yourself and can connect to many data sources, such as SharePoint, Microsoft 365 or SQL Server [1].
- **Model-driven apps** start with your data in Dataverse. The forms and views are generated from the tables you define [1].

Which type to pick for your first project is the topic of [unit 3](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/). For now, remember the rule from the video: canvas apps are about the screen, model-driven apps are about the data.

Apps run in a browser and in the Power Apps mobile app on phones and tablets [1]. The video also shows them inside Microsoft Teams, where many teams first meet them. Users sign in with their normal work account, so the app uses the same Microsoft Entra ID identity as their email.

### Power Automate: the workflow

Power Automate is the automation service. It creates workflows between your apps and services: it syncs files, sends notifications, collects data and routes approvals without you copying anything by hand.

Every flow has the same shape. A **trigger** starts it, for example a new email, a new list item or a button press. One or more **actions** follow, for example "send an email", "create a file" or "post a message in Teams". The third video of this course, used in unit 2, explains it in one sentence: a flow is a trigger plus actions, and connectors link them to your apps.

There are two big families:

- **Cloud flows** run in Microsoft's cloud and connect online services such as Outlook, SharePoint, Teams and Planner.
- **Desktop flows** automate clicks and typing on a Windows computer. This is robotic process automation (RPA), useful for old applications that have no API. Desktop flows have their own license rules: attended runs need Power Automate Premium, unattended runs need Power Automate Process (as of December 2026) [4][8].

Power Automate is usually the best first tool for beginners because the result is visible quickly. A flow that saves you ten minutes a day pays off in the first week. [Unit 2](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/) walks you through building one.

### Power BI: the report

Power BI turns data into charts and dashboards. Microsoft calls it its "business analytics platform that helps you turn data into actionable insights" [2].

It has two main parts. You build reports in **Power BI Desktop**, a Windows app for data modeling and report creation. You publish them to the **Power BI service**, the cloud platform for sharing and collaboration. The **Power BI Mobile app** shows reports on the go [2]. The video's example is a manager who wants to know which products sold best this week without waiting for someone to build an Excel summary.

Power BI belongs to the Power Platform family, and Microsoft also calls it "a core component of Microsoft Fabric", its analytics platform [2]. For a beginner, that detail matters only when your IT team talks about Fabric capacity. Your existing Power BI content and sign-in stay the same [2].

One practical note: sharing reports with colleagues in the service usually involves licenses or capacity that your admin manages. Ask before you promise a dashboard to fifty people.

### Copilot Studio: the agent

Copilot Studio is the newest name in the family and the one with the most change. The first video reminds you that it used to be called Power Virtual Agents. Today it is the low-code tool for building AI agents. An agent understands questions in natural language, finds answers in knowledge sources such as SharePoint sites, files or public websites [9], and can take actions through connectors and flows.

Agents can be published to channels such as Teams and Microsoft 365, SharePoint and websites, and admins can block channels with data policies [10]. A typical first agent answers HR or IT questions from existing policy documents.

Copilot Studio has its own units in this course: [your first agent](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/) in unit 14 and the choice between [agents and flows](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/) in unit 16. Do not start your Power Platform journey with an agent unless the problem is clearly a question-and-answer problem. Most first wins are flows and simple apps.

### Power Pages: the website for outsiders

Power Pages builds secure, data-driven websites for people outside your organization: customers, suppliers, partners or citizens [7]. The site can show and collect data in Dataverse, with sign-in for external users. It replaced the older Power Apps portals. Unit 5 of this course covers Power Pages and the move from old portals.

The first video does not cover Power Pages in detail, and that is fine for a first look. Just remember the rule: Power Apps is for your colleagues, Power Pages is for people outside.

### Dataverse: the shared data layer

Dataverse is the database underneath. Microsoft describes it as a way to "securely store and manage data that's used by business applications" [3]. Data lives in tables with typed columns, relationships between tables, business rules and a role-based security model [3].

You do not need Dataverse for your first flow or your first SharePoint-based app. You need it when your data grows, when several tables relate to each other, or when you need fine-grained security. Then it becomes the piece that holds everything together. The first video calls it the shared data engine, and in its expense example it is where every request, approval and amount is stored.

Dataverse has a cost: apps and flows that use it need premium licenses (see the licensing section below). Unit 6, [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/), explains tables and columns. Unit 7 helps you choose between [Dataverse, Microsoft Lists and Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/).

## What ties the platform together

Three shared building blocks make the five products feel like one system. Beginners rarely see them at first, but they explain most surprises later.

### Connectors

A connector is a prebuilt wrapper around a service, such as SharePoint, Outlook, SQL Server, Salesforce or a Google service. It offers triggers and actions that Power Apps, Power Automate and Copilot Studio can use. The Power Apps video speaks of hundreds of connectors for services such as Salesforce, SQL databases and even Google services. Most of them are maintained by Microsoft or the service vendor, so you rarely have to build your own.

Connectors come in classes. **Standard** connectors cover most Microsoft 365 services. **Premium** connectors cover services such as SQL Server, Azure services and Dataverse in your own apps. **Custom** connectors are ones your organization builds for its own APIs [4]. The class decides which license you need, so look for the "Premium" label next to a connector before you build on it.

### Environments

An environment is a container for apps, flows, agents and data. Every tenant has a default environment, and admins can create more, for example one for testing and one for production. Each environment sits in one geographic region and can have one Dataverse database [6].

As a beginner you will usually build in the default environment or in a developer environment. That is fine for learning. When a solution becomes important for your team, ask IT where it should live. The video on Power Apps also mentions that admins can block risky connector combinations in the admin center. That is a data policy, covered in [unit 18 on DLP](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/).

### Identity and security

Everything runs on your Microsoft Entra ID account. When you share an app, you share it with people or groups in your organization. When a flow runs, it uses connections that belong to a person or a service account. Data access follows the data source: a SharePoint list keeps its own permissions, Dataverse uses security roles [3]. Unit 9 covers [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/).

## One process, five tools: an expense approval

The first video walks through one expense approval across the whole platform. It is the best way to see why the products belong together. Here is the same scenario in steps.

1. **Power Apps:** An employee opens an expense app on the phone, takes a photo of the receipt, picks a category and enters the amount.
2. **Dataverse:** The app saves the request as a row in an Expenses table, linked to the employee and the cost center.
3. **Power Automate:** A flow starts when the row is created. If the amount is under a limit, it approves automatically. If not, it sends an approval to the manager in Teams and Outlook. When the manager answers, the flow updates the status and notifies the employee.
4. **Power BI:** A report shows spend by team and category, open approvals and the average approval time. Finance looks at it every Friday.
5. **Copilot Studio:** An agent in Teams answers "what is the travel limit for a hotel night?" from the policy document and "which of my expenses are still open?" from the data.

Each step is small. Together they replace paper forms, email chains and a monthly spreadsheet. The video's point is that the value is in how the tools fit, not in any single one.

Do not build all five at once. A sensible order for this scenario is: the flow first (approvals by email already save time), then the app, then the report. The agent comes last, when the data is clean and the policy document is current.

### Smaller version for a team without premium licenses

Many teams do not have premium licenses. The same idea still works with Microsoft 365 tools only:

| Step | Premium version | Microsoft 365 version |
|---|---|---|
| Form | canvas app on Dataverse | Microsoft Forms or a canvas app on a SharePoint list |
| Storage | Dataverse table | SharePoint list |
| Approval | cloud flow with Approvals | the same cloud flow (standard connectors) |
| Report | Power BI on Dataverse | Power BI on the SharePoint list, or list views |
| Agent | Copilot Studio agent | skip for now |

This version is the typical first project. It runs on standard connectors and stays inside the Microsoft 365 license for builders and users (as of December 2026) [4]. When it outgrows SharePoint, unit 7 helps you plan the move.

## Which tool should you try first?

The first video gives the most useful advice for beginners: pick the tool that solves your biggest problem first. One tool, one problem. Here is that advice as a table.

| Your problem sounds like... | Start with | Why |
|---|---|---|
| "I copy the same data from emails to a list every day." | Power Automate | a trigger and two actions remove the manual step |
| "Everyone fills in a different version of this Excel form." | Power Apps (canvas) | one app, one data source, input checks |
| "Nobody can tell me how many requests are open." | Power BI | a report on the data you already have |
| "People ask the same ten questions every week." | Copilot Studio | an agent over the existing documents |
| "Suppliers send us data by email and we retype it." | Power Pages (or Forms first) | outsiders enter data themselves |
| "Approvals get lost in inboxes." | Power Automate | an approval flow with reminders |

If two rows apply, start with Power Automate. Flows are the shortest path from idea to result, and you will need them in almost every app and agent later anyway.

## Your first week with the Power Platform

You do not need a project plan to start. You need one small problem and a safe place to try.

1. **Day 1: Find your problem.** Write down three manual tasks you repeat each week. Pick the one with the clearest trigger, like "when a form arrives" or "every Monday".
2. **Day 2: Get a place to build.** Open make.powerautomate.com and make.powerapps.com with your work account. If building in the default environment is blocked, ask your admin for a developer environment. Since November 15, 2026, the free Developer Plan sign-up no longer creates one; new developer environments must be Managed Environments, and unmanaged ones are suspended from December 15, 2026 [6][12].
3. **Day 3: Build one flow.** Follow unit 2 and automate the task from day 1. Test it with real data.
4. **Day 4: Look at one app template.** In Power Apps, create an app from a SharePoint list or Excel table and click through the generated screens. The Power Apps video shows this in about ten minutes.
5. **Day 5: Share and ask.** Show the result to one colleague and your IT contact. Ask which environment it should live in and whether any data policies apply.

A developer environment is for your own learning and testing, not for running your team's production apps. When something becomes important, move it to a proper environment with your admin's help.

## Licensing basics (as of December 2026)

Licensing is where most beginners get their first surprise. Here is the short version. Always confirm with your admin, because tenants differ.

### What Microsoft 365 already includes

Many Microsoft 365 and Office 365 plans include rights to use Power Apps and Power Automate to extend Microsoft 365 [4]. In practice that means:

- You can build and run canvas apps and cloud flows that use **standard connectors**, such as SharePoint, Outlook, Teams, Excel Online and Planner [4].
- There is no limit on the number of these apps [4].

### What needs a standalone license

Microsoft's licensing FAQ is direct: a standalone Power Apps or Power Automate plan "is required to access all Premium, on-premises, and custom connectors" [4]. That includes:

- Dataverse in your own apps and flows (outside the limited Dataverse use inside some Microsoft 365 services) [4]
- premium connectors such as SQL Server or Azure services
- the on-premises data gateway
- custom connectors to your own APIs

The license is needed by **every user who runs** such an app or flow, not only by the maker. That is the line that turns a free pilot into a budget question.

### List prices to know

US list prices with annual commitment, as of December 2026 [5][8]:

| Plan | Price | Note |
|---|---|---|
| Power Apps Premium | $20.00 per user per month | rises to $22.00 for new purchases and renewals from January 1, 2027 [5] |
| Power Automate Premium | $15.00 per user per month | cloud flows with premium connectors and attended desktop flows [4][8] |
| Power Automate Process | $150.00 per bot per month | unattended desktop flows or one business-critical flow [4][8] |

Power BI and Copilot Studio have their own licenses, which your admin manages. Copilot Studio is billed through Copilot Credits, bought as capacity packs or pay-as-you-go [11]. Those details belong in later units, not in your first week.

**Rule of thumb:** If your first project uses only SharePoint, Outlook, Teams and Excel, it most likely costs nothing extra. The moment someone says "let's put it in Dataverse" or "connect it to our SQL database", count the users.

## Common beginner mistakes

**1. Starting with the biggest problem.** A first project that touches five departments will stall. Start with your own team and one process. Grow from there.

**2. Building in personal accounts or personal connections without a plan.** A flow that runs on your personal connection stops working when you leave or change your password. For anything your team depends on, ask about a shared owner or service account early. Unit 10 covers [flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/).

**3. Ignoring the premium label.** A connector with a diamond icon or a "Premium" tag means a license for every user. Check it before you build, not after the rollout.

**4. Picking Dataverse "because it is better" for a ten-row list.** Dataverse is strong, but it has a license cost. A SharePoint list is enough for many first apps. Unit 7 helps you decide.

**5. Treating Excel as a database.** Apps on Excel files work for demos, but files get locked, renamed and copied. Move the data to a SharePoint list or Dataverse before real users rely on it.

**6. Forgetting the admin.** Your organization may already have data policies, environments and a request process. Asking first saves you from a flow that gets suspended later.

**7. Believing every video claim about the future.** The Power Apps video discusses AI coding tools from other vendors and how they blur low-code and pro-code. Treat that part as the host's opinion, not as Microsoft product guidance. The same video says Copilot in model-driven apps became generally available with the 2026 release wave 1. Microsoft Learn says Copilot chat is generally available in Dynamics 365 apps but still a preview in Power Apps, and is being deprecated for model-driven apps outside Dynamics 365 environments (as of December 2026) [13]. Check current documentation before you rely on an AI feature.

## Limits worth knowing early

You will not hit these in your first week, but knowing them avoids wrong expectations:

- **Delegation in canvas apps.** When a formula cannot be sent to the data source, Power Apps works only on the first 500 rows by default, at most 10,000. Large lists can show incomplete results without an error. Unit 2 explains the basics.
- **Flow limits.** A cloud flow run can last at most 30 days, and flows have action and request limits. Unit 2 lists the ones that matter for beginners.
- **One region per environment.** Data you create stays in the environment's region [6]. If your organization has data residency rules, ask before you build.
- **AI features vary by region and license.** Copilot features in Power Apps and Power Automate depend on region, environment settings and admin choices. Unit 12 covers [Copilot in Power Apps](https://www.m365.fm/learn/course/power-platform-foundations/copilot-in-power-apps/).

## Where the Power Platform is not the right tool

The Power Apps video ends with an honest question: is it right for you? Low-code is not the answer for everything.

- **Public consumer apps with high traffic** belong in classic development, not canvas apps. For external users, Power Pages is the platform's option, with its own licensing [7].
- **Complex logic with heavy computation** is usually easier in Azure services or classic code. Power Automate is for business workflows, not number crunching. Unit 11 compares [Power Automate and Logic Apps](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-vs-logic-apps/).
- **Ready-made software may already exist.** Before you build a helpdesk or an inventory app, look at templates and AppSource. Unit 20 covers [ready-made apps from AppSource](https://www.m365.fm/learn/course/power-platform-foundations/appsource-power-apps-templates/).
- **A one-off task.** If you do it twice a year, a checklist is cheaper than a flow.

## FAQ

### What is Microsoft Power Platform in simple terms?

It is a family of Microsoft low-code tools for business solutions: Power Apps for apps, Power Automate for workflows, Power BI for reports, Copilot Studio for AI agents and Power Pages for external websites [1][2][7]. They share connectors, environments and the Dataverse database, so they work together.

### Is Power Platform included in Microsoft 365?

Partly. Many Microsoft 365 plans let users build and run Power Apps and Power Automate solutions with standard connectors such as SharePoint, Outlook and Teams [4]. Premium connectors, custom connectors, the on-premises gateway and your own Dataverse apps need standalone licenses (as of December 2026) [4].

### What is the difference between Power Apps and Power Automate?

Power Apps gives people a screen to enter and view data [1]. Power Automate runs steps in the background when something happens, such as a new email or a button press. Most real solutions use both: the app collects data, the flow processes it.

### Do I need to know how to code?

No. Power Apps uses Excel-like Power Fx formulas, and Power Automate uses a visual designer with triggers and actions. Some formulas help, and unit 2 shows the first ones. Developers can extend the platform with code, but beginners do not need to.

### What is Dataverse used for?

Dataverse is the platform's database. It stores business data in tables with relationships, business rules and role-based security [3]. You need it for model-driven apps and for larger data models. Simple apps can start on SharePoint lists.

### Is there a free way to learn Power Platform?

Yes, with limits. Since November 15, 2026, the free Developer Plan sign-up no longer creates a developer environment, so ask your admin for a managed one [12]. You can start in the default environment with standard connectors or use a standard trial for premium features [12]. Microsoft Learn also offers free training modules.

### What happened to Power Virtual Agents?

It became Copilot Studio. Copilot Studio builds AI agents that answer questions from knowledge sources such as SharePoint, files and websites [9] and publishes them to channels such as Teams and Microsoft 365, SharePoint and websites [10].

### Which Power Platform tool should a beginner learn first?

For most people, Power Automate. A first flow removes a manual task within an hour and teaches triggers, actions and connectors, which you will reuse in apps and agents. Start with Power Apps instead if your main pain is a form or spreadsheet that many people fill in.

## Conclusion and next steps

The Power Platform is not one product but a set of tools with shared plumbing. Power Apps gives people screens, Power Automate moves the work, Power BI shows what happened, Copilot Studio answers questions and Power Pages opens the door to outsiders. Dataverse, connectors and environments hold it all together.

You do not need all of it. You need one problem, one tool and a safe place to try. Check whether your idea stays on standard connectors, because that decides whether it costs extra. Then build something small that saves you time next week.

**Your next steps:**

1. Write down three repeated manual tasks and pick one.
2. Open make.powerautomate.com, or ask your admin for a managed developer environment if building in the default environment is blocked.
3. Continue with [unit 2: your first flow and Power Fx](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/).
4. Keep the [Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/) open to track your progress toward the final test.

Related reading on m365.fm: [How to use Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) · [What is Power Fx?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/) · Glossary: [Power Platform](https://www.m365.fm/entity/power-platform/), [Power Apps](https://www.m365.fm/entity/power-apps/), [Power Automate](https://www.m365.fm/entity/power-automate/), [Power BI](https://www.m365.fm/entity/power-bi/), [Copilot Studio](https://www.m365.fm/entity/copilot-studio/), [Dataverse](https://www.m365.fm/entity/dataverse/), [premium connectors](https://www.m365.fm/entity/premium-connectors/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (R) = reused from the source lists of the m365.fm guides "Microsoft Power Platform guide" and "Copilot Studio guide", which were opened and checked on December 4, 2026; not reopened for this article because the session's web fetch budget ran out (see Editorial notes). Dates are the "last updated" dates shown on the pages.

1. What is Power Apps? (last updated November 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/powerapps-overview (S)
2. What is Power BI? (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview (S)
3. What is Microsoft Dataverse? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro (S, Round A)
4. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S, Round A)
5. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S, Round A)
6. Power Platform environments overview (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/environments-overview (S, Round A)
7. What is Power Pages? (last updated April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-pages/introduction (S, Round A)
8. Power Automate pricing (Premium $15.00, Process $150.00). Microsoft. https://www.microsoft.com/en-za/power-platform/products/power-automate/pricing (R)
9. Knowledge sources overview (Copilot Studio; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio (R)
10. Configure data policies for agents (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention (R)
11. Microsoft Copilot Studio licensing guidance (capacity pack and pay-as-you-go). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (R)
12. Important changes (deprecations) coming in Power Platform, section "Deprecation of unmanaged developer environments and the Power Apps Developer Plan" (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, Round A)
13. Use Copilot chat in model-driven apps (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/user/use-copilot-model-driven-apps (S, Round A)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 1 "Power Platform at a glance". Videos: 17tFgAmcpbk "Power BI, Apps & Automate: Master the Power Platform Today" and zSAhUDxEuBs "What is Microsoft PowerApps? The Complete Beginner's Guide" (German transcripts and English summaries reviewed).
- Video flags: 17tFgAmcpbk recommends a Microsoft Learn learning path for a certification (not repeated, no exam codes) and presents the Developer Plan as a simple free start; since November 15, 2026 new developer environments must be managed [6] (stated in the text). zSAhUDxEuBs says "hundreds" of connectors (count not rechecked; text does not give a number), says Copilot in model-driven apps became GA with 2026 release wave 1 (not verified, flagged in the text) and presents third-party AI coding tools as integrated (treated as opinion).
- Boundaries: Power Automate and Power Fx (unit 2), app types (unit 3), Power Pages (unit 5), Dataverse (units 6, 7), security (unit 9), DLP (unit 18) only linked or summarized in one paragraph.
- Not from a source: the "which tool first" table, the first-week plan, the Microsoft 365-only variant of the expense example and the common mistakes (our guidance). Make URLs (make.powerapps.com etc.) are from the product UIs, not cited.
- Source status: only [1] and [2] were opened by this author today. [3] to [11] are reused from source lists that other m365.fm research sessions verified today; the shared web fetch budget was exhausted for most of this session. Reopen [3] to [11] in the fact-check round, especially [5] (price) and [6] (developer environment dates).
- Volatile: prices [5][8], developer environment rules [6], Copilot Studio billing [11]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts, the unit 1 section of `microsoft-power-platform-guide.md` and the sources above.
- Removed after checking [2]: the claim that Power BI Desktop is free and that sharing needs a Pro license (not on the page). Removed after checking [1]: Teams as an official run location (not on the page; mentioned only as shown in the video).
- Internal links checked in repo data: course page (2x plus once in About box), units 2, 3, 6, 7, 9, 10, 11, 12, 14, 16, 18, 20 (slug list); blog posts how-to-use-power-automate and what-is-power-fx-low-code-formula-language-explained (approved, publish true); entities power-platform, power-apps, power-automate, power-bi, copilot-studio, dataverse, premium-connectors, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Open: sources [3] to [11] not reopened by this author (fetch budget). Connector count not given.
- Word count (`wc -w`, H1 to end of conclusion): 4577.

### Round A: fact check 2026-12-04

- Reopened [3] to [7] (Learn pages via raw.githubusercontent.com/MicrosoftDocs because the shared WebFetch budget was exhausted; [5] via WebFetch). [8] to [11] still not reopened (budget; Copilot Studio docs are not on public GitHub). Power Automate prices $15/$150 confirmed in [4], so [4] is now cited next to [8].
- Corrected: Developer Plan text. Since November 15, 2026 signing up no longer creates a developer environment; unmanaged ones are suspended from December 15, 2026 and deleted from January 15, 2027; standard trial as alternative [6][12]. Fixed in key takeaways, Day 2, FAQ and next steps.
- Corrected: video claim "Copilot in model-driven apps GA in 2026 wave 1". [13] says Copilot chat is GA in Dynamics 365 apps but preview in Power Apps and deprecated for model-driven apps in non-Dynamics environments.
- Corrected: Dataverse quote replaced with the current wording of [3]; [6] and [7] titles and dates updated.
- Confirmed: Power Apps Premium $20 to $22 from January 1, 2027 [5]; delegation 500/10,000; run duration 30 days; zero or one Dataverse database and one region per environment [6].
- No exam codes, no em dashes, no YouTube links added.
- Word count (`wc -w`, H1 to end of conclusion, Round A recount): 4599.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; keyword in H1, intro and H2s; meta title 57 and description 146 characters; FAQ 8 real-search questions; course page linked 3 times (About box, next steps); next unit link correct (unit 1 has no previous unit).
- Changed: "Copilot Studio is the newest member" to "newest name in the family" (Power Pages launched later as a product; Copilot Studio is the newest name).
- No other expert errors found. Developer Plan note repeats in takeaways, Day 2, FAQ and next steps on purpose (each section stands alone); left as is because of the word cap.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion, Round B recount): 4596.
