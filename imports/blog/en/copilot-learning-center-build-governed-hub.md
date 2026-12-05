---
title: "Copilot Learning Center: How to Build a Governed Hub"
summary: "A Copilot learning center is a governed SharePoint hub with owned, dated guidance, organizational prompts and policy notes, pinned in Teams for every user."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-adoption, sharepoint-hub-sites, viva-learning, copilot-prompt-gallery, copilot-governance]
video: judxzhunRio
video_title: "How to Build a Governed Microsoft Copilot Learning Center"
video_date: 2026-10-23
keypoints:
  - "A Copilot learning center is a single, owned place for Copilot guidance, approved prompts and usage rules, not a one-time training event."
  - "A SharePoint hub gives associated sites shared navigation, theme and a shared search scope. A site can belong to only one hub."
  - "Organizational prompts are published in the Microsoft 365 admin center under Copilot > Prompts, with up to 1,000 prompts and 4 pinned prompts per tenant."
  - "A Teams Administrator pins an app for everyone by editing the Global (Org-wide default) app setup policy in the Teams admin center. Changes can take a few hours."
  - "Viva Learning can index a SharePoint folder of training files, but it only ingests files permissioned through Microsoft 365 or security groups."
  - "Rule of thumb: every page needs a named owner, a review date and a retire date, or it does not go live."
faq:
  - q: "Do I need Viva Learning to run a Copilot learning center?"
    a: "No. A SharePoint hub pinned in Teams covers the core. Viva Learning adds a search layer across learning content, and it can index a SharePoint folder of your own training files. Ingesting more than 1,000 files, or letting users consume linked objects, requires a Viva Suite or Viva Learning license."
  - q: "Who should own the Copilot learning center?"
    a: "Give each area a named owner and a backup: guidance and role pages to the adoption or change team, the prompt library to the people who hold the AI Administrator or Search Editor role, and policy pages to compliance. A center owned by 'IT' in general is owned by nobody."
  - q: "How do I get rid of the old Copilot decks and wiki pages?"
    a: "Do not delete them in one sweep. Redirect or replace the links with a pointer to the current hub page, add a notice that the old page is not authoritative, and let inactive sites run through an inactive site policy that notifies owners and can set sites to read-only or archive them."
  - q: "Can organizational prompts be shown in several languages?"
    a: "Not automatically. Microsoft states that organizational prompts are not translated, so you create a separate prompt for each language. Plan the prompt titles per language from the start so the prompt lab stays searchable."
  - q: "How quickly do new prompts appear for users?"
    a: "Microsoft says changes to organizational prompts typically take about three hours to appear in the prompt lab. Schedule prompt updates as part of your monthly refresh rather than as last-minute fixes before a training session."
---

A Copilot learning center is a governed SharePoint hub that holds all Copilot guidance, approved prompts and usage rules in one owned, dated place, pinned in Teams for every user. You build it by setting up the hub, publishing organizational prompts, putting data rules on the pages users read, and retiring every unofficial copy.

Why build one: Copilot changes faster than any training deck. People who can't find a current answer open a ticket or write their own guide, and within months search returns five contradicting versions. A learning center turns training from an event into a maintained system.

| Step | Where you do it | Who does it |
|---|---|---|
| 1. Register the hub and associate sites | SharePoint admin center | SharePoint Administrator |
| 2. Publish approved prompts | Microsoft 365 admin center, **Copilot > Prompts** | AI Administrator or Search Editor |
| 3. Pin the hub in Teams | Teams admin center, **Teams apps > Setup policies** | Teams Administrator |
| 4. Put data rules on the pages | Hub pages, based on your Purview retention setup | Compliance owner |
| 5. Retire old copies | SharePoint admin center, **Policies > Site lifecycle management** | SharePoint Administrator |
| 6. Measure and review monthly | SharePoint site usage report, prompt analytics, service desk | Page owners |

## What is a Copilot learning center?

A Copilot learning center is the single authoritative entry point for everything users need to work with Microsoft 365 Copilot: where to start, which Copilot fits a task, what is allowed with which data, and prompts that work.

I split it into three areas:

- **Learn:** role guides, short how-tos, and curated links to Microsoft material such as the Copilot resources on Microsoft Adoption.
- **Do:** the prompt library and a directory of approved agents with owner, purpose and data scope.
- **Govern:** data boundaries, retention notes and approved connectors, written in plain language with examples.

It is not a links page. If a page has no owner and no review date, it is just another source of drift.

## How do you build a Copilot learning center in SharePoint?

Start with a communication site registered as a SharePoint hub, then associate the role or department sites to it. A hub gives associated sites the hub theme and shared navigation, rolls their content up to the hub, and includes them in the hub's search scope.

Microsoft's limits that shape the design:

- An organization can have up to 2,000 hub sites.
- A site can be associated with only one hub.
- Hub navigation supports up to three levels, and Microsoft advises keeping links to hub sites in navigation under 100 for performance.
- Only SharePoint administrators and above can register a hub.

