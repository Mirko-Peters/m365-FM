# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Platform DLP Policies: A Beginner's Setup Guide (52 characters) |
| Meta description | Power Platform DLP policies explained: Business, Non-business and Blocked groups, a starter policy set, safe testing and control of flows and agents. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/` |
| Main keyword | Power Platform DLP policies |
| Search intent | How-to and concept: "What are DLP policies in the Power Platform, how do I set up a first set without breaking flows, and how do I keep flows and agents under control?" Audience: new Power Platform admins, Microsoft 365 admins who inherited the platform, and makers who hit a "blocked by policy" error |
| Secondary keywords | Power Platform data policies, connector classification Business Non-business, blocked connectors, unblockable connectors, advanced connector policies, connector action control, connector endpoint filtering, custom connector DLP, flow suspended DLP violation, Copilot Studio data policies, default environment policy |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,587 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Platform DLP policies data policies connectors business non-business blocked". The first page is dominated by Microsoft: Learn training modules (configure data loss prevention policies, create and apply data policies, design a data policy strategy, restrict connectors and actions), the admin docs on connector classification, the impact of policies on apps and flows, the data policy strategy guidance, an older Power Platform blog post on the public preview of new DLP features and a community article on "DLP policies you should be considering on day 1".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn admin docs (classification, manage data policies, impact) | 1,000 to 2,700 each | exact steps, unblockable list, design-time and runtime behavior | spread over a dozen pages, no starter policy set, no test plan |
| Learn training modules | 500 to 1,000 per unit | clear concepts | partly older wording ("DLP"), little on advanced connector policies or agents |
| Data policy strategy guidance | 1,900 | Contoso example, exception handling | written for architects, not for a first-week admin |
| Community "day 1" article | 1,500 | practical | dated before advanced connector policies and Copilot Studio controls |

**Gaps this article fills:** No single page tells a beginner what to do first, in which order, and what will break. This article explains the three groups with a "which pairs can meet" table, gives a three-policy starter set based on Microsoft's guidance, shows how to test a change before it suspends production flows, explains the new allowlist model (advanced connector policies, as of November 2026) in beginner terms, and covers what data policies can and cannot do for Copilot Studio agents. It also corrects a common mix-up from the course videos: Power Platform data policies and Microsoft Purview DLP are different tools.

---

# Power Platform DLP Policies: Set Up Data Policies That Protect Data Without Breaking Flows

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Power Platform DLP policies, now called data policies in the admin center, control which connectors apps, flows and agents may use and which connectors may be combined. You sort connectors into Business, Non-business and Blocked; a single app or flow can't mix Business and Non-business connectors, and Blocked connectors can't be used at all [1][3]. Microsoft recommends that every environment is covered by a policy, and by default no policies exist [10][12]. Start with a strict policy for the default environment, test changes in a pilot, and tell makers before you save, because violating flows are suspended.

> **Key takeaways**
> - Data policies work per environment or tenant-wide, never per user [10].
> - If several policies apply to one environment, the most restrictive result wins [4].
> - Some core connectors, such as SharePoint, Teams and Dataverse, can't be blocked by classic data policies [3].
> - Policy changes reach existing resources in about an hour, in extreme cases up to 24 hours. Violating apps, flows and agents are suspended or quarantined [1].
> - Advanced connector policies are a newer allowlist model that blocks every connector you don't allow. As of December 2026 they cover certified connectors only [9].
> - Data policies govern connectors. They don't read the content of a document. That is the job of Microsoft Purview DLP, a separate product [15].

> **About this unit:** This is unit 18 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you learn the basics of data loss prevention policies and how to keep flows and agents under control. The previous unit shows [autonomous agents and real use cases](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/). The next unit covers [citizen developer programs and custom connectors](https://www.m365.fm/learn/course/power-platform-foundations/citizen-developer-program/).

## Why the Power Platform needs DLP policies

Every Power App, flow and Copilot Studio agent reaches data through connectors. A connector wraps an API, so a maker can drag "Get items" or "Send an email" into a flow without writing code [1]. That is its strength and its risk.

The first video in this unit, "DLP Policies for Fabric and Power Platform: Hidden Risks", opens with the blind spots: a personal OneDrive or Dropbox account linked to a business app, a new connector nobody classified, a quick custom connector that moves HR data to an external API. None of this needs bad intent.

Data policies are Microsoft's answer. The admin documentation calls them "guardrails to help reduce the risk of users unintentionally exposing organizational data" [1]. The word to notice is "unintentionally". Data policies stop the honest mistake: the flow that copies a SharePoint list to a personal cloud drive, or the app that posts customer data to a social network. They are not a complete defense against a determined insider.

A note on names. Older documents, most blog posts and both course videos say "DLP policies". The Power Platform admin center now says **Data policy** [2]. Microsoft's guidance uses both: "Data policies, including data loss prevention (DLP) policies" [10]. This article uses "data policies" for the feature and "DLP" where the search term is meant.

## The three groups: Business, Non-business and Blocked

Every classic data policy sorts connectors into three groups [3]:

- **Business:** connectors for services that hold company data, for example SharePoint, Dataverse or Salesforce.
- **Non-business:** connectors for personal or non-sensitive data. New policies put every connector here first [3].
- **Blocked:** connectors that can't be used at all in the environments the policy covers.

The rule that matters is simple. Connectors in the same group can share data. Connectors in different groups can't be used together in one app or flow [3]. If SharePoint is Business and Gmail is Non-business, a maker can't build a flow that reads a SharePoint list and sends the result through Gmail. The policy doesn't look at the data. It looks at which connectors meet.

| Connector A | Connector B | Allowed in one app or flow? |
|---|---|---|
| Business | Business | Yes |
| Non-business | Non-business | Yes |
| Business | Non-business | No |
| Any group | Blocked | No, the blocked connector can't be used at all |

Microsoft's guidance adds a useful hint: the names "Business" and "Non-business" have no special meaning. They are labels. What counts is which connectors sit together [10].

### Connectors you can't block

Some connectors drive core platform or Office scenarios, and classic data policies can't block them [3]. The list includes SharePoint, OneDrive for Business, Microsoft Teams, Microsoft 365 Outlook, Microsoft 365 Users, Excel Online (Business), Planner, Power BI, Dataverse, Approvals and Notifications, among others [3]. You can still place them in Business or Non-business, which decides what they can be combined with [3].

"Block OneDrive" is not an option in a classic policy. What you can do is put OneDrive for Business in Business and keep consumer storage connectors such as Dropbox in Non-business or Blocked. The combination is then prevented.

### The default group for new connectors

Microsoft adds connectors all the time. Each policy has a **default group** that new connectors land in. Microsoft recommends keeping it as **Non-business**, so new connectors can't mix with your business data until you review them [2]. For a policy on the default environment, Microsoft's guidance recommends Blocked instead, so new connectors stay unusable until reviewed [17].

### HTTP and custom connectors

Two connector types need special attention.

**HTTP connectors** (HTTP, HTTP Webhook, When an HTTP request is received) can call almost any web address, so they are a classic path out of the tenant. They can be classified like any other connector [3]. Watch out: child flows depend on the HTTP connector internally, so the group you choose for HTTP can affect child flows in that environment [3].

**Custom connectors** are built by makers for APIs that have no ready-made connector. Environment admins classify them by name in environment-level policies. Tenant admins classify them by their host URL with patterns, for example `https://api.contoso.com/*` as Business. The last rule is always `*`, which is set to **Ignore** in new policies [8]. "Ignore" means the tenant policy doesn't classify unknown custom connectors at all [8]. For a beginner setup, change `*` to Blocked or Non-business in your default environment policy, and add patterns for the custom connectors you approve. Unit 19 covers custom connectors in more depth.

