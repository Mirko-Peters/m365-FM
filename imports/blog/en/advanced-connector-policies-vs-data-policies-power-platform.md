---
title: "Advanced Connector Policies vs Data Policies in Power Platform"
summary: "Advanced connector policies allow only the connectors you list; data policies (DLP) sort them into groups. See the differences, when to use which, and setup."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [advanced-connector-policies, dlp, power-platform, managed-environments, power-platform-environment, copilot-studio]
video: K7ayOEAS5QI
video_title: "Microsoft 365 Architecture: Stop Building Apps, Start Engineering Control Planes"
video_date: 2026-12-05
keypoints:
  - "Advanced connector policies use a strict allowlist: every certified connector you don't allow is blocked, including connectors Microsoft adds later."
  - "Classic data policies sort connectors into Business, Non-Business and Blocked groups. Advanced connector policies have no data groups."
  - "In mixed mode, the default, advanced connector policies and classic data policies both apply and the most restrictive result wins."
  - "Advanced connector policies don't support custom connectors or HTTP connectors yet, so these still need classic data policies."
  - "Blocking nonblockable connectors such as SharePoint or Teams through an advanced connector policy requires a managed environment."
  - "Removing an environment from a group doesn't remove its advanced connector policy. The last known configuration stays in force."
faq:
  - q: "Do advanced connector policies require Managed Environments?"
    a: "Not for a policy on a single environment. Microsoft says single environment mode works on managed and non-managed environments. You need a managed environment to block connectors that classic data policies can't block, and environment groups can only contain managed environments."
  - q: "Can advanced connector policies block single connector actions?"
    a: "Yes. You can allow a connector with only selected actions. The policy then also blocks any internal actions you didn't allow. Makers don't see these actions, but visible features may depend on them. Test restricted connectors in a pilot environment first."
  - q: "Can I block an MCP server with an advanced connector policy?"
    a: "Yes. MCP servers appear next to other connectors in the policy, and you can block an entire server. Microsoft says granular control over the individual tools inside an MCP server isn't available yet."
  - q: "How do I turn off an advanced connector policy?"
    a: "Select Remove rule on the policy. If the policy came from an environment group, removing it there isn't enough, because each environment keeps the last applied configuration. Remove it on every affected environment, or use the Power Platform API to do it at scale."
  - q: "What happens to my classic data policies in ACP-only mode?"
    a: "They are ignored for that environment or group, but not deleted. If you turn ACP-only mode off, they apply again, so you can switch back as long as you keep them. Microsoft still labels this mode as preview."
---

Advanced connector policies (ACP) are a Power Platform control that allows only the certified connectors and actions you list and blocks all other certified connectors. Classic data policies, often called DLP policies, instead sort connectors into Business, Non-Business and Blocked groups. ACP is the stricter model, but it doesn't cover custom or HTTP connectors yet, so I expect most tenants to need both.

## What is the difference between advanced connector policies and data policies?

Advanced connector policies decide whether a connector may be used at all. Data policies also decide which connectors may be used together in one app or flow.

| Question | Advanced connector policies | Classic data policies |
|---|---|---|
| Model | Allowlist, all other certified connectors blocked | Business, Non-Business, Blocked |
| New connectors | Blocked automatically | Go to the default group, initially Non-Business |
| Keep two allowed connectors apart | No, there are no data groups | Yes, through different groups |
| Block SharePoint, Teams or Dataverse | Yes, in managed environments | No, only Business or Non-Business |
| Custom connectors | Not yet supported | By name or host URL pattern |
| HTTP connectors | Not yet supported | Classify, block or filter endpoints |
| MCP servers | Allow or block the whole server | Only indirectly, by blocking the connector behind it |
| Policies per environment | One effective policy | Several, evaluated together |

Suppose you allow SharePoint and a third-party file storage connector. A classic policy can put them in different groups, so no flow can use both. An allowlist can't express that. Microsoft advises staying in mixed mode wherever you rely on data groups.

## Should you use advanced connector policies or data policies?

Use both for now. My recommendation:

- **Advanced connector policies** for managed environments where you need a true allowlist or must block connectors such as Teams or SharePoint.
- **Data policies** for custom connectors, HTTP connectors and keeping allowed connectors apart.

## Are advanced connector policies generally available?

Yes. Microsoft announced general availability on June 4, 2026, after about a year in public preview. Two limits remain.

**Design-time enforcement rolls out per portal.** Microsoft Learn ties general availability for each workload to this step, in the order Power Automate, Copilot Studio, Power Apps. Until a portal has it, ACP is enforced only at runtime, so a maker can build something that fails when it runs. Microsoft gives no dates, so test each workload in your own tenant.

**ACP-only mode is still a preview.** Microsoft's list of environment group rules labels **Advanced connector policies only** as preview. The related settings for agent access channels and agent authentication are marked preview too.

