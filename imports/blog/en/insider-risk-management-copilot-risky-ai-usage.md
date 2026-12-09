---
title: "Insider Risk Management for Copilot: Risky AI Usage Setup"
summary: "Insider Risk Management for Copilot uses the Risky AI usage template to score risky prompts and sensitive responses. Prerequisites, indicators, setup order."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [insider-risk-management, copilot, purview, adaptive-protection, audit-logs, copilot-governance]
video: Zu_qSFKNseY
video_title: "Purview vs Rogue AI How to Keep Copilot, Compliance and Sensitive Microsoft 365 Data Under Contro"
video_date: 2026-10-29
keypoints:
  - "The Risky AI usage template in Purview Insider Risk Management scores prompts and AI responses with sensitive information in Microsoft 365 Copilot, Microsoft Copilot and agents."
  - "Microsoft Learn says the Risky AI usage template detects prompt injection attacks and access to protected materials, and feeds these insights into Microsoft Defender XDR."
  - "The template requires the Microsoft Insider risk extension in Edge or the Microsoft Purview extension in Chrome, plus at least one browsing indicator."
  - "Insider Risk Management depends on the unified audit log; first alerts arrive about 24 hours after the first policy is created."
  - "Users are pseudonymized by default in Insider Risk Management, and global policy indicators are disabled by default."
  - "My rule of thumb: label sensitive content and confirm audit retention before you turn on Risky AI usage, or the alerts lack context."
faq:
  - q: "Does Insider Risk Management block a Copilot prompt?"
    a: "No. Insider Risk Management detects and scores risky activity and creates alerts for review. Blocking comes from DLP, for example the Microsoft 365 Copilot and Copilot Chat policy location, or from Adaptive Protection controls that react to a user's insider risk level."
  - q: "Do I need pay-as-you-go billing to monitor Microsoft 365 Copilot?"
    a: "Not for Microsoft 365 Copilot data. Microsoft Learn states that the Microsoft Copilot experiences indicator needs pay-as-you-go billing only for non-Microsoft 365 AI data, and that Enterprise AI apps and Other AI applications indicators need it. Check the Purview billing models page before you select those groups."
  - q: "Can insider risk analysts see who wrote a risky prompt?"
    a: "Not by default. Users are pseudonymized by default, and role-based access and audit logs protect user-level privacy. Revealing names is a privacy setting you change deliberately, ideally with HR and legal sign-off."
  - q: "What is the difference between Risky AI usage and Risky Agents?"
    a: "Risky AI usage looks at people: their prompts, the responses they receive and browsing to generative AI sites. Risky Agents (preview) looks at agents hosted on Microsoft Copilot Studio and Microsoft Foundry, such as risky prompts, agents generating sensitive responses, agents accessing sensitive or priority SharePoint files and agents accessing risky websites. Microsoft applies this template by default for all organizations."
  - q: "How long does Adaptive Protection take after I connect it?"
    a: "With custom setup, it can take up to 36 hours before insider risk levels and controls take effect. Quick setup can take up to 72 hours to finish all components, and it creates a Data leaks policy rather than a Risky AI usage policy."
---

Insider Risk Management for Copilot means using the Risky AI usage policy template in Microsoft Purview to score risky prompts and AI responses that contain sensitive information. It covers Microsoft 365 Copilot, Microsoft Copilot and agents. It needs the audit log, a browser extension and selected indicators, and it detects and alerts rather than blocks.

Permissions and sensitivity labels decide what Copilot can reach. Audit tells you afterward what happened. Insider Risk Management sits between the two: it watches for patterns that look wrong while people keep working. The setup in short: assign roles, confirm the audit log, deploy the browser extension, select indicators, then create the policy from the Risky AI usage template.

## What does the Risky AI usage template detect?

The Risky AI usage template detects user prompts and AI responses that contain sensitive information, plus browsing to generative AI websites, and turns them into risk scores.

Microsoft Learn describes the risk in two directions. Users can put sensitive information or risky intent into prompts, and AI tools can use sensitive information in their answers. The Purview page for Microsoft 365 Copilot describes the template differently: it detects risky usage that includes prompt injection attacks and access to protected materials, and these insights flow into Microsoft Defender XDR. The policy indicators page, however, lists prompt shields and protected materials under the separate Azure AI Content Safety indicators, which create a Communication Compliance policy. Expect the core Risky AI usage indicators to focus on sensitive information in prompts and responses.

Detections also count toward the user's risk score in [Adaptive Protection](https://www.m365.fm/entity/adaptive-protection/). That link matters, because Adaptive Protection is what turns a score into a control.

| Control | Question it answers | Acts before or after |
|---|---|---|
| Sensitivity labels with encryption | Can Copilot return this content at all? | Before the response |
| DLP for Microsoft 365 Copilot and Copilot Chat | Should Copilot process this prompt or labeled file? | Before the response |
| Audit and eDiscovery | What did the user ask and which files were referenced? | After |
| Insider Risk Management (Risky AI usage) | Does this behavior look risky over time? | Alert, then review |
| Adaptive Protection | Should controls tighten for this user now? | Dynamic, based on risk level |

## What do you need before you create the policy?

You need the right role group, the unified audit log, a browser extension on user devices and at least one browsing indicator.

