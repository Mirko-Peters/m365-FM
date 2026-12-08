---
title: "Microsoft Cloud Adoption Framework (CAF): 7 Phases Explained"
summary: "The Microsoft Cloud Adoption Framework (CAF) is Microsoft's guidance for adopting Azure in seven phases, from Strategy to Manage, and what each one delivers."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [cloud-adoption-framework, azure-landing-zone, azure-well-architected-framework, governance, microsoft-defender-for-cloud]
video: humZmjjy4sA
video_title: "Microsoft Cloud Adoption Framework   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "The Microsoft Cloud Adoption Framework (CAF) is Microsoft guidance that helps decision makers adopt Azure with less risk. It is not a product or a certification."
  - "CAF organizes Azure adoption into seven phases: Strategy, Plan, Ready, Adopt, Govern, Secure and Manage."
  - "Microsoft states the outcome as an Azure landing zone plus operational standards that support all Azure workloads."
  - "CAF lists eight migration strategies per workload: retire, rehost, replatform, refactor, rearchitect, replace, rebuild and retain."
  - "Microsoft advises starting migration with simpler, lower-risk workloads and moving nonproduction environments before production."
  - "Govern, Secure and Manage run through the whole journey. Microsoft calls governance a continuous process, not a one-time project."
faq:
  - q: "Is the Cloud Adoption Framework only for large enterprises?"
    a: "No. The Strategy phase on Microsoft Learn splits its checklist into startup tasks and enterprise tasks, and the Plan phase describes a shorter cloud-native path for startups. Small teams can take the startup tasks and skip what they don't need yet."
  - q: "Do I have to follow the CAF phases in strict order?"
    a: "No. Strategy, Plan, Ready and Adopt build on each other, but Microsoft describes security as spanning every phase and governance as continuous. Treat the first four as a sequence and the last three as ongoing work that starts on day one."
  - q: "Does CAF cover AI projects too?"
    a: "Yes. Besides Azure adoption, the CAF overview lists scenarios for a unified data platform, AI adoption, AI agents, sovereignty and Azure VMware Solution."
  - q: "What does CAF produce at the end?"
    a: "Microsoft states the outcome as an Azure landing zone and operational standards that support all Azure workloads. In practice that means a governed Azure foundation, a documented operating model and named owners for operations, cost and security."
  - q: "How is CAF different from the Well-Architected Framework?"
    a: "CAF covers the organization's journey into Azure and the shared foundation. The Well-Architected Framework helps a team improve the design of one workload across five pillars. Most organizations use CAF for the platform and WAF for each application."
---

The Microsoft Cloud Adoption Framework (CAF) is Microsoft's official guidance for moving workloads to Azure and running them over time. It breaks adoption into seven phases: Strategy, Plan, Ready, Adopt, Govern, Secure and Manage. Microsoft states the result as an Azure landing zone plus operational standards that support every Azure workload.

CAF isn't a product you install, an Azure certification or a one-click setup. It is a set of decisions, checklists and reference architectures on Microsoft Learn. Microsoft writes it for decision makers: business leaders, technology leaders, platform teams and security and governance teams.

## What are the seven phases of the Microsoft Cloud Adoption Framework?

Each phase answers one key decision. Microsoft Learn lists them in this order.

| Phase | Key decision (Microsoft Learn) | What you should have at the end |
|---|---|---|
| 1. Strategy | What should our Azure adoption look like? | Motivations, mission and measurable objectives |
| 2. Plan | How will we prepare for Azure adoption? | Operating model, owners and a strategy per workload |
| 3. Ready | How will we build our Azure landing zone? | Platform landing zone and workload landing zones |
| 4. Adopt | How will we migrate, modernize and build workloads? | Workloads running in Azure |
| 5. Govern | How will we control our Azure environment? | Governance team, policies and compliance monitoring |
| 6. Secure | How will we protect our Azure environment? | Security posture based on Zero Trust |
| 7. Manage | How will we operate and optimize Azure over time? | Named owners and documented operations |

