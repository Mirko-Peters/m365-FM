# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fusion Development Teams on Power Platform: Dev Playbook (56 characters) |
| Meta description | How pro developers and makers work as a fusion team on Power Platform: building blocks, ownership, solution layout, environment zones and gated pipelines. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/fusion-development-teams/` |
| Main keyword | fusion development teams |
| Search intent | How-to and design: "How do professional developers and makers split work on Power Platform so makers build most of it and developers do not hard-code everything?" Audience: lead developers, solution architects and platform engineers setting up a fusion team |
| Secondary keywords | fusion teams Power Platform, citizen architect, pro developer and citizen developer collaboration, custom connector Azure API Management, PCF component fusion team, Power Platform Git integration fusion, pipelines gated extensions, environment groups zones |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4045 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "fusion development teams Power Platform pro developers makers" and "fusion development teams Power Platform best practices 2026". The first page holds Microsoft Learn's "Fusion development in Power Platform" page (in many languages), the Power Platform Well-Architected article "Recommendations for fostering fusion team culture", the Power Apps "co-develop" best practice pages, a Learn training module on fusion teams, a 2021 Tech Community post and older Power Platform blog posts.

| Page | approx. words | Strengths | Gaps for a developer lead |
|---|---|---|---|
| Learn "Fusion development in Power Platform" | 450 | personas and the goal of a secure, governed space for makers | no technical split of work, no ALM or environment design |
| Well-Architected "fusion team culture" | 1,300 | roles, blameless culture, upskilling | culture only; still points to the CoE Starter Kit, which no longer gets updates |
| Co-develop guidance and training module | 1,500 to 3,000 | collaboration features, a process description | maker centered; few code-level building blocks |
| Tech Community and blog posts (2021 to 2023) | 800 to 1,500 | Azure API Management to custom connector story | outdated product names and governance features |

**Gaps this article fills:** The ranking pages explain why fusion teams matter, not how a developer sets one up in December 2026. This article gives a building-block catalog with the CLI commands behind each block, an ownership matrix, a solution and repository layout that keeps code-first and low-code parts apart, a zone model mapped to current environment groups, routing and Managed Environment settings, and gated pipeline extensions as the place where developers enforce quality without blocking makers.

---

# Fusion Development Teams on Power Platform: A Playbook for Pro Developers

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** A fusion development team combines makers who build apps and flows with professional developers and IT who build the parts low-code cannot, and who set up the guardrails [1]. Microsoft defines the developer's role as creating "a secure and governed environment where citizen developers can be empowered to achieve more with minimum friction" [1]. In practice, developers ship reusable building blocks (custom connectors, code components, Dataverse custom APIs, code apps), keep them in separate solutions and Git, and enforce quality through environment groups, Managed Environment settings and gated pipelines instead of hard-coding whole apps [4][5][7][8][14][22].

> **Key takeaways**
> - Developers should build blocks, not whole apps: an API behind a custom connector, a PCF component, a custom API, sometimes a code app [5][7][8].
> - Keep code-first components in their own solution, built from source, and let makers' solutions depend on them. Microsoft's Git integration guidance recommends building code-first objects through a build process so source stays the single source of truth [4].
> - Map a green, yellow and red zone model onto environment groups and rules, default environment routing, data policies and Managed Environment settings [13][14][15][17].
> - Put developer checks into pipeline gated extensions and solution checker enforcement, not into manual review queues [19][21][22].
> - The CoE Starter Kit no longer gets updates as of December 2026; use the Power Platform admin center's Inventory, Usage, Monitor and Actions instead [23].

> **About this unit:** This is unit 2 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. This unit shows how developers and makers split work in one team. The previous unit covered [code apps with React and Git](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-apps-code-apps-react/). The next unit covers [moving legacy portals to the Power Pages enhanced data model](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-enhanced-data-model/).

## What a fusion development team is, in developer terms

Microsoft quotes Gartner's definition: fusion teams are "distributed and multidisciplinary digital business teams that blend technology and other types of domain expertise" [1]. Microsoft names three personas [1]:

| Persona | Microsoft's description | What they own in a working fusion team |
|---|---|---|
| Citizen developer or maker | Business user with domain knowledge, uses visual low-code tools | Screens, forms, simple flows, process logic, test cases from the business side |
| Professional developer | Writes code in Visual Studio or VS Code with C# or JavaScript | APIs, connectors, code components, plug-ins and custom APIs, complex integration |
| IT professional or DevOps engineer | Owns ALM of business applications | Environments, pipelines, policies, monitoring |

Two of Microsoft's sentences matter most for developers. First: "By empowering citizen developers, pro developers can focus on specialized problems and avoid simple and repetitive tasks that citizen developers can perform" [1]. Second: pro developers "use the same visual tooling as citizen makers when creating apps on Power Platform" [1]. A developer who writes a React front end for a three-field request form is not doing fusion development. A developer who builds the API that the form calls, and leaves the form to the maker, is.

The Well-Architected guidance adds the team side: clear roles and decision rights, a blameless culture, cross-functional learning, sandbox access and time for experiments [2]. The co-develop guidance lists the collaboration tools available to such a team: comments, copresence, coauthoring, component libraries, code components, solutions and source control [3].

## What the unit video gets right, and what to check

The unit video argues that hard-coded enterprise software and long IT backlogs now cost more than the software, and that developers should move from "tactical builder" to "citizen architect" who designs guardrails. It describes a green, yellow and red zone model run by a Center of Excellence, automated data policy enforcement, agentic AI with Copilot Studio and a 90-day plan for reducing legacy debt.

Check three points before you reuse them:

- **The cost comparison.** The video compares a custom project of about $80,000 with a Power Platform solution of about $5,000. That is the video's illustration. No source we opened confirms these figures. Build your own comparison with your licenses, your hosting and your maintenance hours.
- **The Center of Excellence tooling.** Running governance through the CoE Starter Kit is no longer the recommended path. The kit "is no longer receiving ongoing feature investments or updates", and issues are no longer reviewed. Microsoft points to Inventory, Usage, Monitor and Actions in the Power Platform admin center, plus the CLI, the Power Platform API and the inventory API [23].
- **"Zones" are a concept, not a product.** There is no setting called green zone. You build zones from environment groups, rules, routing and data policies, as shown below [13][14][15].

## The building blocks developers ship

Think of the developer's output as a small product catalog for makers. Each block has an owner, a version, a solution and a test. This table maps common needs to blocks.

| Maker need | Developer block | How makers consume it | Key source |
|---|---|---|---|
| Call an internal system | REST API plus custom connector | Add the connector in an app, flow or agent like any other connector | [5][6] |
| Rich control on a form or screen | Power Apps component framework (PCF) code component | Add the control in the canvas or model-driven designer | [7] |
| Server-side business operation on Dataverse | Custom API, usually with a plug-in | Call it from Power Automate through the Dataverse connector, or from code | [8] |
| A UI canvas apps cannot deliver | Code app | Makers own the data model and flows around it | [26] |
| Reusable low-code UI | Canvas component library | Makers import the library | [3] |

### Block 1: an API behind a custom connector

"A custom connector is a wrapper around a REST API" that lets Logic Apps, Power Automate, Power Apps, Copilot Studio and Microsoft Copilot plugins talk to that API [5]. You describe the API with an OpenAPI definition, a Postman collection or from scratch in the portal. Microsoft recommends Microsoft Entra ID to secure the API [5].

If your API sits behind Azure API Management, you can export it directly: in the Azure portal open the API Management instance, **APIs**, **Power Platform**, **Create a connector**, then pick the API, the target environment and a display name. OAuth 2.0 details can be filled in on the same screen [6]. The connector then shows up under **Custom connectors** in the maker portal [6]. Testing from the Power Apps test console needs a CORS policy in API Management and an Origin header policy in the connector [6].

For source control, keep the OpenAPI file in Git and create or update the connector with the Power Platform CLI [11]:

```bash
pac connector init --outputDirectory ./connectors/asset-api
pac connector create \
  --api-definition-file ./connectors/asset-api/apiDefinition.json \
  --api-properties-file ./connectors/asset-api/apiProperties.json \
  --solution-unique-name ContosoAssetBlocks
