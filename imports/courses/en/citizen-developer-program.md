# SEO metadata

| Field | Value |
|---|---|
| Meta title | Citizen Developer Program for Power Platform: A Starter Plan (59 characters) |
| Meta description | How to run a citizen developer program on Power Platform: sponsor, safe environments, training, champions, support, and when a custom connector makes sense. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/citizen-developer-program/` |
| Main keyword | citizen developer program |
| Search intent | Informational and practical: "How do we start and run a citizen developer program on Power Platform, and how do we handle requests for custom connectors?" Audience: team leads, IT managers and new Center of Excellence members in organizations that already have makers |
| Secondary keywords | Power Platform citizen developer, Power Platform champions program, Center of Excellence Power Platform, citizen developer governance, maker onboarding Power Platform, environment routing, custom connectors Power Platform, when to build a custom connector, custom connector license |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,593 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "citizen developer program Power Platform" and "learn.microsoft.com custom connectors overview Power Platform". The first results are consulting offers in the Microsoft Marketplace (partners selling a "citizen developer program" as a service), Microsoft Inside Track stories about Microsoft's own makers, a university IT page that describes its local program, and the Microsoft Learn training paths and reference pages for custom connectors.

| Page type | approx. words | Strengths | Gaps |
|---|---|---|---|
| Partner consulting offers in the Marketplace | 200 to 500 | show that programs are a common service | sales text, no steps you can do yourself |
| Microsoft Inside Track stories | 1,500 to 2,500 | real numbers and lessons from Microsoft's own tenant | Microsoft scale, older admin paths, no beginner plan |
| University and public sector program pages | 400 to 900 | concrete local rules (who may build, which data) | specific to one organization |
| Microsoft Learn custom connector training and reference | 600 to 1,500 per page | how to build one from OpenAPI or Postman | do not tell a beginner when NOT to build one, or what it costs in licenses |

**Gaps this article fills:** No single page connects the people side of a program (sponsor, champions, support) with the admin settings that make it safe in December 2026 (default environment, welcome content, environment routing, Managed Environments) and with the most common technical request makers bring: "can we build a custom connector?". This article adds a five-step starter plan, a 90-day schedule, a connector decision table, the license rule behind custom connectors and a note on MCP for AI agents. Data policies in depth stay in unit 18, security roles in unit 9.

---

# Citizen Developer Program for Power Platform: Run It Well and Use Custom Connectors Wisely

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A citizen developer program is the set of people, rules and places that lets employees outside IT build apps, flows and agents safely. On Power Platform it needs five things: an executive sponsor with a small Center of Excellence team, a safe place to build, onboarding and training, a champions network, and a clear path to IT support when a solution grows [1][2][3]. Custom connectors are a special request inside that program: they are powerful, but every user of them needs a premium license, so approve them only when no prebuilt connector or simpler option fits [12][13].

> **Key takeaways**
> - Start small. A sponsor, one Center of Excellence (CoE) lead, one admin and a handful of champions are enough to begin [1][2].
> - Rename the default environment, add maker welcome content and use environment routing so new makers land in their own managed developer environment instead of the shared default [4][5][6].
> - Champions are usually found, not appointed. Look for the people who already answer questions in Teams channels [2][8].
> - The CoE Starter Kit no longer gets updates. Use Inventory, Usage, Monitor and Actions in the Power Platform admin center to measure the program (as of December 2026) [10].
> - Custom connectors are premium. Admins can classify them in data policies by host URL, and AI agents may be better served by the Dataverse MCP server than by a new connector [12][13][15][16].

> **About this unit:** This is unit 19 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [DLP and governance basics](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/). The next unit shows how to [find ready-made apps in AppSource before you build](https://www.m365.fm/learn/course/power-platform-foundations/appsource-power-apps-templates/).

## What a citizen developer program is, and what it is not

A [citizen developer](https://www.m365.fm/entity/citizen-developer/) is an employee who builds a business solution with low-code tools as part of their normal job. A sales assistant who builds a quote approval flow is one. So is a nurse who turns a paper checklist into a canvas app.

A citizen developer *program* is what turns these individual efforts into something your organization can rely on. Microsoft's adoption guidance describes it through a Center of Excellence, sometimes called a Center of Enablement, whose mission is to make Power Platform use "sustainable, scalable, and secure" across the company [1].

A program is not just a training course, and it is not a lockdown. If you block everything, people go back to Excel macros and personal tools you cannot see. Microsoft's support guidance warns that strict rules, such as blocking environment creation for everyone, directly increase help desk tickets [8]. It is also not a big IT project: Microsoft suggests you engage stakeholders first and refine roles later [1].

The first video in this unit, "Stop Hard-Coding: The Future of Citizen Architect Programs", frames this as a shift from "builders" to "citizen architects" who design within guardrails. That is a useful picture. The video's cost comparison of about $80,000 for a custom project against about $5,000 for a Power Platform solution is an illustration from the episode, not a Microsoft figure. Use your own numbers when you make the business case.

## The five building blocks

Working programs have the same five parts. A sponsor and a small team come first, because they make the decisions the other blocks need.

| Building block | What it answers | Microsoft feature or guidance |
|---|---|---|
| 1. Sponsor and core team | Who decides, who pays, who is accountable? | CoE guidance, roles and RACI [1][3] |
| 2. Safe place to build | Where do makers build without risking company data? | default environment, environment routing, Managed Environments [4][6][7] |
| 3. Onboarding and training | How does a new maker learn the house rules? | maker welcome content, internal learning hub [5] |
| 4. Champions network | Who helps makers day to day? | champions guidance [2] |
| 5. Support and hand-off | What happens when an app becomes important? | maker support strategies, delivery models [8][9] |

## Step 1: Get a sponsor and a small core team

Microsoft lists the typical members of a CoE core team: executive sponsors, a CoE lead, subject matter experts, developers and IT professionals, change management specialists, technology admins and Power Platform champions [1]. For a first program, collapse it into four people:

| Role | Typical person | First tasks |
|---|---|---|
| Executive sponsor | a department head or the CIO | sets the goal, funds licenses, talks about the program in leadership meetings |
| CoE lead | a business-minded IT person or a senior maker | owns the backlog, runs the monthly champions meeting |
| Power Platform admin | someone from the Microsoft 365 admin team | environments, data policies, licenses |
| First champions | three to five makers who already build | answer questions, show examples |

Microsoft's roles page adds a practical point: clear roles help citizen makers "know whom to contact for approvals" [3]. Write on one page who approves a new environment, who approves a new connector, and who supports an app that several teams use.

The same guidance asks for measurable goals early [3], such as "20 manual processes automated by June" or "every app with more than 50 users has a named owner and a backup owner".

### Decide how licenses reach makers

Many Microsoft 365 plans include Power Apps and Power Automate with standard connectors. Premium and custom connectors need standalone licenses [13]. Your program needs a rule for who gets them. Microsoft's license guidance compares manual assignment, bulk assignment, group-based licensing, assignment by request with approval, and on-demand models. It also describes auto-claim policies for Power Apps per user licenses, set in the Microsoft 365 admin center [18].

For a beginner program, "by request and approval" is a good start: a short form, CoE lead approval, then the admin adds the person to a licensed group. The form doubles as your idea pipeline.

## Step 2: Give makers a safe place to build

Every employee has access to the default Power Platform environment [4]. That is where most first apps and flows end up, and it is why the default environment often becomes a crowded shared space that nobody owns. Microsoft's guidance gives three easy moves and one bigger one.

### Rename the default environment

The default environment is created with the name "*TenantName* (default)". Microsoft recommends renaming it to something that states its purpose, such as "Personal Productivity Environment" [4]. The name is a message to every maker: this place is for personal productivity, not for the next business-critical app.

Path: Power Platform admin center > **Manage** > **Environments** > select the default environment > **Edit**.

### Add maker welcome content

In managed environments, admins can show custom welcome content when makers sign in to Power Apps, Power Automate or Copilot Studio [5]. The content can be plain text or Markdown, with a "Learn more" link to your internal wiki. You can also require makers to accept a terms-of-use link before they continue. Microsoft logs that consent as a **UserConsented** activity [5].

Path: Power Platform admin center > **Manage** > **Environments** > select a managed environment > **Edit Managed Environment** > **Maker Welcome content** [5].

A good welcome text says what the environment is for, where to train, where to ask questions and how to request a dedicated environment.

**License check first.** Once an environment is managed, every user who runs its apps or flows needs a premium license. From February 2027, users without one can no longer open apps there [22]. For the default environment, count those users before you switch it on.

### Limit sharing

Sharing with **Everyone** is disabled by default for canvas apps, and Microsoft recommends keeping it that way [4]. With Managed Environments you can also set sharing limits that control how broadly makers share canvas apps, flows and agents [4][7]. Unit 9 explains [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) once an app is shared.

### Route new makers to their own environment

The bigger move is **environment routing**. When it is on, makers who open Power Apps, Power Automate or Copilot Studio land in their own personal developer environment instead of the default one [6]. Key facts as of December 2026 [6]:

- Only Power Platform admins can turn it on. It is off by default.
- All routed environments are [Managed Environments](https://www.m365.fm/entity/managed-environments/) and inherit settings from an environment group.
- Users in a managed developer environment need premium licenses to run what is built there.
- Multi-rule routing can send different makers to different environment groups.

Path: Power Platform admin center > **Manage** > **Tenant settings** > **Environment routing** [6].

This matters more since November 15, 2026: signing up for the free Developer Plan no longer creates a developer environment, and unmanaged developer environments are deprecated. Microsoft points makers to their admin, for example through environment routing [6][19].

### Add data policies

Data policies decide which connectors may be combined. Set them up before you announce the program; [unit 18](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/) explains how.

## Step 3: Onboard and train makers

Explain the house rules on day one, in three layers:

1. **The welcome screen** in Power Apps and Copilot Studio (see Step 2) with your four lines and a link [5].
2. **A short internal guide** of one or two pages: which environment to use, which data may go where, naming rules, how to request a connector or a license, and who owns an app when the maker changes jobs.
3. **A learning path** for real skills. This course is one option. Microsoft's support guidance also recommends internal communities and team-assisted learning, where makers learn from each other while they build [8].

A new maker should build one small thing in the first week. Units 2, 3 and 8 of this course cover those first builds: [first flows](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/), [choosing an app type](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/) and [apps on SharePoint lists](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/).

## Step 4: Build a champions network

Champions are the "go-to" experts for Power Apps, Power Automate or Copilot Studio in their teams. They share knowledge even when it is not part of their official job [2].

### How to find them

Microsoft notes that people are rarely asked directly to become champions. The CoE usually spots them through what they already do, such as answering questions in internal channels or joining lunch and learn sessions [2]. Two more sources:

- **Usage data.** Tenant-level analytics and the admin center show who builds apps and flows and which connectors they use. People who try many different connectors are often your most experienced makers [2].
- **Your Excel, Access and SharePoint experts.** Microsoft's own tip: even before adoption, you probably know who your champions are [2].

### How to run the network

Microsoft's guidance gives a clear checklist [2]:

- Decide the expected time commitment and get manager approval where needed.
- Decide whether people can self-nominate (less common) or the CoE invites them (more common).
- Manage membership through a security group.
- Hold a monthly meeting, mixing in-person and online.
- Use one Teams channel or Viva Engage community for all champion communication.
- Give champions material: training content, templates, early news.
- Celebrate their work. Recognition keeps the network alive.

## Step 5: Support makers and know when IT takes over

Microsoft describes several layers of maker support: team-assisted support between makers, an internal community, the help desk and Microsoft support [8]. The goal of the community is to become mostly self-sustaining, but the CoE still watches unanswered questions [8].

The harder question is when a citizen-built solution needs more than community help. Microsoft's delivery model guidance gives typical ranges [9]:

| Type of delivery | Typical build time | Typical lifetime | Who owns it |
|---|---|---|---|
| Self-service | 1 to 2 weeks | 6 to 12 months | the maker's team |
| Small teams | 3 to 6 months | 6 to 24 months | the business with decentralized IT |
| Multi-department or large line-of-business | 3 to 6 months | 6 to 24 months | centralized IT |
| Large-scale product delivery | 1 to 2 years | 5 to 7 years | centralized IT |

### A simple traffic light model

The first video describes green, yellow and red zones. This is the video's model, not a Microsoft product term, but it is easy to explain to makers:

| Zone | Example | Where it is built | Rules |
|---|---|---|---|
| Green | personal flows, team apps for up to about 20 people | personal developer environment or renamed default | standard connectors, no sensitive data, maker owns it |
| Yellow | department apps, data in Dataverse, premium connectors | a team environment (managed) | named owner and backup owner, champion review before wide sharing |
| Red | customer data, finance, regulated processes, company-wide apps | dedicated managed environments with ALM | IT or a fusion team co-owns it, security review, pipelines |

Map each zone to an environment group and a data policy, so the platform enforces it [6][7]. The video's "automated DLP enforcement" is the data policies from unit 18.

### Make the hand-off rule explicit

Write one trigger list for moving a solution up a zone: more than 50 users, customer or HR data, a regulated process, a premium or custom connector, or a manager saying "we cannot work without this anymore". When a trigger fires, the CoE lead schedules a short review.

## Measure the program

As of December 2026, Microsoft points CoE teams to the Power Platform admin center [10]:

- **Inventory** to see all apps, flows and agents in the tenant.
- **Usage** to track adoption, top resources and their owners.
- **Monitor** to watch the health of heavily used resources.
- **Actions** to spot risks and apply recommendations.

The [CoE Starter Kit](https://www.m365.fm/entity/coe-starter-kit/), which many older guides recommend, is still available, but it no longer gets feature updates and issues are no longer reviewed [10]. Do not build a new program around it. If you already run it, plan the move to the admin center views.

For a quarterly sponsor update, four numbers are enough: active makers, apps and flows with more than 10 users, solutions that moved up a zone, and hours saved.

## Custom connectors: what they are and when to use them

A **connector** lets Power Apps, Power Automate, Copilot Studio and Logic Apps call a service through triggers and actions. Three kinds matter for a program [11][14][15]:

| Kind | Who builds it | Where it is available | Typical license |
|---|---|---|---|
| Prebuilt connector (standard or premium) | Microsoft or the service owner | everyone, out of the box | standard or premium |
| Certified or independent publisher connector | service owner (certified) or community publishers such as MVPs (independent publisher) | everyone, out of the box after Microsoft review | independent publisher connectors are premium [14] |
| [Custom connector](https://www.m365.fm/entity/custom-connectors/) | your organization | only the environment where it is created and the people it is shared with | premium [13] |

A custom connector wraps a REST or SOAP API with its own triggers and actions. One built in Power Apps or Power Automate also works in Copilot Studio [15]. You describe it with an OpenAPI definition, a Postman collection or from scratch, secure it (Microsoft recommends Microsoft Entra ID; OAuth 2.0, basic authentication and API keys are also supported), use it in apps and flows, share it in your organization and, to make it available to all customers, submit it for Microsoft certification [11][15].

### The license rule beginners miss

Custom connectors need standalone Power Apps or Power Automate licenses, just like premium connectors and the on-premises data gateway [13]. Microsoft's Power Apps pricing page lists custom connectors among the capabilities of the premium plans [20]. That means every user who runs an app or flow with a custom connector needs a premium license, not only the maker.

As of December 2026, Power Apps Premium lists at $20 per user per month (annual commitment) [13][20]. Microsoft has announced an increase to $22 per user per month for new purchases and renewals from January 1, 2027 [21]; check the pricing page before you budget. For a 300-person department that is a real line item. Put this number into the connector request form, so the requester sees it before IT does any work.

### A decision table for connector requests

Use this order before anyone builds a custom connector:

| Question | If yes |
|---|---|
| 1. Is there a prebuilt connector for this service? | use it, even if it lacks one action |
| 2. Is there a certified or independent publisher connector? | use it, check the publisher and support |
| 3. Can the data reach Dataverse, SharePoint or Excel another way (export, sync, vendor integration)? | connect to that copy with a standard connector |
| 4. Is it one call in one flow? | an HTTP action in a premium flow may be enough, owned by a named person |
| 5. Do several apps or flows need the same API, with proper authentication? | build a custom connector, owned by IT or a fusion team |
| 6. Is the main consumer an AI agent? | check MCP options first (see below) |

The question "who maintains it" decides more than the technical design. A custom connector has to change whenever the API changes, and if its only maker leaves, every app that uses it breaks at once.

### Governing custom connectors

Custom connectors fall under data policies too. As of December 2026, data policies for custom connectors are generally available [12]:

- Environment admins classify individual custom connectors by name into Business, Non-Business or Blocked.
- Tenant admins classify custom connectors by their host URL with patterns. The last rule is always `*`, which covers all other custom connectors and is set to **Ignore** by default [12].

A sensible beginner rule: in the tenant-level policy, allow your own API domains as Business and block the rest with the `*` rule. Then a maker cannot quietly create a custom connector to an unknown service. Unit 18 explains [how data policies work](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/).

To share an approved connector across environments, use solutions, or publish it through the **catalog in Power Platform**, which lists custom connectors among the component types makers can submit and install. The catalog needs Dataverse, an admin who sets it up, and a Managed Environment to submit items [17].

### Custom connectors and AI agents: the MCP question

The second video in this unit, "Why Custom API Connectors Are Killing Your AI Strategy", argues that point-to-point custom connectors become a bottleneck when many AI tools need the same data. Its answer is the Model Context Protocol (MCP), an open protocol for connecting AI applications to data and tools.

Microsoft documents that Dataverse can act as an MCP server [16]. MCP clients such as Copilot Studio agents, GitHub Copilot in Visual Studio Code and non-Microsoft clients can then search and work with Dataverse tables, under the permissions of the signed-in user, after an admin enables the server and allowed clients for the environment [16]. The server URL follows the pattern `https://{orgname}.crm.dynamics.com/api/mcp` [16]. See the m365.fm entry on the [Dataverse MCP server](https://www.m365.fm/entity/dataverse-mcp-server/).

