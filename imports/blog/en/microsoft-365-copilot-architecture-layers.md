---
title: "Microsoft 365 Copilot Architecture: The Layers Behind the Prompt"
summary: "Microsoft 365 Copilot architecture combines LLMs, Microsoft Graph grounding, the semantic index, permissions and Purview. See which layer to fix first."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [copilot, copilot-grounding, semantic-index, copilot-connectors, purview, copilot-studio]
video: jhGmUFD5lQs
video_title: "Beyond Prompting   The Copilot Coworker Architecture Microsoft Isn't Talking About"
video_date: 2026-10-20
keypoints:
  - "Microsoft 365 Copilot combines large language models with grounding in organizational data through Microsoft Graph and Work IQ, and in web data."
  - "Copilot only surfaces organizational data to which the individual user has at least view permissions, using the same access controls as other Microsoft 365 services."
  - "The semantic index is generated from content in Microsoft Graph and can't be disabled. Excluding a SharePoint site from search also excludes it from the tenant-level semantic index."
  - "Copilot connectors come in two types: synced connectors index external data into Microsoft 365, federated connectors fetch it live through the Model Context Protocol."
  - "When content is encrypted by Microsoft Purview Information Protection, Copilot honors the usage rights granted to the user."
  - "Prompts, responses and data accessed through Microsoft Graph aren't used to train foundation LLMs, according to Microsoft."
faq:
  - q: "Does Microsoft 365 Copilot copy my data into the language model?"
    a: "No. Copilot retrieves content through Microsoft Graph at the time of the request and combines it with the prompt. Microsoft states that prompts, responses and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those Copilot uses."
  - q: "Can I switch off the semantic index for Copilot?"
    a: "No. Microsoft describes semantic indexing as an improvement to Microsoft 365 Search that can't be disabled. You can exclude individual SharePoint sites by setting Allow this site to appear in search results to No, which removes the site from both Microsoft Search and the tenant-level semantic index."
  - q: "Does Copilot Chat without a Microsoft 365 Copilot license use the same architecture?"
    a: "Only partly. Users with Copilot Chat but no Microsoft 365 Copilot license can't use organizational data via Microsoft Graph in chat. They can paste content, upload or select a file, work with open content in Teams and Outlook, or use a pay-as-you-go agent that has access to organizational content."
  - q: "Where are Copilot prompts processed for EU customers?"
    a: "For EU customers, Microsoft lists Copilot as an EU Data Boundary service: EU traffic stays within the EU Data Boundary. Worldwide traffic can be sent to the EU and other countries or regions for LLM processing, and calls can go to other regions with available capacity during high utilization."
  - q: "Do Copilot connectors respect permissions from the source system?"
    a: "Yes. Each indexed item carries an access control list, and Search and Copilot only show items to users who have access in the source system. Federated connectors authenticate the user with OAuth 2.0 and respect source permissions too."
---

Microsoft 365 Copilot architecture is the stack that turns a prompt into a grounded answer: large language models, grounding in your organizational data through Microsoft Graph and the semantic index, the user's permissions, Purview protection, and extensions such as Copilot connectors and agents. The prompt is the smallest part. Most bad answers come from the layers underneath it.

## What are the layers of Microsoft 365 Copilot architecture?

Microsoft 365 Copilot has five layers that matter for answer quality: the app surface, the identity and permission layer, the grounding layer, the protection layer and the extension layer. The language model itself sits underneath all of them. Microsoft describes the core as LLMs plus grounding in web and organizational data through Microsoft Graph and Work IQ, with access scoped by user permissions.

| Layer | What it does | Where you control it | Typical symptom when it is broken |
|---|---|---|---|
| App surface | Word, Excel, PowerPoint, Outlook, Teams, the Microsoft 365 Copilot app | Licensing and app settings | Copilot missing or limited in an app |
| Identity and permissions | Decides what the user may see | Microsoft Entra ID, SharePoint and Teams permissions | Copilot surfaces files the user should not see |
| Grounding (Graph, semantic index) | Finds relevant content for the prompt | Site search settings, information architecture, lifecycle | Old or conflicting versions in answers |
| Protection | Applies encryption and usage rights | Microsoft Purview sensitivity labels | Labeled files missing from answers, or exposed |
| Extensions | Brings in external data and custom logic | Copilot connectors, Copilot Studio agents | "I can't find information on that" for CRM or ticket data |

My rule of thumb: when Copilot gives a wrong answer, check the permissions, grounding and protection rows before anyone rewrites a prompt. The extensions row only matters when the answer needs data from outside Microsoft 365.

## How does Microsoft 365 Copilot work behind a prompt?

Microsoft describes the flow in four steps:

1. Copilot receives a prompt from the user in an app such as Word or PowerPoint.
2. Copilot processes the prompt to make it more specific. It can add text from input files or content it finds through Microsoft Graph, limited to data the user already has access to, and then sends the prompt to the LLM. By default, a real-time router picks the underlying model based on the prompt.
3. Copilot post-processes the LLM response. This includes further grounding calls to Microsoft Graph, responsible AI checks such as content classifiers, security, compliance and privacy checks, and command generation.
4. Copilot returns the response to the app, where the user reviews it.

Classifiers also analyze inputs and help block high-risk prompts before model execution, though not in all Copilot scenarios. Communication between your tenant and Copilot components is encrypted, and data stays within the Microsoft 365 service boundary under existing security, compliance and privacy policies.

### What is the semantic index in Copilot?

The semantic index is generated from content in Microsoft Graph and helps Copilot produce contextually relevant responses. The tenant-level index is organization-wide, built from text-based SharePoint Online files, and only surfaced to users who already have access. At user level, the user's own mailbox is supported, and Microsoft says it will add a personalized index of each user's working set over time.

Planning facts:

- Supported file types include Word, PowerPoint, PDF, SharePoint pages and OneNote. Files up to 512 MB are supported for PDF, PPTX and DOCX.
- Archived SharePoint data is not supported. Shared and archived mailboxes are not supported at user level.
- Semantic indexing can't be disabled, and indexing doesn't change permissions.

This is why stale content hurts: if an outdated strategy document still sits in an active, searchable site, it is in the index, and Copilot can cite it. For the cleanup side, see [Copilot outdated information: why it happens and how to fix it](https://www.m365.fm/community/u/mirko-p/blog/copilot-outdated-information-fix/).

## Which permissions does Microsoft 365 Copilot use?

Copilot uses the signed-in user's existing permissions and only surfaces organizational data to which that user has at least view permissions. It has no access model of its own. The semantic index honors the same identity-based boundary.

Copilot doesn't create oversharing; it makes existing oversharing easy to find. A broadly shared link or a user who kept access from an old role is a Copilot problem the day the license is assigned. My recommendation: review [what Copilot can access in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/) before the rollout, not after the first incident.

### How do Purview sensitivity labels affect Copilot?

When content is encrypted by Microsoft Purview Information Protection, through [sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/) or IRM, Copilot honors the usage rights granted to the user. For content accessed through agents, encryption can exclude programmatic access, which stops the agent from reading it.

Labels are a precision tool. Labeling everything with strict encryption makes content invisible to Copilot and agents. Labeling nothing leaves permissions as the only guardrail.

## How do Copilot connectors and agents extend the architecture?

Copilot connectors bring data from outside Microsoft 365 into Copilot, and Copilot Studio lets you build agents that combine instructions, knowledge sources and actions. Both extend grounding without changing the permission model.

| Connector type | Data | Access model | Good fit |
|---|---|---|---|
| Synced, tenant configuration | Indexed into Microsoft 365 | Organization-level, admin configures | Broad indexing, custom connectors |
| Synced, self-serve | Indexed into Microsoft 365 | User-level, users authenticate | Personally relevant content |
| Federated | Fetched live through MCP | User-level, users authenticate | Sensitive, dynamic or live sources |

Microsoft lists sources such as Salesforce, ServiceNow, Jira, Confluence, SAP and SQL or Oracle databases. Each indexed item carries an access control list, so users only see items they can access in the source system. In the semantic index, Copilot connector data is supported at tenant level. More detail: [Microsoft Graph connectors explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-connectors-explained/).

Copilot Studio is the low-code tool to create agents and connect them to other data sources. A repeatable process belongs here, such as a weekly status brief that always reads the same approved library. My recommendation: build one agent for one frequent workflow, with a short list of named knowledge sources, and measure how often its output needs correction.

## How do you limit what Copilot can find without changing permissions?

Restricted Content Discovery is a site-level SharePoint setting that keeps a site's content out of organization-wide search and Copilot responses without changing site permissions. It requires a Microsoft Copilot license and SharePoint Advanced Management, and SharePoint administrators set it with `Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true`.

Microsoft positions it as a temporary governance control and warns against overuse. It applies to SharePoint sites, not OneDrive, and for sites with more than 500,000 items the change can take more than a week to apply. The site search setting is the blunter alternative: it removes the site from both Microsoft Search and the semantic index. More on the [Restricted Content Discovery entity page](https://www.m365.fm/entity/restricted-content-discovery/).

My rule of thumb: use Restricted Content Discovery to buy time while you fix permissions on overshared sites, then remove it once the site is clean.

## Sources

- [Microsoft 365 Copilot architecture and how it works](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-architecture)
- [Data, privacy and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Microsoft 365 Copilot transparency note](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-transparency-note)
- [Examine the Microsoft 365 Copilot logical architecture](https://learn.microsoft.com/en-us/training/modules/examine-microsoft-365-copilot-design/2-examine-logical-architecture)
- [Semantic indexing for Microsoft Copilot](https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot)
- [Copilot connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview)
- [Restrict discovery of SharePoint sites and content](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery)