The last column is my summary of the phase guidance, not Microsoft wording. Older material and many videos still list a separate Organize methodology. The current overview has seven phases and no Organize phase. The [CAF entity page](https://www.m365.fm/entity/cloud-adoption-framework/) collects related content.

## What happens in the Strategy and Plan phases?

Strategy defines why you adopt Azure, and Plan turns that reason into owners and a list of workloads. Neither phase touches the Azure portal.

The Strategy phase has four steps: define motivations, mission and objectives; define your strategy team; prepare the organization; and inform your strategy with cost efficiency, resiliency, security and sustainability. Microsoft calls strategy a recurring input, not a one-time document.

The Plan phase asks you to choose a cloud operating model. Microsoft describes three:

- **Centralized:** fits startups and highly regulated industries, but becomes a bottleneck at scale.
- **Shared management:** fits mid-size and enterprise estates, but needs clear responsibilities.
- **Decentralized:** fits innovation programs, with weaker standardization and higher security risk.

Plan also says to establish the governance team before you deploy workloads. My rule of thumb: if you can't name the objective in one sentence with a number, such as "move these 10 servers before their hardware support ends", Strategy isn't done.

## Which migration strategy fits each workload?

CAF asks you to pick one strategy per workload, based on its business driver. Microsoft's guidance on selecting a migration strategy names eight.

| Strategy | What it means | Typical trigger |
|---|---|---|
| Retire | Decommission the workload | No remaining business value |
| Rehost | Move to Azure with minimal changes | Stable workload, short-term goals, team new to Azure |
| Replatform | Modern hosting with minimal code changes | Want PaaS to cut OS and maintenance work |
| Refactor | Improve code structure, no new features | High maintenance cost, technical debt |
| Rearchitect | Redesign the architecture | Components need to scale independently |
| Replace | Use a commercial SaaS product | Outdated legacy system, high operating costs |
| Rebuild | Redevelop with cloud-native services | New cloud-native solution needed to meet requirements |
| Retain | Keep it where it is | Stable, compliant, no driver to move |

Retain and Retire are valid answers. Cloud adoption doesn't mean moving everything.

## What happens in the Ready phase (Azure landing zone)?

Ready builds the Azure landing zone before workloads arrive. Microsoft separates a platform landing zone, which holds the management group hierarchy and centralized resources such as networking, security monitoring and identity services, from workload landing zones, where teams deploy and run their workloads. Most organizations should have only one platform landing zone per Microsoft Entra tenant.

Microsoft also says to centralize resources only where there is a clear governance, operational or economic benefit. That answers a common fear of the large reference diagram: you don't need every box on day one.

## What happens in the Adopt phase, and which workload goes first?

Move a simple, low-risk workload first. Microsoft's migration planning guidance recommends internal tools, development environments or low-usage applications with few integration points, and nonproduction before production.

It also suggests adding one or two representative complex workloads, for example a multi-tier or database-dependent system, to early waves so problems surface before mission-critical moves. Group workloads into waves by dependencies such as shared databases, APIs and authentication services, and define a rollback plan before you execute.

My recommendation: don't start with the oldest, least documented system just because it feels urgent. A deadline such as a hardware refresh cycle can force an early move, and Microsoft says those cases need more safeguards and extended testing.

## What do the Govern, Secure and Manage phases cover?

Govern, Secure and Manage apply to every workload from the first one, so they can't wait until migration is done. Microsoft describes governance as "not a one-time project, but a continuous process" and says security spans strategy, planning, readiness, adoption, governance and operations.

- **Govern:** build a governance team, assess cloud risks, document and enforce policies, and monitor compliance.
- **Secure:** modernize your security posture along the Zero Trust adoption framework and track secure score in Microsoft Defender for Cloud.
- **Manage:** split each responsibility (compliance, security, resource management, deployment, development, monitoring, cost, reliability, performance) between the central platform team and workload teams, and give every responsibility an owner.

A simple test: an alert without a named owner is noise. If the answer to "who restores this database at 2 a.m.?" is "someone in IT", the Manage phase isn't finished.

## What is the difference between CAF and the Well-Architected Framework?

CAF governs the organization's path into Azure and the shared platform. The Well-Architected Framework (WAF) improves the design of a single workload across five pillars. Use CAF to build and run the platform, and WAF to review each application on it. The full comparison is in [Azure CAF vs WAF](https://www.m365.fm/community/u/mirko-p/blog/azure-caf-vs-waf-cloud-adoption-vs-well-architected/), and the pillars are explained in [What is the Azure Well-Architected Framework?](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/).

## How to start with the Cloud Adoption Framework

You don't need to read every page of CAF before you act. Here is a practical first pass, based on the phase guidance above:

1. Write one measurable objective for your Azure adoption (Strategy).
2. Choose an operating model and set up the governance team before the first deployment (Plan).
3. Assign a migration strategy to each workload, including Retain and Retire (Plan).
4. Build one platform landing zone and only the central resources your first workloads need (Ready).
5. Move a simple, nonproduction workload first, with a rollback plan (Adopt).
6. Name an owner for every operations, cost and security responsibility (Govern, Secure, Manage).

## Common Cloud Adoption Framework mistakes

- **Treating CAF as a document to finish.** Strategy and governance are recurring work.
- **Building the full enterprise landing zone for a small estate.** Build what current workloads need, then extend.
- **Handing over the landing zone and walking away.** Platform and application teams should solve the first policy, network and permission conflicts together and feed the fix back into the platform.
- **Too many rules.** Rules that block normal work push teams to find ways around the official path.

## Sources

- [Microsoft Learn: What is the Cloud Adoption Framework?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/overview)
- [Microsoft Learn: CAF Strategy](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/strategy/)
- [Microsoft Learn: CAF Plan](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/)
- [Microsoft Learn: Select your cloud migration strategies](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy)
- [Microsoft Learn: What is an Azure landing zone?](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/)
- [Microsoft Learn: Plan your migration](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migrate/)
- [Microsoft Learn: CAF Govern](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/)
- [Microsoft Learn: CAF Secure](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/secure/)
- [Microsoft Learn: CAF Manage](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/manage/)