Three corrections to the video:

- The video describes downloading a local tool from a package repository. The current Microsoft documentation describes a remote server per environment that an admin enables [16].
- MCP is not free. The `search_data` tool uses usage-based Copilot Credit billing, and the other tools follow a Copilot Credit rate per 10 responses (as of December 2026) [16].
- The video's numbers, such as 300 percent maintenance costs over two years, 50 to 80 percent token savings and "40 weeks" for five AI projects, are the speaker's estimates. We found no Microsoft source for them.

The fair takeaway for a beginner program: if the main consumer of a new integration is an AI agent and the data is already in Dataverse, check MCP before you approve a new custom connector. For classic apps and flows, connectors remain the normal path.

## Worked example: the first 90 days at a 1,500-person company

A logistics company has about 120 people who already build flows in the default environment. Nobody knows who owns what. The CIO wants a program. Here is a realistic plan.

**Days 1 to 30: foundation**

1. The COO agrees to sponsor. The CoE lead is a senior business analyst with half her time. One Microsoft 365 admin joins.
2. The admin renames the default environment to "Personal Productivity". After a license check, the admin turns on Managed Environments there and adds welcome content with a terms-of-use link [4][5].
3. A tenant data policy is set up (unit 18), including a `*` rule that blocks unknown custom connectors [12].
4. Inventory and Usage in the admin center show the top 20 makers and the 15 flows with the most runs [10].

