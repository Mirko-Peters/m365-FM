---
title: "Automate Fabric Governance Audits With Copilot: What Works"
summary: "Automate Fabric governance audits by collecting metadata with the scanner APIs and the OneLake catalog, then let a Copilot agent explain gaps. Setup and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [fabric, data-governance, fabric-data-agents, copilot-studio, gpt-5, sensitivity-labels]
video: Ru0sNWGMJJA
video_title: "Automate Microsoft Fabric Governance with GPT-5 & Copilot"
video_date: 2026-10-26
keypoints:
  - "A language model does not read your Fabric tenant on its own. Audit automation starts with metadata collection through the scanner APIs or the OneLake catalog Govern section."
  - "The scanner APIs return item name, owner, sensitivity label, tags and endorsement, and with full metadata scanning also tables, columns, measures and DAX for semantic models."
  - "PostWorkspaceInfo accepts 1 to 100 workspace IDs per call, allows 500 requests per hour and 16 simultaneous requests."
  - "The Govern estate view in the OneLake catalog refreshes once a day, so changes can take a day to show up in its insights."
  - "Microsoft is retiring Purview Unified Catalog and classic Purview data governance in favor of Fabric. Existing accounts stay in maintenance mode through November 12, 2027."
  - "A Fabric data agent is read-only, uses the asking user's permissions and caps answers at 25 rows and 25 columns."
  - "In Copilot Studio, the default model is GPT Chat Latest, which Microsoft keeps up to date. GPT-5 Chat, GPT-5 Reasoning and GPT-5 Auto were scheduled to retire on November 12, 2026."
faq:
  - q: "Can Microsoft 365 Copilot audit my Fabric tenant without any setup?"
    a: "No. Copilot only answers from data it can reach with your permissions. Tenant-wide metadata comes from the admin scanner APIs or the Govern section of the OneLake catalog, and both need a Fabric administrator or an approved service principal."
  - q: "Should I still register my Fabric tenant in the Purview Data Map?"
    a: "Not for new governance projects. Microsoft says Purview Unified Catalog and classic Purview data governance are being retired, new accounts can no longer be created, and data governance is moving into Microsoft Fabric. Sensitivity labels from Microsoft Purview still apply to Fabric items."
  - q: "Can a Fabric data agent query the Govern estate report directly?"
    a: "No. Microsoft states that the estate semantic model behind Govern is read-only and can't be used with Fabric data agents. Land scanner results as lakehouse tables instead and point the data agent at those tables."
  - q: "Which Copilot Studio model should I pick for audit questions?"
    a: "For production agents, a generally available model such as the default GPT Chat Latest. GPT-5 Reasoning and GPT-5 Auto were preview models scheduled to retire on November 12, 2026, and Microsoft doesn't recommend preview models for production. The quality of the metadata matters far more than the model."
  - q: "How often should the audit run?"
    a: "My rule of thumb: an incremental scan every day and a full scan after major changes. The incremental call returns workspaces modified since a given time, which must be within the last 30 days, so a monthly job is the absolute minimum."
---

To automate Fabric governance audits, you first collect tenant metadata with the admin scanner APIs or the OneLake catalog Govern section, store it as tables, and only then let a Copilot agent reason over it. The model explains gaps such as unlabeled sensitive items. It cannot see your tenant until you give it that data.

That is the part most demos skip. A GPT-5 class model is good at correlating names like `CustID` and `customer_key`, but it has nothing to correlate until a pipeline delivers the inventory. Below you'll find the documented setup, the checks it supports and its limits.

## What does it take to automate Fabric governance audits?

Three layers: a collector, a store and a reasoning layer. Each has a different job and a different owner.

| Layer | Tool | What it does | Main limit |
|---|---|---|---|
| Collect | Scanner APIs (`GetModifiedWorkspaces`, `PostWorkspaceInfo`, `GetScanStatus`, `GetScanResult`) | Returns item, owner, label, tag, endorsement and lineage metadata | 100 workspaces per call, 500 requests per hour |
| Collect (no code) | OneLake catalog, Govern section | Governance insights and recommended actions | Estate view refreshes once a day |
| Store | Lakehouse tables | Keeps scan history for comparisons | You build and maintain the job |
| Reason | Fabric data agent, Copilot Studio agent | Answers audit questions in plain language | Read-only, 25 rows and 25 columns per answer |

My rule of thumb: automate collection with code, automate the questions with AI. Never the other way around.

## How do the Fabric scanner APIs collect governance metadata?

The scanner APIs are admin REST APIs that return metadata for every workspace you scan. Microsoft lists item name, owner, sensitivity label, applied tags and endorsement status for all items. For Power BI semantic models they also return tables, columns, measures, DAX expressions and mashup queries.

The documented flow:

1. Call `workspaces/modified` without `modifiedSince` to get all workspace IDs. Use `excludePersonalWorkspaces` to skip My workspaces.
2. Split the IDs into chunks of at most 100 and start a scan per chunk with `workspaces/getInfo`.
3. Poll `workspaces/scanStatus/{scan_id}` every 30 to 60 seconds until it shows `Succeeded`.
4. Read `workspaces/scanResult/{scan_id}` and write the JSON to lakehouse tables.
5. Next time, pass `modifiedSince` with the start time of your last scan. It must be within the last 30 days.