```

`pac connector download` pulls an existing connector's definition and properties back into your repository [11].

A minimal operation in the OpenAPI file shows the one thing makers care about most: names and descriptions.

```json
"/assets/{assetId}": {
  "get": {
    "operationId": "GetAsset",
    "summary": "Get asset",
    "description": "Returns one asset with owner, location and warranty end date.",
    "parameters": [
      { "name": "assetId", "in": "path", "required": true, "type": "string",
        "x-ms-summary": "Asset ID" }
    ]
  }
}
```

Write `summary`, `description` and parameter labels for a business user. A connector with operation names like `Get_api_v2_assets_id` creates support tickets.

Licensing note: Microsoft's licensing FAQ lists custom connectors with premium connectors and on-premises gateways as needing standalone Power Apps or Power Automate use rights [25]. Every maker app that uses your connector needs premium licensed users. Decide that before you promise "the makers can just use it". Unit 17 shows a related case, [an MCP server behind a custom connector](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/).

### Block 2: a PCF code component

The Power Apps component framework lets developers build code components for model-driven and canvas apps, for example replacing a number field with a slider, or a list with a calendar or map [7]. Code components render in the same context as other components and ship as part of a solution [7]. PCF is not supported for on-premises environments [7].

```bash
pac pcf init --namespace Contoso --name WarrantyTimeline --template field --framework react --run-npm-install
```

`--framework react` selects React rendering; the default is plain HTML [9]. Package the component into a solution project with `pac solution init` and `pac solution add-reference --path <pcf-project>` [10]. One governance detail: environment group rules include a rule for "Power Apps component framework for canvas apps" [14]. If the rule is off in a group, makers there cannot use your canvas code components. Check before a rollout.

### Block 3: a Dataverse custom API

Custom APIs let you "consolidate one or more operations" into a message that other developers call from code or from Power Automate through the Microsoft Dataverse connector [8]. A custom API usually has a plug-in behind it, but it can also act as a business event without one [8]. For ALM, define custom APIs in solution files in your repository; the API is created when you import the solution built from source [8]. For makers, this turns "call five tables in the right order with the right checks" into one action in a flow. Unit 4 goes deeper into [the Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/).

### Block 4: a code app, used sparingly

Code apps let developers build React or Vue front ends that run inside Power Platform with Entra sign-in, connectors and data policies [26]. In a fusion team they are the exception, not the default. Use one when the UI cannot be built in a canvas or model-driven app, and keep the data model, flows and approvals in maker hands. Unit 1 covers the [code app workflow](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-apps-code-apps-react/).

## Ownership: who decides what

Vague ownership is the main reason fusion teams fall back into "IT builds everything". The Well-Architected guidance asks for clearly defined roles and someone who makes the final decision when opinions differ [2]. Here is a matrix you can adapt.

| Decision or task | Maker | Pro developer | IT / platform | Final say |
|---|---|---|---|---|
| Screens, forms, field order | Builds | Advises | None | Maker |
| Dataverse tables and columns | Proposes and builds | Reviews alternate keys, relationships, query shape | None | Developer for shared tables |
| Connector and API contracts | Requests | Designs and builds | Approves data policy class | Developer |
| Business logic that must not be bypassed | Describes | Builds as plug-in or custom API | None | Developer |
| Data policy for a new connector | Requests | Explains data flows | Configures | IT |
| Release to production | Requests through pipeline | Writes gate logic | Owns pipeline and approvals | IT |
| Incident in production | Reports, tests fix | Fixes code blocks | Monitors | Workload owner |

Two rules make the matrix work:

1. **Contracts before code.** The maker and the developer agree on the connector operations or custom API inputs and outputs first. The maker can build against a mock while the developer builds the real thing.
2. **Developers review shared parts only.** A developer review of every maker screen recreates the backlog. Review tables used by several apps, connectors, plug-ins and anything that touches security roles.

## Solution and repository layout

The Git integration guidance is explicit about the risk of mixing code-first and low-code objects. If you deploy a built PCF control or plug-in straight into a maker's unmanaged solution, source control ends up with the compiled bundle or DLL in addition to your source code, so there are two copies [4]. Microsoft recommends building code-first objects through a solution build process and importing the generated solution into the maker environment, so source code stays the single source of truth [4].

A layout that follows this:

| Solution | Contents | Owner | Source of truth |
|---|---|---|---|
| `ContosoCore` | Shared tables, security roles, environment variable definitions | Developer lead | Git, through Power Platform Git integration or `pac solution unpack` |
| `ContosoBlocks` | Custom connectors, PCF components, plug-ins, custom APIs | Developers | Git repository with source and build pipeline |
| `ContosoAssetsApp` | Canvas or model-driven apps, flows, agents | Makers | Power Platform Git integration on the maker's dev environment |

The maker solution depends on the other two, never the other way round. Power Platform Git integration can sync the maker solution to Azure DevOps or GitHub so makers get version history without learning Git commands. Microsoft lists fusion teams as one of its benefits: makers and developers build in separate environments and sync with a common repository [4]. Code apps are the exception: Git integration does not support them, so their source lives only in your own repository [26].

Useful CLI commands for the developer-owned parts [10]:

| Task | Command |
|---|---|
| Create a solution project for blocks | `pac solution init --publisher-name Contoso --publisher-prefix con` |
| Add a PCF or plug-in project | `pac solution add-reference --path ./src/WarrantyTimeline` |
| Pull a solution into source | `pac solution clone` or `pac solution export` then `pac solution unpack` |
| Run static analysis before a release | `pac solution check` |
| Create a deployment settings file | `pac solution create-settings` |

Unit 12 shows how to run these steps in [Azure DevOps with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

## Zones: green, yellow and red with real settings

The video's zone model is a good way to explain governance to a business. Here is one way to build it with current features. The mapping is our recommendation, not a Microsoft template.

| Zone | Purpose | Built with |
|---|---|---|
| Green | Personal productivity and experiments | Default environment routing to personal developer environments, which are managed environments by default; an environment group with strict sharing rules [13][15] |
| Yellow | Team solutions in development and test | Shared dev and test environments in their own group; data policies that allow the team's Business connectors and custom connectors; pipelines available [13][17][21] |
| Red | Production | Production environments in a group with solution checker enforcement set to Block, Block unmanaged customizations, delegated deployments, stricter sharing [14][19][20][22] |

### Green zone details

Default environment routing moves makers away from the default environment into their own developer environment. These environments are managed environments and inherit the group's rules [15]. Users in a managed developer environment need premium licenses to run assets [15]. Microsoft's environment strategy recommends routing plus environment groups and preferred solutions so that maker assets start inside a solution [12].

As of December 2026, developer environments are changing. Signing up for the Power Apps Developer Plan no longer creates a developer environment since November 15, 2026. Unmanaged developer environments are suspended from December 15, 2026 and deleted from January 15, 2027. Each user can create only one managed developer environment going forward [24]. If your developers used free Developer Plan environments as sandboxes, move that work now.

### Yellow zone details

Data policies sort connectors into Business, Non-Business and Blocked. Connectors in different groups cannot be used together in one app or flow, and new policies put all connectors in Non-Business by default [17]. Custom connectors are covered by data policies too [18]. For a fusion team, the practical step is: when developers ship a new custom connector, IT places it in the Business group of the yellow and red zone policies in the same change. Otherwise makers hit a policy error on day one.

### Red zone details

- **Solution checker enforcement** in a managed environment can be None, Warn or Block. With Block, an import with highly critical issues is cancelled before any change happens [19]. Developers should run `pac solution check` earlier in the pipeline so the block never surprises anyone [10].
- **Block unmanaged customizations** stops unmanaged solution imports and new components in the environment. Changing environment variable values, turning flows on and off and sharing records still work. Dataflows are not blocked [20].
- **Environment group rules** lock settings at group level so local admins cannot override them. Per-environment exceptions are not supported, and an environment can belong to one group only [13]. Plan groups carefully.

Managed Environments bundle these controls with sharing limits, data policies, pipelines, the catalog and usage insights [16]. They come with premium licenses such as Power Apps Premium, per app, Power Automate Premium and Copilot Studio [25]. As of December 2026, Power Apps Premium lists at $20 per user/month and rises to $22 from January 1, 2027 [27].

## Pipelines: where developer checks belong

Pipelines in Power Platform give makers in-product deployment with preflight validation of dependencies, connections and environment variables [21]. Admins govern them centrally, and developers can extend them and run them through the CLI [21]. This is where a fusion team puts developer quality checks, so makers do not wait for a person.

Three gated extensions insert custom steps into a deployment [22]:

| Extension | Trigger | How your logic completes the step |
|---|---|---|
| Pre-export step required | `OnDeploymentRequested` | Call `UpdatePreExportStepStatus` |
| Is delegated deployment | `OnApprovalStarted` | Deploys as a service principal or stage owner instead of the maker |
| Pre-deployment step required | `OnPreDeploymentStarted` | Call `UpdatePreDeploymentStepStatus` |

Steps stay pending until your logic signals complete or reject. Once exported, the managed artifact is stored in the pipelines host and the same artifact deploys to every later stage [22]. Personal pipelines created in Power Apps cannot be extended [22]. New extensions roll out by region, and existing customers may need to update the pipelines application [22].

What developers typically put into the pre-export step:

- Run solution checker and reject on critical findings.
- Check that the maker solution references the current `ContosoBlocks` version.
- Check naming rules for tables and flows.
- Post the result into the team's channel with a link to fix.

Delegated deployment means makers do not need any access in production, which makes the red zone much simpler to defend [22].

## Worked example: an asset request process

A facilities department wants an asset request process. Without a fusion approach, the request goes into an IT backlog as "build an app". With one:

1. **Week 1, contracts.** The maker sketches the screens. The developer and maker agree on three connector operations (`GetAsset`, `SearchAssets`, `ReserveAsset`) and one custom API (`con_ApproveAssetRequest`) that writes the reservation, checks budget and logs the change in one transaction.
2. **Weeks 1 to 2, parallel work.** The maker builds the canvas app and approval flow in a personal developer environment against a mock. The developer exposes the existing asset API through API Management, exports it as a custom connector into `ContosoBlocks` and builds the custom API with a plug-in [6][8].
3. **Week 2, a PCF component.** The maker wants a warranty timeline. The developer builds it with `pac pcf init --framework react` [9].
4. **Week 3, policy.** IT adds the new custom connector to the Business group of the yellow and red policies [17].
5. **Week 3, release.** The maker requests a deployment from the pipeline. The pre-export gate runs solution checker and the dependency check; production uses delegated deployment and Block enforcement [19][22].
6. **Costs.** 200 users, most of whom already have Power Apps Premium for other apps. 40 do not: 40 × $20 = $800 per month, $880 from January 2027 [27].

The developer wrote perhaps a fifth of the total artifacts, and every one of them is reusable for the next department.

## Common mistakes

- **Developers building whole maker apps in code.** That is the hard-coding the video warns about. Build blocks [1].
- **Deploying built PCF or plug-ins into maker solutions by hand.** You get two copies in Git and drift [4].
- **Shipping a connector without a data policy decision.** Makers get blocked on first use [17].
- **Leaving out licensing.** Custom connectors and managed environments mean premium licenses [15][25].
- **Building a new governance app on the CoE Starter Kit.** It no longer gets updates [23].
- **One environment group for everything.** No per-environment exceptions exist; separate zones need separate groups [13].
- **Manual developer review of every change.** Move checks into gated extensions [22].

## Limits and licensing (as of December 2026)

| Topic | Status |
|---|---|
| Environment groups | Managed environments only; one group per environment; no nesting; no per-environment exceptions [13] |
| Developer environments | Unmanaged ones suspended from December 15, 2026, deleted from January 15, 2027; one managed developer environment per user [24] |
| Gated pipeline extensions | Rolling out by region; not for personal pipelines [22] |
| Git integration | No code app support [26] |
| CoE Starter Kit | Available, no updates, issues not reviewed [23] |
| Custom connectors | Need premium use rights [25] |
| Managed Environments | Included with premium licenses such as Power Apps Premium [25] |
| Power Apps Premium price | $20 per user/month, $22 from January 1, 2027 [27] |

## FAQ

### What is a fusion development team in Power Platform?

A team of makers, professional developers and IT professionals who build solutions together. Makers use low-code tools, developers build code-first parts, and IT runs ALM and governance [1].

### What is a citizen architect?

The unit video uses the term for a developer or architect who designs guardrails and reusable building blocks for makers instead of coding every app. It is not a Microsoft role name.

### How do pro developers and citizen developers collaborate on Power Platform?

Agree on contracts first, then work in parallel: makers build apps and flows, developers build connectors, components and custom APIs, and both sync through solutions and Git integration [3][4].

### Should PCF components and plug-ins be in the same solution as maker apps?

No. Build them from source into their own solution and import it, so source code stays the single source of truth [4].

### How do I expose an Azure API to Power Apps makers?

Export it from Azure API Management as a custom connector under **APIs**, **Power Platform**, **Create a connector**, or define it with an OpenAPI file and `pac connector create` [6][11].

### Is the CoE Starter Kit still recommended for fusion team governance?

It remains available but gets no updates. Microsoft recommends the Power Platform admin center's Inventory, Usage, Monitor and Actions [23].

### How do I stop makers from changing production directly?

Turn on Block unmanaged customizations and solution checker enforcement in the production environment, and deploy with delegated deployments in pipelines [19][20][22].

## Conclusion and next steps

A fusion team works when developers stop asking "how do I build this app" and start asking "which block would let the makers build it". Microsoft's own description puts the developer in charge of a secure, governed space for makers [1]. In December 2026 that space has real tools: custom connectors from API Management, PCF and custom APIs built from source, Git integration for maker solutions, environment groups and routing, data policies, solution checker enforcement and gated pipelines [4][6][13][15][19][22]. The CoE Starter Kit is no longer the place to build it [23].

**Your next steps**

- [ ] List the last five app requests and mark which parts a maker could build with one developer block
- [ ] Split your solutions into core, blocks and maker apps, and put the blocks under a build pipeline
- [ ] Map green, yellow and red zones to environment groups and data policies with your admin
- [ ] Add one pre-export gate that runs solution checker
- [ ] Continue with unit 3 on [the Power Pages enhanced data model](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-enhanced-data-model/), look ahead to unit 14 on [Copilot Studio environment strategy](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/), or return to the [course overview](https://www.m365.fm/learn/course/power-platform-developer-advanced/)

Glossary on m365.fm: [fusion development](https://www.m365.fm/entity/fusion-development/), [citizen developer](https://www.m365.fm/entity/citizen-developer/), [Power Apps component framework](https://www.m365.fm/entity/power-apps-component-framework/), [Azure API Management](https://www.m365.fm/entity/azure-api-management/), [Dataverse custom API](https://www.m365.fm/entity/dataverse-custom-api/), [Managed Environments](https://www.m365.fm/entity/managed-environments/), [Pipelines in Power Platform](https://www.m365.fm/entity/power-platform-pipelines/), [Power Platform CLI](https://www.m365.fm/entity/power-platform-cli/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Microsoft Learn pages marked "GitHub" were read from raw.githubusercontent.com/MicrosoftDocs/<repo>/main (power-platform, powerapps-docs, azure-docs), the source of the Learn page; "ms.date" is the date in that file.

1. Fusion development in Power Platform (ms.date October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/fusion-development (S, GitHub)
2. Recommendations for fostering fusion team culture (ms.date August 15, 2025). Power Platform Well-Architected, Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/fusion-culture (S, GitHub)
3. Best practices: Collaborating and co-developing apps using Power Apps (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/guidance/co-develop/overview (S, GitHub)
4. Overview of Git integration in Power Platform (ms.date April 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/git-integration/overview (S, GitHub)
5. Custom connectors overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/custom-connectors/ (S)
6. Export APIs from Azure API Management to the Power Platform (ms.date October 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/export-api-power-platform (S, GitHub)
7. Power Apps component framework overview (ms.date October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview (S, GitHub)
8. Create and use custom APIs (ms.date August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api (S, GitHub)
9. Microsoft Power Platform CLI pcf command group (generated reference). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/pcf (S, GitHub)
10. Microsoft Power Platform CLI solution command group (generated reference). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution (S, GitHub)
11. Microsoft Power Platform CLI connector command group (generated reference). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/connector (S, GitHub)
12. Develop a tenant environment strategy to adopt Power Platform at scale (ms.date October 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/adoption/environment-strategy (S, GitHub)
13. Environment groups (ms.date July 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/environment-groups (S, GitHub)
14. Rules for environment groups (ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/environment-groups-rules (S, GitHub)
15. Default environment routing (ms.date October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/default-environment-routing (S, GitHub)
16. Managed environments overview (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-overview (S, GitHub)
17. Connector classification (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S, GitHub)
18. Data policies (ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention (S, GitHub)
19. Solution checker enforcement in managed environments (ms.date November 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-solution-checker (S, GitHub)
20. Block unmanaged customizations in Dataverse (ms.date September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/block-unmanaged-customizations (S, GitHub)
21. Overview of pipelines in Power Platform (ms.date November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/pipelines (S, GitHub)
22. Extend pipelines in Power Platform (ms.date October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/extend-pipelines (S, GitHub)
23. Microsoft Power Platform Center of Excellence (CoE) Starter Kit transition to Power Platform admin center (ms.date May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit (S, GitHub)
24. Important changes (deprecations) coming in Power Platform: deprecation of unmanaged developer environments and the Power Apps Developer Plan (ms.date November 23, 2026; phase dates from the page's include files). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, GitHub)
25. Power Platform licensing FAQs (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S, GitHub)
26. Power Apps code apps overview (ms.date September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview (S, GitHub)
27. New pricing for Power Apps Premium. Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 2 "Fusion teams and citizen architects". Video: XWFtTF5Vvzc "Low Code vs Hard Coding: The Citizen Architect Model" (English summary and chapters reviewed).
- Scope: developer angle (building blocks, CLI, solution layout, gates). Maker governance overviews and pipeline setup for makers belong to the sister course and are not repeated; plug-in depth is unit 4, Azure DevOps build tools unit 12, MCP connectors unit 17.
- Video flags: $80,000 vs $5,000 comparison not confirmed by any source (flagged in text); CoE-run governance updated with the CoE Starter Kit status [23]; "zones" explained as a concept built from real settings. "Citizen architect" is the video's term, not a Microsoft role (FAQ says so).
- Not from a source: the zone mapping (labeled as our recommendation), the ownership matrix, the three-solution layout names, the OpenAPI snippet (illustrative, Swagger 2.0 style with `x-ms-summary`), the pre-export check list, the worked example and its arithmetic.
- The Well-Architected page [2] still links the CoE Starter Kit; [23] supersedes that.
- Arithmetic: 40 × $20 = $800; 40 × $22 = $880.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summary and 27 sources opened today (Learn pages via raw.githubusercontent.com/MicrosoftDocs; custom connectors overview via WebFetch; licensing news via curl).
- Verified today: personas, Gartner quote, developer role sentences [1]; culture recommendations [2]; collaboration features [3]; Git integration fusion and code-first guidance [4]; custom connector definition, formats, Entra recommendation [5]; APIM export path and CORS note [6]; PCF definition and on-prem limit [7]; custom API description and solution-file ALM [8]; pac pcf, solution, connector commands and parameters [9][10][11]; environment strategy [12]; group limits [13]; rule list incl. PCF for canvas and code apps [14]; routing and license need [15]; classification behavior [17]; custom connectors in data policies [18]; checker levels [19]; blocked and allowed operations [20]; pipelines roles [21]; gated extensions, triggers, actions, rollout note [22]; CoE status [23]; developer environment phases [24]; custom connector rights and Managed Environments entitlement [25]; code apps Git limit [26]; prices [27].
- Internal links from the slug list: course page (2x), unit 1 (previous, 2x), unit 3 (next, 2x), units 4, 12, 14, 17. Entities checked in data/entities.json.
- No exam codes, no em dashes, no YouTube links.
- Open: the Learn training module on fusion team process was found in search but not opened.

### Round A: fact check 2026-12-04

- Rechecked against the GitHub sources of [13], [15], [17], [20], [22], [24], [25] and [9]: environment groups for managed environments only, one group, no nesting, no exceptions [13]; routing creates managed developer environments, premium license to run [15]; new policies put connectors in Non-Business [17]; dataflows not blocked [20]; gated extension triggers, regional rollout, no personal pipelines [22]; one managed developer environment per user and phase dates, consistent with the course-wide fact [24]; Managed Environments entitlement list and custom connector premium rule [25]; `--framework` default none (HTML) [9].
- The $80,000 vs $5,000 comparison is in the video summary only; no source found, so it stays flagged as the video's illustration. Zone mapping stays labeled as our recommendation.
- No text changes needed. Word count (`wc -w`, H1 to end of conclusion): 4040.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer. Meta title 56, description 154 characters; FAQ 7; course page 2x; previous (1) and next (3) unit links correct.
- Keyword added to the first H2.
- Expert fix: ownership matrix said developers review "indexes"; Dataverse offers no general index creation for developers (see unit 4), so it now says "alternate keys, relationships, query shape".
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4045.