**Days 31 to 60: people**

5. The CoE lead invites eight of the top makers to the champions network, with manager approval. Membership is a security group; communication runs in one Teams channel [2].
6. A one-page maker guide goes live: zones, environments, license request form, connector request form.
7. Environment routing is turned on for new makers [6].
8. The first monthly champions meeting reviews three apps that serve more than 50 users.

**Days 61 to 90: hand-offs**

9. Two of the three apps move to the yellow zone: a team environment, a named owner and backup owner.
10. A request for a custom connector to the warehouse system goes through the decision table. The vendor already offers an export to SQL, so a standard approach wins over a new connector.
11. The sponsor gets the first quarterly report: 140 active makers, 8 champions, 2 solutions moved up a zone, about 40 hours a week saved, according to the owners.

## Worked example: "We need a connector to our HR system"

A maker in HR wants a canvas app for 40 hiring managers that reads open positions from the HR system, and asks for a custom connector. The CoE lead walks the decision table. The vendor has a certified connector, but it is premium, and so is any custom connector: 40 premium licenses either way [13]. HR already exports open positions to a SharePoint list every night for the intranet. A canvas app on that list needs only standard connectors, so that is the answer. The question behind "we need a connector" is often "we need this data in front of these people", and there are cheaper ways to do that.

## Common mistakes