## Tenant policies, environment policies and how they combine

A data policy is scoped at one of two levels [2][10]:

| Level | Who can create it | Scope |
|---|---|---|
| Tenant policy | Power Platform Administrator | all environments, all except some, or a selected list |
| Environment policy | Environment Admin, or System Administrator for environments with Dataverse | one environment |

An environment policy can't override a tenant policy [10]. Both are evaluated together, and the most restrictive result applies [4]. If any policy that covers an environment marks a connector as Blocked, it is blocked there, no matter what the other policies say [4]. Business and Non-business groupings across several policies combine into the strictest grouping, which quickly gets hard to read [4]. Microsoft's advice: keep the number of policies per environment small, manage centrally with tenant policies, and use environment policies only for custom connectors or real exceptions [10].

Two more facts from the guidance that surprise people [10]:

- Policies can't be applied to individual users or groups. The environment is the unit of control.
- Data policies are connector aware, but they don't control which account a connection uses. A SharePoint connection to a test site and one to a production site look the same to the policy.

That is why the first video calls environments "a gray zone". Environment strategy and data policy strategy go together [10].

## Create your first data policy

You need the Power Platform Administrator role for a tenant policy [2]. The path as of December 2026:

1. Open the [Power Platform admin center](https://admin.powerplatform.microsoft.com/).
2. Select **Security**, then **Data and privacy**, then **Data policy**, then **+ New Policy** [2].
3. Enter a name, for example "Tenant baseline", and select **Next**.
4. On **Assign connectors**, select connectors and use **Move to Business** or **Block**. Use the search box and the **Blockable** and **Class** columns to find candidates [2].
5. Select **Set default group** and keep **Non-business** unless you have a reason to change it [2].
6. On **Custom connectors**, add host URL patterns and set the `*` rule [8].
7. On **Scope**, choose **Add all environments**, **Add multiple environments** or **Exclude certain environments** [2].
8. Review and create.

Before step 8, read the next section. Saving a policy affects existing apps and flows within the hour.

## A starter set of policies

Microsoft's data policy strategy guidance gives a clear starting point, built around the environment strategy [10]. Adapted for a small or mid-sized tenant, it becomes three policies:

| Policy | Scope | Business group | Blocked | Why |
|---|---|---|---|---|
| Baseline | all environments except the ones listed below | Microsoft 365 connectors you use | everything blockable outside Microsoft 365 | protects the default environment and every new environment automatically [10] |
| Team productivity | one shared maker environment that is not the default | Microsoft 365 plus approved Azure and SaaS connectors | consumer storage, social media | gives makers room in a place you control [10] |
| Line of business | selected production environments | the connectors each project needs, agreed with the business owner | everything else blockable | tight and specific [10] |

The baseline uses "all environments except" on purpose. Any new environment that someone creates falls under it by default [10].

For exceptions, the guidance offers three answers: deny the request, add the connector to the default policy, or exclude the environment from the baseline and create a use-case policy for it [10]. Write the decision down with a date and an owner. Exceptions without owners are how governance decays.

## What happens to existing apps, flows and agents

This is where data policies cause outages.

**At design time**, a maker who adds a blocked connector, or mixes Business and Non-business, gets an error. In Power Apps the connection isn't added. In Power Automate the flow can be saved but is marked **Suspended** and won't run until the maker fixes the violation [5].

**At runtime**, when you change a policy, a background process checks existing resources [1]:

1. The policy is saved at tenant level and cascades to every environment.
2. Apps, flows and agents periodically check for new policy settings.
3. Each resource is evaluated. A violating resource is put into a suspended or quarantine state so that it can't operate.
4. Connections to a connector that is now fully blocked are disabled.
5. Running resources that try to use a blocked connection, action, trigger or MCP server fail.

Enforcement usually happens within an hour. For tenants with many resources it can take up to 24 hours [1]. Users of a suspended app see an error when they open it. Users of a suspended flow can't start it [5].

Microsoft advises admins to "have a process and plan in place" for the support calls this creates [5]: announce changes, know which flows will break, and grant exceptions fast.

**Desktop flows** have their own trap. Desktop flow modules can be classified in data policies once the tenant setting **Show desktop flow actions in DLP policies** is on, and that setting can't be turned off again [13]. If an admin updates a policy without noticing newly added modules, desktop flows can be suspended unexpectedly [13].

## Test before you enforce

The first video's strongest advice is to test policies "without breaking workflows" and to roll them out in phases. Here is a test plan that uses only documented tools.

1. **Inventory first.** Export your current policies with the PowerShell cmdlets `Get-DlpPolicy` and `Get-PowerAppDlpPolicyConnectorConfigurations` [9]. Note which environments each policy covers.
2. **Find the connectors in use.** In a managed environment, open the environment's settings and use **See active data policies for this environment** to see what already applies [12]. For connector usage, use the admin center inventory or the Power Platform for Admins V2 connector [1].
3. **Pilot in one environment.** Apply the new or changed policy to a single non-critical environment first. The first video recommends sandbox environments for this, so that a wrong rule can be rewritten without damage.
4. **Watch for suspensions** for 24 hours, the maximum enforcement time [1]. Ask the makers in that environment to report "blocked by policy" errors.
5. **Widen in waves.** Add environments to the scope step by step. Keep a note of what changed when, so you can roll back.

A word on sandboxes for makers. Since November 15, 2026, signing up for the Developer Plan no longer creates a developer environment. Unmanaged developer environments are suspended from December 15, 2026 and deleted from January 15, 2027. Managed developer environments are not affected [14]. If your test plan relied on personal developer environments, ask your admin for a managed developer environment or a sandbox now.

## Finer controls: actions, endpoints and the new allowlist

Blocking a whole connector is a blunt tool. Three finer controls exist.

### Connector action control

Connector action control lets you allow or block individual actions of a connector, for example allow reading from a service but block deleting [6][10]. In the policy, select a blockable connector, then **More actions** > **Configure connectors** > **Connector actions** [6]. You can also set a default for actions that the connector gets later [6]. It doesn't work for unblockable connectors or custom connectors, and blocking triggers is possible only through PowerShell [6].

### Connector endpoint filtering (preview)

Endpoint filtering lets you decide which addresses a connector may reach, for example which SQL servers or which web hosts. As of December 2026 it is in preview and works for HTTP, HTTP with Microsoft Entra ID, HTTP Webhook, SQL Server, Azure Blob Storage, SMTP, Browser Automation and UI Automation [7]. It only checks static endpoints. Addresses that come from environment variables, custom inputs or are built at runtime are not evaluated [7]. Don't rely on it as your only control.

### Advanced connector policies

Advanced connector policies (ACP) are Microsoft's next model. They replace the three groups with a strict allowlist: every connector and action is blocked unless you allow it, and new connectors are blocked automatically [9]. Key facts as of December 2026 [9]:

- You configure ACP per environment (**Security** > **Data and privacy** > **Advanced connector policies**) or for an environment group (**Manage** > **Environment groups** > **Rules**).
- **Mixed mode** is the default. ACP and classic data policies both apply, and the most restrictive result wins.
- **ACP-only mode** ignores classic data policies for that scope, without deleting them.
- ACP covers certified connectors and can block whole MCP servers. Custom connectors and HTTP connectors are not supported yet, so you still need classic data policies for them.
- On a single environment, ACP works without Managed Environments, but unblockable connectors stay unblockable. On managed environments, ACP can block any connector or action, including SharePoint or Teams.
- ACP blocks everything not allowed the moment you save it. Curate the allowlist first.

For a beginner, the advice is simple: keep classic data policies as your foundation. Try ACP in one pilot environment in mixed mode once your classic policies are stable. Microsoft's ACP page has a step-by-step migration plan that starts with exactly that [9].

## Keeping agents under control

Copilot Studio agents use connectors too, so data policies apply to them. The process described above evaluates "apps, flows, and chatbots" the same way [1]. Agents add controls that apps and flows don't have.

Classic data policies contain **virtual connectors** for Copilot Studio. They aren't real APIs. They are on/off switches for agent features, shown as connectors so admins can manage them in the same place [1]. Examples from the Copilot Studio documentation [16]:

| To stop makers from | Block this connector |
|---|---|
| publishing agents that anyone can use without sign-in | Chat without Microsoft Entra ID authentication in Copilot Studio |
| publishing to websites and mobile apps | Direct Line channels in Copilot Studio |
| publishing to WhatsApp | WhatsApp channel in Copilot Studio |
| adding event triggers or running automated evaluations with authenticated accounts | Microsoft Copilot Studio |
| sending agent telemetry to Application Insights | Application Insights in Copilot Studio |

Naming catch: the classification page also lists a "Microsoft Copilot Studio" connector as unblockable [3], while the Copilot Studio and ACP pages treat the trigger switch as a blockable virtual connector [9][16]. Test that block in a pilot environment first.

Enforcement for agents is on in all tenants; the old exemption for agents is no longer supported [16]. Makers see blocked tools and channels as disabled, and the **Publish** button becomes unavailable while a violation exists [16].

This area is moving. As of December 2026, Microsoft is moving several of these switches to dedicated agent settings in the Power Platform admin center: **Agent access channels** (preview), **Authentication for agents** (preview), **Skills in Copilot Studio** and **Knowledge sources for agents** (preview) [9]. While data policies are still evaluated for an environment, both the old virtual connector and the new setting apply. If either blocks, the feature is blocked [9]. When an admin says "I allowed WhatsApp but makers still can't publish", check the matching virtual connector in the data policy [9].

The practical rules for agents:

- Treat agents like flows in your policy design. An agent that reads SharePoint and posts to a consumer service is the same risk as a flow that does it.
- Block unauthenticated chat in the default environment unless you have a reason to allow it.
- Decide where autonomous agents may run. Event triggers act without a user and with the maker's credentials, so allow them only in environments you watch (see [unit 17](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/)).

## The 48-hour plan from the second video, checked

The second video, "AI Agent Governance in Microsoft 365: 48-Hour Plan", walks through three failure scenarios: a recursive flow that triggers itself thousands of times, Copilot exposing data through bad permissions, and "shadow automation" sending data out through consumer connectors. It then proposes a five-phase plan: define each agent's purpose, lock down data, enforce identity hygiene with Entra ID Privileged Identity Management and Conditional Access, contain execution in the Power Platform, and log everything. It ends with "kill switches" and a mapping to the EU AI Act.

Three statements need correction or context:

- **"Implement DLP policies in Purview that block consumer connectors like Gmail and Dropbox."** Connector blocking is done with Power Platform data policies in the Power Platform admin center [2], not in Microsoft Purview. Purview DLP identifies, monitors and protects sensitive information in places such as Exchange, SharePoint, OneDrive, Teams, devices and Fabric workspaces [15]. You need both, but for different jobs.
- **The numbers in the scenarios** (for example sign-ins rising 312 percent or a "shadow automation index" of 28 percent) are illustrations from the video. They are not Microsoft benchmarks. Don't quote them as facts.
- **"48 hours"** is the time to a minimum framework, not to full enforcement. Remember that a policy change alone can take up to 24 hours to reach every resource [1].

What a beginner can do from that plan in the first two days, with documented tools:

| Phase | First action | Where |
|---|---|---|
| Purpose | list your production flows and agents with an owner each | admin center inventory or a simple list |
| Data | create the baseline data policy for the default environment | **Security** > **Data and privacy** > **Data policy** [2] |
| Identity | ask your identity admin about PIM and Conditional Access for admin roles | Microsoft Entra admin center |
| Containment | move important flows and agents out of the default environment into a managed environment | **Manage** > **Environments** [11] |
| Logging | turn on weekly usage insights for managed environments | managed environment settings [11] |

**A kill switch that already exists.** If a flow or agent misbehaves, the fastest documented stop is to turn it off in its product. The data policy route is slower: blocking a connector suspends every resource that uses it, but only after the enforcement delay [1]. Use the policy route for a class of risk, not for a single runaway flow.

## Worked example 1: the personal OneDrive in a business app

The first video's scenario, made concrete. A sales team builds a canvas app on a SharePoint list of customer visits. One maker adds an "Export" button that saves a CSV to their personal OneDrive account through the consumer OneDrive connector, so they can work at home.

**Without a policy:** this works. Customer data now sits in a personal account that IT doesn't manage.

**With the baseline policy:**

1. SharePoint and OneDrive for Business are in Business (both unblockable, but classifiable) [3].
2. The consumer OneDrive connector and Dropbox are in Blocked.
3. The maker can't add the consumer connector. If the app already used it, the app is suspended after the policy reaches the environment [1][5].
4. The maker's fix is to export to OneDrive for Business, which is in the same Business group.

## Worked example 2: the custom connector that sends HR data out

Also from the first video. An HR team builds a custom connector to a survey tool and uses it in a flow that sends new-hire data, including personal details, to the tool's API.

1. In the tenant baseline policy, the `*` rule for custom connectors was left on **Ignore**. So the tenant policy didn't classify the connector at all [8].
2. The fix: set `*` to **Blocked** in the baseline and add a pattern for each approved API host, such as `https://api.approved-vendor.com/*`, in Business [8].
3. The HR environment gets an environment policy that classifies this specific custom connector by name, after a review of what data it sends [8].
4. Because ACP doesn't cover custom connectors yet, this control stays in classic data policies even if you adopt ACP later [9].

Talk to the HR team before you flip the `*` rule. As the first video says, data policies work better as a conversation with power users.

## Common mistakes

- **No policy at all.** By default there are no data policies in a tenant [10]. Microsoft "highly recommends" covering every environment [12].
- **Saving on a Friday afternoon.** Enforcement takes up to 24 hours [1]. Change policies early in the week and watch the results.
- **Trying to block SharePoint or Teams in a classic policy.** You can't [3]. Use grouping instead, or ACP on managed environments [9].
- **Leaving custom connectors on Ignore.** That lets them mix with both groups unless another policy classifies them [8].
- **Expecting endpoint filtering to catch dynamic URLs.** It only checks static values [7].
- **Forgetting desktop flows.** New modules can suspend desktop flows after a policy edit [13].

## Limits and licensing (as of December 2026)

- Classic data policies are part of the Power Platform admin center and need no extra license for the admin. Creating tenant policies needs the Power Platform Administrator role [2].
- Managed Environments, which add environment groups, usage insights, sharing limits and the full ACP blocking power, are a premium capability. They are included with standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licenses, but not with the Developer Plan [11]. Once an environment is managed, every user who runs its apps or flows needs a premium license [18].
- ACP on a single, non-managed environment is available "without extra cost", but there it can't block unblockable connectors [9].
- Connector endpoint filtering is in preview [7]. Several Copilot Studio agent settings are in preview [9].
- Enforcement latency: usually under an hour, at most 24 hours [1].

## FAQ

### What is a DLP policy in Power Platform?

A data policy (DLP policy) groups connectors into Business, Non-business and Blocked. Apps, flows and agents can't mix Business and Non-business connectors and can't use Blocked ones at all [1][3].

### Why can't I block SharePoint or OneDrive in a Power Platform DLP policy?

They are core Microsoft 365 connectors that classic data policies can't block [3]. Put them in Business to keep them apart from consumer connectors. On managed environments, advanced connector policies can block them [9].

### Why was my flow suspended because of a DLP violation?

A data policy changed and your flow now uses a blocked connector or mixes groups. A background process suspends violating flows, usually within an hour [1][5]. Ask your admin which policy applies, then change the connector or request an exception.

### How long does it take for a DLP policy to take effect?

Usually within an hour, in extreme cases up to 24 hours, depending on how many resources the tenant has [1].

### What is the difference between Power Platform DLP and Purview DLP?

Power Platform data policies control which connectors can be used together. Microsoft Purview DLP finds and protects sensitive information in Microsoft 365, on devices and in Fabric and Power BI [2][15]. Most organizations need both.

### Do DLP policies apply to Copilot Studio agents?

Yes. Agents are evaluated like apps and flows, and enforcement is on in all tenants [1][16]. Data policies also include Copilot Studio connectors that switch agent features such as channels, unauthenticated chat and event triggers on or off [16].

## Conclusion and next steps

Power Platform DLP policies are the first control every tenant needs and the one most tenants still lack. The logic fits in one sentence: connectors in different groups can't meet, and blocked connectors can't be used. The hard part is not the setup. It is knowing what will break, telling people in time and handling exceptions with owners and dates. Start with a strict baseline for the default environment, give makers a better place to build, and test every change in one environment before it reaches all of them.

**Your next steps:**

1. Open **Security** > **Data and privacy** > **Data policy** in the Power Platform admin center and check whether your default environment is covered.
2. Draft the three starter policies on paper with your business owners before you create them.
3. Check the `*` rule for custom connectors in every tenant policy.
4. Pilot one change in one environment and watch for suspended flows for 24 hours.
5. Continue with [unit 19: citizen developers and connectors](https://www.m365.fm/learn/course/power-platform-foundations/citizen-developer-program/). If a flow broke after a policy change, [unit 10 on flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/) helps you find failed runs early. For data access inside Dataverse, revisit [unit 9 on who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/). Track your progress on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related on m365.fm: [Power Platform DLP policies guide](https://www.m365.fm/community/u/mirko-p/blog/power-platform-dlp-policies-guide/) · [Power Automate flow suspended by a DLP violation: find the policy](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/) · [Designing flows that survive DLP policies](https://www.m365.fm/community/u/mirko-p/blog/data-loss-prevention-in-power-platform-designing-flows-that-survive-dlp-policies/) · Podcast: [Data loss prevention policies for Fabric and Power Platform](https://www.m365.fm/show/episodes/data-loss-prevention-policies-for-fabric-and-power-platform/) · Glossary: [DLP](https://www.m365.fm/entity/dlp/), [advanced connector policies](https://www.m365.fm/entity/advanced-connector-policies/), [managed environments](https://www.m365.fm/entity/managed-environments/), [default environment](https://www.m365.fm/entity/default-environment/), [custom connectors](https://www.m365.fm/entity/custom-connectors/), [shadow automation](https://www.m365.fm/entity/shadow-automation/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026 and marked (S) = opened and checked by this author today. Where marked "GitHub source", the page was read from its public Microsoft Learn source file at raw.githubusercontent.com/MicrosoftDocs because the shared web fetch budget was used up; the date is the `ms.date` of that file.

1. Data policies (overview; ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/wp-data-loss-prevention (S, GitHub source: power-platform)
2. Manage data policies (ms.date April 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/prevent-data-loss (S, GitHub source: power-platform)
3. Connector classification (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/dlp-connector-classification (S, GitHub source: power-platform)
4. Combined effect of multiple data policies (ms.date May 3, 2024). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/dlp-combined-effect-multiple-policies (S, GitHub source: power-platform)
5. Impact of data policies on apps and flows (ms.date May 3, 2024). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/dlp-impact-policies-apps-flows (S, GitHub source: power-platform)
6. Connector action control (ms.date April 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/connector-action-control (S, GitHub source: power-platform)
7. Connector endpoint filtering (preview) (ms.date June 15, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/connector-endpoint-filtering (S, GitHub source: power-platform)
8. Data policies for custom connectors (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/dlp-custom-connector-parity (S, GitHub source: power-platform)
9. Advanced connector policies (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/advanced-connector-policies (S, GitHub source: power-platform)
10. Implement a data policy strategy (Power Platform guidance; ms.date August 29, 2025). Microsoft Learn. https://learn.microsoft.com/power-platform/guidance/adoption/dlp-strategy (S, GitHub source: power-platform)
11. Managed environments overview (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/managed-environment-overview (S, GitHub source: power-platform)
12. Data policies for managed environments (ms.date November 20, 2025). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/managed-environment-data-policies (S, GitHub source: power-platform)
13. Data loss prevention (DLP) policies, section "Data loss prevention for desktop flows" (Power Automate; ms.date March 13, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/prevent-data-loss (S, GitHub source: power-automate-docs)
14. Power Apps Developer Plan guide, deprecation of unmanaged developer environments (ms.date October 26, 2026; dates from the shared includes). Microsoft Learn. https://learn.microsoft.com/power-platform/developer/plan (S, GitHub source: power-platform)
15. Learn about data loss prevention (Microsoft Purview; last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp (S)
16. Configure data policies for agents (Copilot Studio; last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention (S)
17. Secure the default environment (Power Platform guidance; ms.date August 26, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/guidance/adoption/secure-default-environment (S, GitHub source: power-platform, Round B)
18. Licensing requirements for managed environments (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/managed-environment-licensing (S, GitHub source: power-platform, Round B)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 18 "DLP and governance basics". Videos: B6rwvw_huPQ "DLP Policies for Fabric and Power Platform: Hidden Risks" and poYsPzmhsog "AI Agent Governance in Microsoft 365: 48-Hour Plan". English summaries and German transcripts reviewed.
- Video flags: poYsPzmhsog says to block consumer connectors with "Purview DLP"; connector blocking is a Power Platform data policy (corrected in the text). Its scenario metrics (312 percent sign-in rise, 47 minutes to detection, 28 percent shadow automation index, 7.2 percent weekly risk increase) are illustrations and are not repeated as facts. Its EU AI Act mapping is not covered (out of scope for a beginner unit). B6rwvw_huPQ covers Fabric as well; Fabric DLP is configured in Microsoft Purview and is not covered here beyond the distinction. Both videos say "DLP policies"; the admin center now says "data policy" (explained).
- Boundaries: custom connectors in depth (unit 19), sharing and Dataverse security (unit 9), flow monitoring (unit 10), autonomous agents (unit 17) only linked. Environment strategy and ACP migration in depth belong to the sister course.
- Naming conflict (Round A, unresolved in the sources): [3] lists "Microsoft Copilot Studio" (link to the powervirtualagents connector) as unblockable, while [16] says blocking the "Microsoft Copilot Studio" connector stops event triggers, and [9] calls it a virtual connector governed by classic data policies. The article follows [16] and [9], states the catch in the agents section and advises a pilot test.
- Source status: [15] and [16] opened with WebFetch; [1] to [14] read from their Learn source files on GitHub because the shared WebFetch budget was used up. Recheck dates in the fact-check round.
- Volatile: advanced connector policies and the dedicated agent settings (preview) [9], endpoint filtering (preview) [7], developer environment deprecation dates [14]. Recheck monthly.
- Not from a source: the "which pairs can meet" table (derived from [3]), the three-policy starter table (adapted from [10]), the five-step test plan (built on [1], [9], [12] and the first video's advice), the 48-hour first-action table, both worked examples (based on the video scenarios), the common mistakes list.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts, the data policy section of the m365.fm Power Platform guide (re-verified against [1], [2], [3]) and the sources above.
- Internal links checked in repo data: course page (3x), units 17 and 19 (prev/next), units 9 and 10 (slug list); blog posts power-platform-dlp-policies-guide, power-automate-flow-suspended-dlp-violation-find-the-policy, data-loss-prevention-in-power-platform-designing-flows-that-survive-dlp-policies (data/sidebar_related.json, blog:mirko-p); episode data-loss-prevention-policies-for-fabric-and-power-platform (e: key); entities dlp, advanced-connector-policies, managed-environments, default-environment, custom-connectors, shadow-automation, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Actual word count (wc -w, H1 to end of conclusion): 4,589.
- Open: the "Microsoft Copilot Studio" connector naming conflict between [3], [9] and [16]; sources [1] to [14] should be reopened on Learn when the fetch budget allows.

### Round A: fact check 2026-12-04

- Re-read [1] to [13] from their current GitHub source files (raw.githubusercontent.com/MicrosoftDocs, power-platform and power-automate-docs); ms.date values unchanged. Confirmed: enforcement within an hour, up to 24 hours [1]; admin path and + New Policy [2]; unblockable list [3]; desktop flow setting can't be changed once on [13]; Get-DlpPolicy and Get-PowerAppDlpPolicyConnectorConfigurations [9]; endpoint filtering preview and connector list [7]; ACP modes, paths and "without extra cost" on non-managed environments [9]; "no data policies by default" [10]; "highly recommend" [12]; Managed Environments not in the Developer Plan [11]. Developer environment dates from the include files: suspension December 15, 2026 [14].
- Reopened [16] with WebFetch (last updated October 22, 2026): blocking "Microsoft Copilot Studio" also stops automated evaluations with authenticated accounts (added); enforcement for all tenants and no exemption confirmed.
- Copilot Studio connector conflict: [3] still lists it as unblockable (ms.date November 18, 2026); [9] (same date) and [16] treat it as a blockable virtual connector. Added a short "naming catch" note with a pilot-test advice. Trimmed four filler sentences to stay within the word limit.
- Actual word count after Round A (wc -w, H1 to end of conclusion): 4593.
- Open: the connector naming conflict remains in Microsoft's documentation; recheck [3] monthly.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer answers "what are Power Platform DLP policies and how do I start"; kept. Keyword added to the first H2. Meta title 52, description 148 characters. Course page 2x, prev/next (units 17, 19) correct. FAQ 6 real-search questions.
- Expert: the default group advice now adds Microsoft's recommendation of Blocked for a policy on the default environment [17] (new source, read from its GitHub file). Limits: managed environments require a premium license for every user who runs apps or flows there [18] (new source), important because the 48-hour plan moves flows into managed environments.
- Cut filler (three sentences) to stay under the cap.
- Actual word count after Round B (H1 to end of conclusion): 4,587.
- Open: Copilot Studio connector naming conflict ([3] vs [9][16]) unchanged.