## Which connectors do advanced connector policies cover?

Advanced connector policies cover certified connectors, both Microsoft's and certified third-party ones, plus MCP servers. Three areas stay outside:

- **Custom connectors.** Support is planned as a separate rule type. Until then, use [data policies for custom connectors and HTTP actions](https://www.m365.fm/community/u/mirko-p/blog/power-platform-data-policies-custom-connectors-http-actions/).
- **HTTP connectors.** Support is also planned. Endpoint filtering, itself a preview feature, exists only in classic data policies.
- **Virtual connectors.** These represent features such as Copilot Studio channels. ACP won't support them. Some Copilot Studio controls move to dedicated agent settings, and desktop flow connectors are becoming certified connectors. Virtual connectors without a replacement stay in data policies.

## How do advanced connector policies and data policies work together?

In mixed mode, both are evaluated and the most restrictive setting wins. In ACP-only mode, a preview, classic data policies are ignored for that scope.

In my view, that is the biggest migration trap. Your rules for custom connectors, HTTP and endpoints live in the classic policies, so they stop applying if you switch too early. My rule of thumb: stay in mixed mode until ACP supports custom and HTTP connectors.

## How do you set up an advanced connector policy?

You configure the policy on one environment or on an environment group. Start with one pilot environment, because every certified connector you leave out is blocked.

**For a single environment:**

1. In the Power Platform admin center, select **Security** > **Data and privacy** > **Advanced connector policies**.
2. Add the connectors you want to allow. Restrict actions where needed.
3. Select **Save**, then check that **Status** shows **Applied**.

**For an environment group:**

1. Select **Manage** > **Environment groups**, open the group and select the **Rules** tab.
2. Select **Advanced connector policies**. Nonblockable connectors, the ones classic data policies can't block, are preloaded as allowed.
3. Use **Add connectors** and **Remove connector** to build the list, then select **Save**.
4. Select **Publish rules**. Saving alone doesn't enforce the policy.

A published group rule takes precedence over the environment's own setting, which becomes read-only. Environment groups accept only managed environments, so read [what changes when you enable Managed Environments](https://www.m365.fm/community/u/mirko-p/blog/enable-managed-environments-power-platform-what-changes/) before you plan around them.

## How do you migrate from data policies to advanced connector policies?

Migrate in waves and keep the old policies until the end. Microsoft's sequence, condensed:

1. **Inventory.** Record groups, action rules, endpoint filters and custom connector rules for each policy. `Get-DlpPolicy` exports them, but PowerShell shows only explicitly classified connectors. Use the admin center to see the rest.
2. **Map.** Certified connectors in Business or Non-Business go on the allowlist. Blocked ones are left out.
3. **Pilot in mixed mode.** Don't change the data policies yet.
4. **Test.** Run existing flows, apps and agents, then add a connector that isn't allowed and confirm the violation. If a flow stops, [find the policy behind the violation](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/).
5. **Decide on ACP-only.** Turn on **Advanced connector policies only** where nothing depends on data groups, custom or HTTP connector rules, endpoint filtering or unsupported virtual connectors. Set up the dedicated agent settings first, and remember that this mode is still a preview.
6. **Expand, then retire.** Remove a data policy only when every environment it covers runs in ACP-only mode.

## How should you plan allowlists across environments?

Use one environment group per risk zone, each with its own allowlist. The zones below are my recommendation, not a Microsoft standard. If your environments aren't sorted yet, start with the [Power Platform environment strategy](https://www.m365.fm/community/u/mirko-p/blog/power-platform-environment-strategy-default-environment-routing-isolation/).

| Zone | Purpose | Allowlist | Mode |
|---|---|---|---|
| Green | Learning and personal productivity | Core Microsoft 365 connectors | Mixed, custom connectors and HTTP blocked |
| Yellow | Team and department solutions | Green plus reviewed business connectors | Mixed, approved host patterns only |
| Red | Regulated or critical processes | Only what each solution needs, by action | Mixed, or ACP-only if nothing depends on data policies |

An environment can belong to only one group, and the group rule locks the local setting. For an exception, move the environment to another zone or change the whole group's allowlist.

## Sources

- [Advanced connector policies (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/advanced-connector-policies)
- [Connector classification (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification)
- [Combined effect of multiple data policies (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/dlp-combined-effect-multiple-policies)
- [Connector endpoint filtering, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/connector-endpoint-filtering)
- [Environment groups (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/environment-groups)
- [Rules for environment groups (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/environment-groups-rules)
- [Configure data policies for agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)
- [Advanced connector policies are generally available (Microsoft Power Platform Blog)](https://www.microsoft.com/en-us/power-platform/blog/2026/06/04/advanced-connector-policies-are-generally-available/)