- **Starting with rules instead of people.** A 40-page governance document nobody reads helps less than five champions who answer questions.
- **Leaving the default environment as it is.** Without a new name, welcome content and sharing limits, it stays a shared dump [4].
- **Approving custom connectors without a license check.** Every user needs a premium license [13].
- **Letting one maker own a business-critical connector.** Every custom connector needs a named owner in IT or a fusion team.
- **Turning champions into unpaid support staff.** Define what they do and what they do not do.
- **No exit plan for makers who leave.** Make "backup owner" mandatory in the yellow and red zones.

## Limits and licensing (as of December 2026)

| Topic | What to know |
|---|---|
| Managed Environments | included with standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licenses; not included in the Developer Plan [7] |
| Environment routing | premium governance feature; routed environments are managed; users need premium licenses to run assets there [6] |
| Developer Plan | sign-up no longer creates a developer environment; unmanaged developer environments are deprecated [19] |
| Custom connectors | require standalone (premium) Power Apps or Power Automate licenses for users [13][20] |
| Independent publisher connectors | available out of the box as premium connectors [14] |
| Power Apps Premium list price | $20 per user per month; $22 for new purchases and renewals from January 1, 2027 [13][20][21] |

## FAQ

### What is a citizen developer program?

It is an organized way to let employees outside IT build apps, flows and agents with low-code tools. It combines a sponsor, a small Center of Excellence team, safe environments, training, a champions network and a support path to IT [1][2][8].