For findability, define a small set of managed metadata terms before you write content: Copilot surface (Word, Outlook, Teams, Copilot Chat), task type, role and data sensitivity. Community search web parts such as [PnP Modern Search](https://www.m365.fm/entity/pnp-modern-search/) can turn those tags into filtered result pages, but the taxonomy matters more than the tool.

If you also run [Viva Learning](https://www.m365.fm/entity/viva-learning/), add a SharePoint folder as a content source. A knowledge admin or Global Administrator who owns the site sets it up under **Admin > Manage Providers > Add Provider**. Content becomes searchable within 24 hours, and Viva Learning only ingests files permissioned through Microsoft 365 groups or security groups.

## How do you publish approved Copilot prompts to all users?

Use organizational prompts. In the Microsoft 365 admin center, expand **Copilot** and select **Prompts**. An AI Administrator or Search Editor can create, import and publish prompts, which then appear in Copilot Chat, Microsoft Edge and Teams, including the prompt lab and autosuggest.

| Limit | Value per Microsoft Learn |
|---|---|
| Published prompts per tenant | Up to 1,000 |
| Pinned (suggested) prompts | Up to 4 |
| Bulk import | UTF-8 CSV, 5 MB, 100 prompts per file |
| Time until changes show | About 3 hours |
| Translation | None, one prompt per language |

The prompt itself lives in Copilot. The learning center page next to it explains why it works: purpose, the parts of the prompt, variations per role, and typical failure modes. The step-by-step setup is in [how to publish organizational prompts in Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/publish-organizational-prompts-microsoft-365-copilot-teams/).

## How do you make the learning center visible in Teams?

Pin it for everyone through Teams app setup policies. A Teams Administrator signs in to the Teams admin center, goes to **Teams apps > Setup policies**, edits **Global (Org-wide default)**, adds the app under **Pinned apps** and saves. Microsoft notes that changes can take a few hours and that admin pins take precedence over user pins.

The SharePoint app in Teams (formerly Viva Connections) is the usual way to bring the intranet into Teams. Setup details are in the [Viva Connections and SharePoint app in Teams guide](https://www.m365.fm/community/u/mirko-p/blog/viva-connections-sharepoint-app-in-teams-setup-guide/).

## How do you govern Copilot guidance so it stays current?

Governance here means three rules: every page has an owner, every page shows when it was last reviewed, and stale content leaves the decision path.

My rule of thumb for freshness labels: reviewed within 30 days is green, 31 to 90 days amber, older than 90 days red. Red pages go back to their owner and drop in navigation until reviewed.

For the sites where old decks and wikis live, use an inactive site policy (SharePoint admin center, **Policies > Site lifecycle management**). It emails owners monthly for three months and can then do nothing, set the site to read-only, or archive it after a read-only period. Run it in simulation mode first.

Put the data rules on the page, not in a PDF. Users should see, before they paste anything, that Copilot prompts and responses can be retained: Microsoft Purview retention policies capture them under the **Microsoft Copilot experiences** location and store them in a hidden mailbox folder that compliance teams can search with eDiscovery. A short "don't do this" example in red is remembered far longer than a policy paragraph.

## How do you measure whether a Copilot learning center works?

Measure whether questions move from tickets to the hub. The SharePoint **Site usage** report (admin center, **Reports > Usage > SharePoint**) shows page views, pages visited and last activity over 7, 30, 90 or 180 days. Combine it with ticket categories and the prompt analytics in the admin center, which show active users and submissions for the last 7, 14 or 28 days.

| Signal | Source | What a good trend looks like |
|---|---|---|
| Ticket topics | Service desk | Fewer "where do I start" and "which Copilot" tickets |
| Hub page views | SharePoint site usage report | Traffic concentrated on start and role pages |
| Prompt use | Organizational prompts analytics | Rising submissions on role prompts |
| Stale pages | Your review dates | Share of red pages shrinking each month |

My recommendation: review these monthly with the page owners and publish a short, dated change log. For broader rollout patterns, see [why Microsoft 365 adoption stalls](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do/).

## Sources

- [Microsoft Learn: Planning your SharePoint hub sites](https://learn.microsoft.com/en-us/sharepoint/planning-hub-sites)
- [Microsoft Learn: Organizational prompts overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/organizational-prompts)
- [Microsoft Learn: Manage app setup policies in Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/teams-app-setup-policies)
- [Microsoft Learn: Add SharePoint as a content source in Viva Learning](https://learn.microsoft.com/en-us/viva/learning/configure-sharepoint-content-source)
- [Microsoft Learn: Inactive site policy](https://learn.microsoft.com/en-us/sharepoint/inactive-site-policy)
- [Microsoft Learn: Retention for Copilot and AI apps](https://learn.microsoft.com/en-us/purview/retention-policies-copilot)
- [Microsoft Learn: SharePoint site usage report](https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/sharepoint-site-usage-ww)
- [Microsoft Adoption: Copilot resources](https://adoption.microsoft.com/en-us/copilot/)