- **Roles.** Members of the *Insider Risk Management* or *Insider Risk Management Admins* role group configure the solution. Microsoft recommends the roles with the fewest permissions.
- **Audit.** Insider Risk Management uses the Microsoft 365 audit log. Auditing is on by default for Microsoft 365 organizations; confirm it is still on in your tenant. The [Purview Audit guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/) covers search and retention.
- **Browser extension.** The Risky AI usage template requires the Microsoft Insider risk extension in Microsoft Edge or the Microsoft Purview extension in Chrome.
- **Indicators.** At least one browsing indicator must be selected in the policy.
- **Optional.** A Microsoft 365 HR connector adds resignation and termination dates. A Communication Compliance policy adds detection of inappropriate content in messages.

For licensing, Microsoft Learn points to a supported subscription and offers a Microsoft 365 E5 trial for evaluation. Check the Purview service description for your exact plan.

## How do you set up Insider Risk Management for Copilot?

Follow Microsoft's order: permissions, audit, optional analytics, policy prerequisites, settings, then the policy.

1. **Assign permissions** in the Purview portal role groups.
2. **Confirm the audit log is on.** After turning it on, searches work after a couple of hours.
3. **Run analytics (optional).** Analytics evaluates insider risk without any policy; results can take up to 48 hours.
4. **Configure prerequisites (recommended).** Deploy the Edge or Chrome extension and, if wanted, the HR connector and a Communication Compliance policy.
5. **Select indicators.** Go to **Insider Risk Management** > **Settings** > **Policy indicators**. Global indicators are disabled by default. Under **Generative AI apps indicators**, **Microsoft Copilot experiences** and **Enterprise AI apps** offer **Choose apps to monitor**; all apps are selected by default, and clearing apps you don't need cuts noise. Turn on **Risky AI usage indicators** (preview), which cover risky prompts and sensitive AI responses.
6. **Create the policy** from the **Risky AI usage** template, scope users and select at least one browsing indicator.

You can also start from DSPM for AI: its recommendation **Detect risky interactions in AI apps** creates this policy in one click. The [DSPM for AI walkthrough](https://www.m365.fm/community/u/mirko-p/blog/purview-dspm-for-ai-secure-prompts-and-grounding-data/) covers that path.

Expect first alerts about 24 hours after the first policy exists. Indicators you enable on the **Policy indicators** settings page are available to all insider risk policies, and policy indicators only activate after a triggering event for a user.

## Which indicators cost extra?

Microsoft 365 Copilot data does not need pay-as-you-go billing; other AI sources do.

The **Microsoft Copilot experiences** indicator needs pay-as-you-go only for non-Microsoft 365 AI data, such as Copilot in Fabric, Security Copilot or Copilot Studio. **Enterprise AI apps** and **Other AI applications** require pay-as-you-go. For Microsoft Copilot experiences and Enterprise AI apps, deselected apps aren't processed and incur no cost, which reduces both alert noise and charges.

My recommendation: start with Microsoft 365 Copilot only. Add other AI apps once the first alert queue is under control.

## Where does Insider Risk Management fit in a Copilot rollout?

It fits last, after labels and audit, because it needs both to produce useful alerts.

Labels tell Purview which content is sensitive. With encryption, Copilot only returns content when the user has both the VIEW and EXTRACT usage rights. Audit captures prompts, responses and references to accessed files, including their sensitivity labels. Without either, an insider risk alert says "something happened" but not why it matters. The [Copilot privacy controls overview](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/) explains those first layers.

My rule of thumb for week one:

1. Label the highest-risk libraries first: HR, finance, legal.
2. Confirm audit is on and that audit retention and eDiscovery holds match your regulatory timelines.
3. Turn on Risky AI usage for a pilot group with conservative thresholds.
4. Connect Adaptive Protection only after alerts look trustworthy.

## How do Adaptive Protection and DLP act on the alerts?

Adaptive Protection assigns Elevated, Moderate or Minor insider risk levels and applies DLP, Conditional Access (preview) or Data Lifecycle Management (preview) controls to match.

A DLP policy can use the condition *User's insider risk level for Adaptive Protection is*, for example to block Elevated users from sharing sensitive data. Adaptive Protection supports only the Exchange, Teams and devices locations for DLP. The Copilot-specific block itself comes from a DLP policy on the **Microsoft 365 Copilot and Copilot Chat** location.

## Common mistakes with Risky AI usage policies

- **Treating alerts as proof.** Microsoft states that customers must run their own full investigation and not rely only on Insider Risk Management insights.
- **Switching on every AI indicator.** More apps mean more noise and possible pay-as-you-go charges.
- **Skipping the extension.** Without the Edge or Chrome extension, the template's prerequisite is not met.
- **Revealing names too early.** Keep pseudonymization on until HR and legal agree on the process.

For general template choice and trainable classifiers, see [Insider Risk Management basics](https://www.m365.fm/community/u/mirko-p/blog/purview-insider-risk-trainable-classifiers-retention-basics/) and the [Insider Risk Management entity page](https://www.m365.fm/entity/insider-risk-management/).

## Sources

- [Insider Risk Management policy templates](https://learn.microsoft.com/en-us/purview/insider-risk-management-policy-templates)
- [Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat](https://learn.microsoft.com/en-us/purview/ai-m365-copilot)
- [Get started with Insider Risk Management](https://learn.microsoft.com/en-us/purview/insider-risk-management-configure)
- [Insider Risk Management policy indicators](https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-policy-indicators)
- [Adaptive Protection in Insider Risk Management](https://learn.microsoft.com/en-us/purview/insider-risk-management-adaptive-protection)