### How do I start a Power Platform citizen developer program?

Find a sponsor, name a CoE lead and an admin, then fix the default environment: rename it, add welcome content and limit sharing [1][4][5]. Invite three to five makers as champions and write a one-page guide. Expand once these basics work.

### Do citizen developers need premium licenses?

Not for everything. Many Microsoft 365 plans cover apps and flows with standard connectors. Premium connectors, custom connectors, on-premises data and work in managed developer environments need standalone licenses [6][13].

### When should we build a custom connector?

Only when no prebuilt, certified or independent publisher connector fits, several apps or flows need the same API, and a named team will maintain it. Check the license cost first, because every user needs a premium license [13][14].

### Can admins block custom connectors?

Yes. Environment admins classify custom connectors by name, and tenant admins classify them by host URL pattern in data policies. A `*` rule can block all custom connectors you have not approved [12].

### Does MCP replace custom connectors?

Not in general. MCP helps when AI agents need to work with data, for example through the Dataverse MCP server [16]. Apps and flows still use connectors. Treat MCP as one more option in your connector decision.

## Conclusion and next steps

A citizen developer program is less about tools than about clear answers: where do I build, who helps me, what may I connect, and what happens when my app becomes important. Power Platform gives you the settings for most of those answers in December 2026: a renamed default environment, welcome content, environment routing, Managed Environments, data policies for custom connectors and usage views in the admin center. The people side, a sponsor and a few good champions, you have to add yourself.