`getInfo` takes optional switches: `lineage`, `datasourceDetails`, `datasetSchema`, `datasetExpressions` and `getArtifactUsers`. Schema and expressions only return data when a Fabric admin turns on **Enhance admin APIs responses with detailed metadata** and **Enhance admin APIs responses with DAX and mashup expressions**. Microsoft caps `getInfo` at 500 requests per hour and 16 simultaneous requests. For semantic models larger than 1 GB in shared workspaces, subartifact metadata isn't returned.

The caller must be a Fabric administrator or a service principal. An app that signs in as a service principal must not have any admin-consent-required Power BI permissions set on it. This is a common reason for failed first runs.

## Which checks can an automated Fabric governance audit cover?

Every audit check maps to a field in the scan result or a `getInfo` switch. If the data isn't in the scan, the agent can't check it.

| Audit check | Scanner data it uses |
|---|---|
| Sensitivity label coverage | Sensitivity label per item |
| Ownership | Item owner |
| Endorsement (promoted, certified) | Endorsement status |
| Tagging | Applied tags |
| Upstream dependencies | `lineage` and `datasourceDetails` switches |
| Item users | `getArtifactUsers` switch |
| Semantic model contents | `datasetSchema` and `datasetExpressions`, only with the two admin settings on |

Start with label coverage, owners and endorsement. They don't depend on the two detailed-metadata settings, so they work on the first run.

## What does the OneLake catalog Govern section already automate?

Govern gives Fabric administrators a tenant-wide view with **Governance Insights** and **Recommended Actions** cards, without writing code. Its **View more** report has tabs for managing the data estate, for protection (sensitivity labels and DLP) and for discovery and reuse. Data owners get a **My items** view with label coverage and curation state for their own items.

Know the limits before you build on it. The estate view refreshes once a day, subitems such as tables aren't included, guest users and cross-tenant scenarios aren't supported, and Govern isn't available with Private Link. Viewers of the estate report need a Power BI Pro license unless the Admin monitoring workspace sits on a capacity. A deeper walkthrough is in [OneLake catalog: find and govern data in Fabric](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/).

My recommendation: use Govern as the weekly dashboard for people, and the scanner APIs for anything a machine has to check.

## Where does Purview fit after the data governance retirement?

Microsoft states that Purview Unified Catalog and classic Purview data governance are being retired, with data governance consolidating in Microsoft Fabric. New accounts can't be created, and existing ones stay in maintenance mode through November 12, 2027. Older audit designs that scan Fabric into the Purview Data Map should be treated as legacy.

Sensitivity labels are a different matter. They still come from Microsoft Purview Information Protection, and the scanner APIs return the label on each Fabric item. Label coverage remains a core audit check.

## How do you let Copilot answer audit questions?

Point a [Fabric data agent](https://www.m365.fm/entity/fabric-data-agents/) at the lakehouse tables that hold your scan results. A data agent supports up to five sources, generates only read queries and uses the asking user's identity, so row-level and column-level security still apply. It can be connected to Copilot Studio and Microsoft 365 Copilot; see [connect Microsoft 365 Copilot to a Fabric data agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/).

You can't point it at the Govern estate semantic model, because Microsoft says that model can't be used with data agents. Answers are capped at 25 rows and 25 columns, so ask for counts and short lists, not full inventories. Setup steps are in [Fabric data agents: what they are and how to set one up](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-agents-what-they-are-and-how-to-set-one-up/).

Questions that work well:

- Which lakehouses and semantic models have no sensitivity label?
- Which certified semantic models depend on an uncertified dataflow?
- Which workspaces changed since last Monday and lost endorsement?

## Which model should the audit agent use?

In Copilot Studio, the primary model powers generative orchestration and is chosen on the agent's **Overview** page. As of December 2026, the default is GPT Chat Latest, a generally available alias that Microsoft moves to the current underlying model. GPT-5.5 Chat was scheduled to retire on October 31, 2026, and GPT-5 Chat, GPT-5 Reasoning and GPT-5 Auto on November 12, 2026, with a short extension for GPT-5 Chat in some EU/EFTA environments. Microsoft doesn't recommend preview or experimental models for production. A Fabric data agent's own model can't be changed.

My recommendation: stay on a generally available model and spend the effort on clean table and column descriptions in the lakehouse. Better metadata improves answers more than a model switch.

## How do you run the audit on a schedule?

Run the scanner job as a scheduled Fabric notebook or pipeline: an incremental scan daily and a full scan after large reorganizations. A Copilot Studio agent with a recurrence trigger can then post a short summary to the governance team. See [autonomous agents with triggers in Copilot Studio](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/) for the trigger setup.

Keep a human check. Verify any finding that leads to a change against the lineage view or the scan JSON before you act. Lineage view doesn't show downstream items in other workspaces, so use impact analysis for cross-workspace effects.

## Sources

- https://learn.microsoft.com/en-us/fabric/governance/metadata-scanning-overview
- https://learn.microsoft.com/en-us/fabric/governance/metadata-scanning-run
- https://learn.microsoft.com/en-us/fabric/admin/metadata-scanning-setup
- https://learn.microsoft.com/en-us/rest/api/power-bi/admin/workspace-info-post-workspace-info
- https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-govern
- https://learn.microsoft.com/en-us/purview/register-scan-fabric-tenant
- https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-select-agent-model
- https://learn.microsoft.com/en-us/fabric/governance/lineage