Custom connectors test whether the program works: ask the decision table questions, show the license cost early and make sure someone owns the result.

Your next steps:

1. Write the one-page program summary: sponsor, CoE lead, admin, who approves environments and connectors.
2. Rename the default environment and add welcome content this week [4][5].
3. Look at Usage in the admin center and list ten possible champions [2][10].
4. Add the connector decision table and the license note to your request form.
5. Continue with the last unit of this course, [ready-made apps from AppSource](https://www.m365.fm/learn/course/power-platform-foundations/appsource-power-apps-templates/), because the cheapest solution is often one you do not build yourself.

When you have finished all units, take the final test on the **[Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/)**. Unit 1, [Power Platform at a glance](https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/), is a good page to share with new makers in your program.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365, Power Platform and Copilot adoption and governance.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Microsoft Learn pages were loaded from the public MicrosoftDocs GitHub source (raw.githubusercontent.com/MicrosoftDocs/...) because curl to learn.microsoft.com is blocked by the proxy and the shared web fetch budget was used up for most of the session (pages without that note were opened with WebFetch); the URLs below are the published Learn addresses. Dates are the `ms.date` values in the source files.

1. Establish a Microsoft Power Platform Center of Excellence (August 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/coe (S)
2. Support Microsoft Power Platform champions in your organization (May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/champions (S)
3. Define roles and responsibilities (August 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/roles (S)
4. Secure the default environment (August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/secure-default-environment (S)
5. Enable maker welcome content (September 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/welcome-content (S)
6. Environment routing (October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/default-environment-routing (S)
7. Managed environments overview (October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-overview (S)
8. Maker support strategies (May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/support-strategy-makers (S)
9. Evaluate delivery models (May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/delivery-models (S)
10. Microsoft Power Platform Center of Excellence (CoE) Starter Kit transition to Power Platform admin center (May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit (S)
11. Build and certify custom connectors (August 28, 2026). Microsoft Learn, Power Automate. https://learn.microsoft.com/en-us/power-automate/developer/register-custom-api (S)
12. Data policies for custom connectors (November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-custom-connector-parity (S)
13. Power Platform licensing FAQs (October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
14. Microsoft Power Platform Connectors repository, README (certified, independent publisher and custom connectors). GitHub, microsoft/PowerPlatformConnectors. https://github.com/microsoft/PowerPlatformConnectors (S)
15. Custom connectors overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/custom-connectors/ (S)
16. Connect to Dataverse with Model Context Protocol (November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp (S)
17. Catalog in Power Platform (February 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/catalog-overview (S)
18. Establish license assignment strategies (May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/license-assignment-strategies (S)
19. Power Apps Developer Plan Guide: Features and Benefits (October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/plan (S)
20. Power Apps pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing (S)
21. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S, Round A)
22. Licensing requirements for managed environments (August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing (S, Round B, GitHub source)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 19 "Citizen developers and connectors". Videos: XWFtTF5Vvzc "Stop Hard-Coding: The Future of Citizen Architect Programs" (English summary and German transcript reviewed) and XQiweTktF0w "Why Custom API Connectors Are Killing Your AI Strategy" (77 minutes; no English summary in data/video_seo; German transcript reviewed).
- Video flags (stated in the text): XWFtTF5Vvzc cost comparison ($80,000 vs $5,000) is an illustration, the green/yellow/red zones are the video's model, not a Microsoft term. XQiweTktF0w: "300 percent maintenance", "50 to 80 percent token savings" and "40 weeks" are unverified speaker estimates; the local-install description of Dataverse MCP differs from the current remote-server documentation [16]; MCP is billed in Copilot Credits [16].
- Boundaries: data policies in depth (unit 18), security roles and sharing (unit 9), Copilot Studio agents (units 14 to 17) and AppSource (unit 20) only linked.
- Not from a source: the four-person starter team, the one-page program summary, the zone table contents, the connector decision table, both worked examples and the common mistakes (our guidance).
- Volatile: price [20] and the $22 increase [21], environment routing and Developer Plan rules [6][19], data policy features [12], MCP billing [16]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcripts and the Microsoft sources above. No pre-written source article exists for this course.
- Learn pages loaded from raw.githubusercontent.com/MicrosoftDocs (power-platform, powerapps-docs, power-automate-docs) because curl to learn.microsoft.com is blocked by the proxy and the shared WebFetch budget was exhausted at the time of research.
- Power Apps Premium $20 confirmed on the pricing page [20] and in [13]; the $22 increase from January 1, 2027 is not shown on the pricing page HTML we loaded. It was verified today by the course research lead and is marked as "announced".
- Internal links checked: course page (3x), units 1, 2, 3, 8, 9, 18 (previous), 20 (next) from artikel-slugs.txt; entities citizen-developer, managed-environments, coe-starter-kit, custom-connectors, dataverse-mcp-server, mirko-peters in data/entities.json.
- After the hourly fetch budget reset, opened [15] with WebFetch (custom connector lifecycle, supported products, authentication types). [15] has no license note; the premium rule comes from [13] and [20].
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4585.

### Round A: fact check 2026-12-04

- $22 price: added source [21], opened with WebFetch, the Microsoft Licensing News post (announced September 9, 2026; $22 for new purchases and renewals from January 1, 2027), the same source and wording as unit 1 and unit 20.
- CoE Starter Kit: re-read [10] from GitHub (ms.date May 7, 2026): "no longer receiving ongoing feature investments or updates", "Issues are no longer reviewed or addressed", Inventory, Usage, Monitor and Actions. Text confirmed.
- Developer Plan and environment routing re-read from GitHub [6][19]: sign-up no longer creates a developer environment; ask the admin, for example via environment routing; unmanaged developer environments suspended from December 15, 2026. Text confirmed.
- Data policies for custom connectors [12] (ms.date November 18, 2026): `*` rule set to Ignore by default confirmed.
- Actual word count after Round A (wc -w, H1 to end of conclusion): 4593.
- Open: video figures stay flagged as speaker estimates.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer defines the program and names the five parts before the first H2; kept. Meta title 59, description 155 characters. Keyword in H1, intro and first H2. Course page 2x, prev/next (units 18, 20) correct. FAQ 6 questions.
- Expert: the article recommended turning on Managed Environments for the default environment (welcome content, worked example) without the license consequence. Added a "License check first" note: every user who runs apps or flows in a managed environment needs a premium license, and from February 2027 unlicensed users can no longer open apps there [22] (new source, read from its GitHub file). Worked example step 2 now starts with a license check.
- Cut three filler passages to stay under the cap.
- Actual word count after Round B (H1 to end of conclusion): 4,593.
- Open: none.
