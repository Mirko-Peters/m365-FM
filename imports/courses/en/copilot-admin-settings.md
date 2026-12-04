# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Copilot Admin Settings: 2026 Guide (48 characters) |
| Meta description | Where Microsoft 365 Copilot is really managed: the settings page, roles, web search policy, license checks, pay-as-you-go and Frontier. As of Dec 2026. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/` |
| Main keyword | Microsoft 365 Copilot admin settings |
| Search intent | Practical: "Where do I configure Microsoft 365 Copilot for my tenant, which settings live outside the Copilot page, how do I control web search, and how do I avoid wasting Copilot licenses?" Audience: Microsoft 365 admins, AI administrators, license and billing owners |
| Secondary keywords | Copilot settings admin center, AI Administrator role, Allow web search in Copilot policy, Copilot web search Cloud Policy, Copilot license assignment group, Copilot usage report, Get-MgSubscribedSku Copilot, Copilot pay-as-you-go billing policy, Copilot Frontier admin, Copilot in Edge admin, Copilot Teams meetings limited mode |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,544 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot admin settings guide 2026" and "Microsoft 365 Copilot security checklist before deployment admins". Page one is led by Microsoft Learn (the Copilot settings page article, the Copilot Chat management pages, a training module on the settings catalog), followed by TechTarget how-tos and forum threads.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Configure Microsoft Copilot settings in the Microsoft 365 admin center" (updated November 3, 2026) | 2,500 | complete list of settings in four groups, roles, a table of settings that open another admin center | a reference, not a plan; no order of work, no license housekeeping, no PowerShell |
| techtarget.com "How to enable Copilot in Microsoft 365: A step-by-step guide" (April 14, 2026) | 1,400 | prerequisites, license assignment clicks, per-app notes, short checklist | no web search policy, no settings groups, no roles, no pay-as-you-go, no Frontier, no license reporting |
| learn.microsoft.com Q&A threads ("How do I enable or disable Microsoft Copilot") | n/a | real admin questions | answers are scattered and often refer to older settings |

**Gaps this article fills:** No ranking page tells an admin, in one place, which Copilot settings sit on the Copilot page and which ones open Cloud Policy, Edge policies, billing or Teams; which role can change what; how the web search policy really behaves when it is not configured; and how to keep licenses moving to the people who use them. This article does that with Microsoft Learn sources opened on December 4, 2026. Security controls (contracts, Purview DLP, audit) are left to unit 18, agents to unit 20.

---

# Microsoft 365 Copilot Admin Settings: Where Copilot Is Really Managed

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft 365 Copilot admin settings live in the Microsoft 365 admin center under **Copilot > Settings**, grouped into User access, Data access, Copilot actions and Other settings [1]. Several of them only link out: web search is a Cloud Policy, Copilot in Edge is an Edge configuration policy, pay-as-you-go is under Billing and usage, and meeting settings sit in the Teams admin center [1]. Use the AI Administrator role for the settings, a license role for seats, and decide web search on purpose instead of living with the default [2][5].

> **Key takeaways**
> - The Copilot settings page is the starting point, not the whole story. Thirteen features change in another service or policy [1].
> - AI Administrator manages "all aspects of Microsoft Copilot" but "doesn't manage human user licensing" [5]. Plan a second role for seats.
> - If you never configure **Allow web search in Copilot**, web search is on for Microsoft Copilot and Copilot Chat. The DPA, HIPAA and the EU Data Boundary do not apply to the generated search queries [2].
> - As of December 2026, Microsoft 365 Copilot lists at $30.00 per user per month (paid yearly). Copilot Business is $18.00 paid yearly ($18.90 paid monthly) until December 31, 2026, then list price $21.00 [4].
> - A pay-as-you-go budget only sends emails. "The system doesn't enforce the budget" [9].
> - Frontier features are previews without HIPAA BAA coverage or ISO 27001 compliance [10]. Keep Frontier to a named pilot group.

> **About this unit:** This is unit 17 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers where Copilot is configured, the web search decision and license pitfalls. The previous unit covers [Microsoft 365 backup and ransomware recovery](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/). The next unit covers [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/).

## What this unit covers and what the videos say

Copilot is not one switch. It is a set of settings spread over several admin surfaces, plus licenses, plus billing.

This unit has two videos. The first, "Stop Using the M365 Admin Center for Microsoft Copilot", argues that the admin center is a dashboard, not a control center, and that PowerShell gives you repeatable, logged changes, license reports across business units and audit exports. The core argument still holds for audits and multi-tenant work. Its "the admin center is a toy" framing undersells the current Copilot settings page, which now holds far more than it did when the video was made.

The second video, "Copilot Settings Microsoft Won't Explain: Hidden Web Access, Licensing Pitfalls and Governance", covers web access, license assignment, Copilot in Edge, Loop and DLP gaps, and agent preparation. Two parts are dated. It opens with a conference announcement that is now past, and it describes web access as a "Bing plugin switch". As of December 2026 the control is a Cloud Policy called **Allow web search in Copilot** [2], covered below. The advice to treat licenses as a flexible pool and review them on a fixed cadence is still right.

What this article does not repeat: the security view (contracts, Purview DLP for Copilot, audit) is unit 18, data readiness is [unit 13 on information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/), and agent governance is [unit 20](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/).

## Where Copilot is really managed

In the Microsoft 365 admin center, select **Copilot**, then **Settings** [1]. Microsoft notes that "some settings appear only if your tenant, location, license, or plan supports them" [1], so two tenants can show different lists. As of December 2026 the page groups settings like this [1]:

| Group | Settings (as listed by Microsoft) |
|---|---|
| User access | Copilot Frontier; Copilot in Bing, Edge, and Windows; Copilot in Edge; Copilot pay-as-you-go billing; Microsoft Copilot in admin centers; Microsoft Copilot self-service purchases; Pin the Microsoft Copilot app to the Windows taskbar; Pin Copilot Chat |
| Data access | Agents; AI providers operating as independent processors; AI providers operating as Microsoft subprocessors; Azure DevOps data in Microsoft 365 Copilot; Copilot in Power Platform and Dynamics 365; Data security and compliance; People Skills in Microsoft Copilot; Recommendations for Microsoft Copilot licensing; Web search for Microsoft Copilot and Microsoft Copilot Chat |
| Copilot actions | Copilot image generation; Screen and camera sharing; Copilot in Teams meetings; Advanced package uploads |
| Other settings | Copilot custom dictionary; Copilot diagnostics logs |

### Settings that open somewhere else

This is the table to print. Each row is a setting that appears on, or is reached from, the Copilot page, but the actual change happens elsewhere [1]:

| Setting or feature | Where you make the change |
|---|---|
| Web search for Microsoft Copilot and Copilot Chat | **Allow web search in Copilot** cloud policy in the Microsoft 365 Apps admin center |
| Pages and Notebooks | Cloud Policy settings |
| Create (brand kits) | Cloud Policy setting |
| Copilot in Edge | **Settings > Microsoft Edge > Configuration policies** |
| Copilot pay-as-you-go billing | **Billing & usage > Pay-as-you-go services** |
| Agents (additional controls) | **Settings > Integrated apps** |
| Search | **Settings > Search & intelligence** |
| People Skills | **Settings > Viva > Data management > People Skills** |
| Copilot in Power Platform and Dynamics 365 | Power Platform admin center |
| Data security and compliance | Microsoft Purview portal |
| Copilot in Teams meetings | Teams admin center |
| Copilot key | Windows policies or the Intune settings catalog |
| Microsoft Security Copilot | Security Copilot portal, not the Copilot settings page |

"Copilot in Bing, Edge, and Windows" is informational only on the page [1]. Nothing you click there changes behavior.

Build your Copilot runbook around this second table. Every row is a different admin center, often a different role.

## Roles: who may change what

Microsoft asks you to use the least privileged role that completes the task [1][5]. For Copilot that means splitting the work.

| Task | Role (as of December 2026) | Source |
|---|---|---|
| Change Copilot settings | AI Administrator | [1][5] |
| View settings only (auditors, reviewers) | Global Reader | [1] |
| Create Cloud Policy settings, such as web search | Office Apps Administrator | [1] |
| See "Recommendations for Microsoft Copilot licensing" | also needs permission to manage user licenses | [1] |
| Assign licenses to groups | Groups, License or User Administrator | [7] |
| Set up pay-as-you-go billing | Billing Administrator, AI Administrator or Global Administrator, plus Owner or Contributor on the Azure subscription | [9] |
| Turn on Frontier | AI Administrator, Security Administrator or Office Apps Administrator | [10] |

The AI Administrator role is scoped to AI and agents. Microsoft describes it as providing "AI- and agent-scoped administration" without "broad tenant-wide Microsoft 365 workload administration" [5]. It can grant tenant-wide consent for apps and agents, except Microsoft Graph application permissions, which "continue to require Global Administrator approval" [5]. It "doesn't manage human user licensing" [5]. If your Copilot admin also owns seats, give them License Administrator as a second role rather than Global Administrator.

Microsoft's own guidance for the admin center is to "have as few global administrators as possible" [5]. Copilot is a good moment to enforce that. For role assignments with approval and time limits, see the Entra and Graph permission work in [unit 3](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/).

## The web search decision

Web search is the setting most tenants leave on by accident. It is also the one with the clearest contractual consequence.

### How the policy works

The control is a policy named **Allow web search in Copilot**, "available only in Cloud Policy service for Microsoft 365" [2]. It "applies to both Microsoft Copilot and Microsoft Copilot Chat" [2]. When you configure it, you pick one of three values [2]:

| Value | Effect |
|---|---|
| Enabled in Microsoft Copilot and Microsoft Copilot Chat | Web search available everywhere |
| Disabled in Microsoft Copilot and Microsoft Copilot Chat | No web search |
| Disabled in Microsoft Copilot Work mode; Enabled in Microsoft Copilot Web mode and Microsoft Copilot Chat | Work answers stay internal; web answers still possible. Also turns off web search in Researcher and Cowork |

If you do not configure the policy, "web search will be available to users in both Microsoft Copilot and Microsoft Copilot Chat", unless the policy **Allow the use of additional optional connected experiences in Office** is set to Disabled [2]. For US government clouds (GCC and DoD), web search stays off regardless [2].

### What leaves the tenant

When web search runs, Copilot sends Bing a generated query of "a few words informed by the user's prompt", not the full prompt, unless the prompt is very short [2]. It does not send whole files or identifiers such as username, domain or tenant ID [2]. It does send the client IP address, which Bing uses to localize results [2].

The legal point is the one to put in front of your data protection officer. Microsoft states that the Data Protection Addendum "doesn't apply to the use of generated web search queries", and that "HIPAA compliance and the EU Data Boundary don't apply to generated search queries" [2]. That is not a reason to block web search everywhere. It is a reason to make a documented decision per user group.

### A decision table you can adapt

| User group | Suggested value | Reason |
|---|---|---|
| Most knowledge workers | Enabled | Current information helps; queries are short and carry no tenant ID [2] |
| Legal, HR, clinical, regulated finance | Disabled in Work mode, enabled in Web mode and Chat | Internal answers stay internal, users can still research on purpose |
| Highly regulated units with strict data residency | Disabled | DPA and EU Data Boundary do not cover the queries [2] |

Cloud Policy policies are assigned to groups, so build the same Entra groups you use for license assignment and reuse them here. To verify behavior after a change, ask a pilot user to run a prompt that would need current information. Afterwards you can confirm in the audit log: a Copilot interaction that used the web carries the value `BingWebSearch` in the `AISystemPlugin.Id` property [15]. Unit 18 covers audit in depth.

The user side of the same topic, including what employees should know about web queries, is explained in the Copilot course article on [Copilot privacy and memory](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/). This article stays with the admin decision.

## Licensing: what to buy and what to check

Seats assigned by seniority sit unused while daily users wait. Both videos make that point, and it still holds.

### The options as of December 2026

| Offer | What it is | Price (US list, as of December 2026) |
|---|---|---|
| Microsoft 365 Copilot Chat | Included at no additional cost for eligible Entra account users; agents are metered [4] | Included |
| Microsoft 365 Copilot | Add-on for eligible plans such as Microsoft 365 E5, E3, F1, F3 and the Business plans; included in Microsoft 365 E7 [3] | $30.00 per user per month, paid yearly, or $31.50 paid monthly on an annual commitment [4] |
| Microsoft 365 Copilot Business | Add-on for organizations with eligible Business plans (Business Basic, Standard, Premium, Apps for Business, Teams Essentials), "up to 300 licensed users per tenant", annual commitment [3] | $18.00 per user per month paid yearly, or $18.90 paid monthly, until December 31, 2026; list price $21.00; promotional pricing "applies to the first year only" [4] |

Two practical consequences. First, if you are a small business planning to buy Copilot Business, the discount window closes on December 31, 2026 [4]. Second, organizations above 300 users "should use Microsoft Copilot licensing options designed for enterprise environments" [3]. For the wider licensing picture, including CSP terms, see [unit 1 on Microsoft 365 licensing and CSP](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/).

### Assign by group, not by person

Group-based licensing means you license a group and Entra assigns the license to its members. You can use security groups, mail-enabled groups and Microsoft 365 groups, from the admin center or with `Set-MgGroupLicense` [7]. Three rules from Microsoft's documentation matter for Copilot [7]:

- **Nested groups are not supported.** "If you assign licenses to a nested group, only users in the first-level group are assigned licenses." Use flat groups.
- **Add before you remove.** When moving a user between licensed groups, add them to the destination group first, confirm the license, then remove them from the old group. Removing first can cause a temporary loss of access.
- **Watch the errors.** Failed assignments appear on the product's **Errors & issues** tab and can be reprocessed.

A simple pattern: one group `Copilot-Licensed`, one group `Copilot-Waitlist`, and one group `Copilot-Pilot-Frontier`. The license follows the first group. Policies such as web search and Frontier follow the others.

### Measure usage before you renew

The Copilot usage report lives under **Reports > Usage > Microsoft Copilot > Copilot**, on the **Usage** tab [6]. It shows enabled users, active users, the active users rate, prompts submitted and, per user, the last activity date for each app [6]. Three details change how you read it [6]:

- Ranges are 7, 28, 90 or 180 days, and data for a day usually arrives within 48 hours.
- "Active" means an intentional action. Opening the Copilot pane in Word does not count; submitting a prompt does.
- User names are hidden by default. To act on the per-user table you must allow user details in report settings, which is a privacy decision to clear with your works council or data protection officer first.

### Check seats with PowerShell

A script gives you the portal's numbers on a schedule and leaves a record. Listing subscribed SKUs needs at least `LicenseAssignment.Read.All` [8]:

```powershell
Connect-MgGraph -Scopes "LicenseAssignment.Read.All"
Get-MgSubscribedSku | Where-Object SkuPartNumber -like "*Copilot*" |
  Select-Object SkuPartNumber, ConsumedUnits,
    @{n="Enabled";e={$_.PrepaidUnits.Enabled}},
    @{n="Free";e={$_.PrepaidUnits.Enabled - $_.ConsumedUnits}}
```

`consumedUnits` is the number of licenses currently assigned, and `prepaidUnits.enabled` is the number of active licenses you own [8]. The SKU part number filter is our own shortcut; check the exact part numbers in your tenant once, then filter on those. Compare the result each month with the usage report export: assigned seats whose users show no Copilot activity for 60 days are candidates to move to the waiting list. Our course and blog material on scripting goes further in [mastering Microsoft 365 Copilot with PowerShell](https://www.m365.fm/community/u/mirko-p/blog/mastering-microsoft-365-copilot-with-powershell/).

## Settings admins often miss

The setup guide in the admin center walks you through readiness, license choice, apps and network, license assignment and Copilot features [14]. It does not walk you through the settings below, which is why they get missed.

### Copilot in Edge

Copilot Chat in Edge is configured through Edge configuration policies, not the Copilot page [1]. It behaves differently from Copilot in Word or Outlook because it can use the page the user is looking at. With page context, Edge may send "the URL, page title, user's query, and previous conversation history", based on the user's prompt and consent [11]. Microsoft's Zero Trust guidance for Copilot recommends making sure page summarization is off for web-grounded prompts, using the Edge policy setting `EdgeEntraCopilotPageContext` [16]. Whether you follow that depends on your web search decision. At minimum, test your DLP rules in Edge as well as in the Office apps, because the second video's warning on this still applies. Note that "Rewrite in Edge is temporarily unavailable in Microsoft 365 Copilot Chat" as of December 2026 [11].

### Copilot pay-as-you-go billing

Pay-as-you-go lets users run metered experiences. The setup page covers Copilot Chat and SharePoint agents; Copilot Cowork and Work IQ API billing are managed elsewhere [9]. What you need [9]:

1. An Azure subscription in the same tenant and a resource group, with Owner or Contributor rights.
2. A billing policy (up to 50 per tenant) with users or groups added to it. This is your scope.
3. Optionally a budget.
4. Connect the policy under **Copilot > Billing & usage > Pay-as-you-go services**.

The budget is where admins get surprised. It "triggers email notifications" but "the system doesn't enforce the budget or prevent your organization from exceeding it" [9]. If cost control matters, scope the billing policy to a small group and review the Copilot credits report weekly in the first month. Turning pay-as-you-go off can take up to two hours to stop agent use [9].

### Copilot Frontier

Frontier gives users preview features and agents "before those features reach general availability" [10]. You turn it on at **Copilot > Settings > Copilot Frontier**, or in the unified path **Settings > Org settings > Organization profile > Release preferences** where available, for all users or for specific users and groups [10]. It can take three hours to apply [10].

The terms are the reason to scope it tightly. Frontier experiences "may be modified, suspended, or discontinued", "HIPAA Business Associate Agreement coverage is not included", and "Frontier features do not comply with ISO 27001, ISO 27002, or ISO 27018 requirements" [10]. Users without a Copilot license can be enrolled but do not see Copilot-related Frontier features [10].

### Copilot in Teams meetings and limited mode

Copilot in Teams meetings is configured in the Teams admin center [1]. One related control is scriptable through Microsoft Graph: **limited mode**. When enabled for a group, Copilot in Teams meetings "doesn't respond to sentiment-related prompts", meaning questions "related to inferring emotions, behavior, or judgments" [12]. It is off by default and is applied to the members of one Entra group [12]. You can read it with `GET https://graph.microsoft.com/v1.0/copilot/admin/settings/limitedMode`, which needs the delegated permission `CopilotSettings-LimitedMode.Read` [12]. Works councils often ask for exactly this control.

### The smaller switches

| Setting | Why it matters |
|---|---|
| Microsoft Copilot self-service purchases [1] | Users may buy Copilot themselves; decide whether that fits your licensing model |
| Pin Copilot Chat [1] | Controls whether Copilot Chat is pinned for users; a cheap adoption lever |
| Copilot image generation [1] | Some organizations restrict generated images for brand or legal reasons |
| Copilot diagnostics logs [1] | Lets admins submit diagnostics for users who cannot send feedback themselves |
| Copilot custom dictionary [1] | Company terms and product names that Copilot should recognize |
| AI providers operating as Microsoft subprocessors [1] | Affects which models can process prompts; the data boundary angle is in unit 18 |
| Agents [1] | Entry point for agent controls; governance is in unit 20 |

One setting you may still find in old runbooks: **Multiple account access to Copilot for work and school documents**. Microsoft states that it "is no longer available" and that "the policy setting is no longer active" [13]. Remove it from your documentation.

## Admin center or PowerShell?

The first video makes this a choice. In practice it is a split.

| Task | Admin center | Script |
|---|---|---|
| Change one Copilot setting | Best: visible, guided, fewer mistakes [1] | Only where an API exists |
| Read limited mode for Teams meetings | Teams admin center | Graph v1.0 endpoint [12] |
| License totals and free seats | Licenses page | `Get-MgSubscribedSku` on a schedule [8] |
| Move seats between groups | Groups page | `Set-MgGroupLicense` or group membership changes [7] |
| Prove who did what with Copilot | Purview Audit search | Export and filter by operation `CopilotInteraction` [15] |

The honest gap: many Copilot settings still have no documented API, so a full "settings as code" export is not possible as of December 2026. Keep a simple change log instead: date, setting, old value, new value, reason, who approved. Store it next to your Cloud Policy and Edge policy exports. That covers most audit questions without pretending everything is automated.

## Worked example: 400 employees, 120 seats

A manufacturer with 400 users on Microsoft 365 E3 buys 120 Microsoft 365 Copilot licenses. Copilot Business is not an option because the tenant has more than 300 users [3].

1. **Roles.** The project lead gets AI Administrator. The service desk lead keeps License Administrator. Nobody uses Global Administrator for Copilot changes [5].
2. **Groups.** `Copilot-Licensed` (120 members, flat), `Copilot-Waitlist`, `Copilot-Legal-HR` (35 members, part of the licensed group via direct membership, not nesting) [7].
3. **Web search.** Cloud Policy **Allow web search in Copilot**: Enabled for everyone, "Disabled in Work mode, enabled in Web mode and Chat" for `Copilot-Legal-HR` [2]. The decision and the DPA note are filed with the data protection officer [2].
4. **Edge.** Edge configuration policy reviewed; the page context setting is aligned with the web search decision [11][16].
5. **Frontier and pay-as-you-go.** Both off at launch. Frontier opened to five IT pilot users after four weeks [10].
6. **Day 30 review.** The usage report (28 days) shows 81 active users out of 120 enabled [6]. The script shows zero free seats [8]. Fourteen users with no activity get a short check-in; nine are moved to the waiting list and replaced by waiting users. The swap uses "add before remove" [7].

Nine reused seats at $30.00 per month avoid $3,240 a year in new seats, at December 2026 prices [4].

## Worked example: a 60-person firm on Business Premium

A 60-person accounting firm on Microsoft 365 Business Premium wants Copilot for all staff.

- **License.** Copilot Business fits: eligible base plan, under 300 users [3]. Bought before December 31, 2026, the first year is $18.00 per user per month on annual billing; afterwards the regular price is $21.00 [4]. Budget for the renewal at the regular price.
- **Admin.** The owner holds Global Administrator but creates a separate AI Administrator account for daily Copilot work [5].
- **Web search.** Client data is the business, so the firm picks "Disabled in Work mode; enabled in Web mode and Chat" for everyone [2].
- **Self-service purchases.** Turned off to keep one license channel [1].

## Checklist: Copilot settings review (quarterly)

- [ ] AI Administrator assigned; Global Administrator not used for routine Copilot changes [5]
- [ ] License Administrator or equivalent named for seat moves [5][7]
- [ ] Web search decision documented per group, with the DPA and EU Data Boundary note [2]
- [ ] Edge configuration policy reviewed for Copilot and page context [1][11]
- [ ] Pay-as-you-go scoped to named groups; budget alerts go to a monitored mailbox [9]
- [ ] Frontier limited to a pilot group; preview terms accepted by the risk owner [10]
- [ ] Usage report exported; inactive seats moved; license script output stored [6][8]
- [ ] Old runbook entries removed (multiple account access) [13]
- [ ] Change log of Copilot settings updated

## Common mistakes

1. **Looking only at the Copilot page.** Web search, Edge, billing and meeting settings change elsewhere [1]. Use the "opens somewhere else" table as your map.
2. **Leaving web search unconfigured.** Unconfigured means on [2]. That may be fine, but it should be a choice.
3. **Assuming AI Administrator covers licenses.** It does not [5].
4. **Nesting license groups.** Only first-level members get the license [7].
5. **Treating a pay-as-you-go budget as a cap.** It only alerts [9].
6. **Opening Frontier to all users.** Preview terms, no HIPAA BAA, no ISO 27001 compliance [10].
7. **Reading "enabled users" as success.** Only active users count, and opening the pane is not activity [6].
8. **Forgetting the renewal price.** Copilot Business promotional pricing applies to the first year only [4].

## Limits and licensing (as of December 2026)

- Many Copilot settings have no documented API; limited mode for Teams meetings is one that does [12].
- Prices: Microsoft 365 Copilot $30.00 per user per month (paid yearly); Copilot Business $18.00 paid yearly or $18.90 paid monthly, promotional until December 31, 2026, list price $21.00; Copilot Chat included, agents metered [4]. Prices are US list prices; your CSP or Enterprise Agreement price may differ.
- Microsoft 365 E7 includes Microsoft Copilot; Copilot Business supports up to 300 licensed users per tenant [3].
- Pay-as-you-go needs an Azure subscription in the same tenant [9].
- Web search queries are outside the DPA, HIPAA and the EU Data Boundary [2].

## FAQ

### Where are Copilot settings in the Microsoft 365 admin center?

Select **Copilot > Settings** in the Microsoft 365 admin center. Settings are grouped into User access, Data access, Copilot actions and Other settings. Some entries only link to another admin center, such as Cloud Policy, Edge policies, Billing or Teams [1].

### Which admin role do I need to manage Microsoft 365 Copilot?

AI Administrator for Copilot settings, Office Apps Administrator for Cloud Policy settings such as web search, and a license role such as License Administrator for seats. Global Reader can view settings without changing them [1][5][7].

### How do I turn off web search in Microsoft 365 Copilot?

Create the **Allow web search in Copilot** policy in the Cloud Policy service and choose "Disabled in Microsoft Copilot and Microsoft Copilot Chat", or the Work mode option if users should still search the web on purpose [2].

### Is web search in Copilot covered by the EU Data Boundary?

No. Microsoft states that HIPAA and the EU Data Boundary do not apply to generated search queries, and that the DPA does not cover them either, as of December 2026 [2].

### How can I see who is not using their Copilot license?

Use the Copilot usage report and its per-user last activity table. User names are hidden by default and must be allowed in report settings. Combine it with `Get-MgSubscribedSku` to see assigned and free seats [6][8].

### Does a pay-as-you-go budget stop Copilot spending?

No. The budget sends email notifications, but Microsoft says the system does not enforce it or prevent you from exceeding it [9].

### Should I enable Copilot Frontier for everyone?

Usually not. Frontier features are previews that may change or disappear, are not covered by a HIPAA BAA and do not comply with ISO 27001, 27002 or 27018 [10]. Use a pilot group.

## Conclusion and next steps

Copilot administration means knowing where each decision is made. Start with the Copilot page, then walk the settings that open elsewhere. Split roles, decide web search on purpose, and treat licenses as a pool that moves to active users.

Next steps:

1. Print the "opens somewhere else" table and check each row in your tenant this week.
2. Assign AI Administrator and a license role, and review who still holds Global Administrator.
3. Configure **Allow web search in Copilot** for at least one group, even if the value is Enabled.
4. Run the license script and the usage report, and agree a monthly review slot.

Then continue with [unit 18 on Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/), which covers what Microsoft commits to, Purview controls and audit. The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the page.

1. Configure Microsoft Copilot settings in the Microsoft 365 admin center (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-page (S)
2. Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/manage-public-web-access (S)
3. License options for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options (S)
4. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
5. About administrator roles in the Microsoft 365 admin center (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/about-admin-roles (S)
6. Microsoft 365 Copilot usage report (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-usage (S)
7. What is group-based licensing in Microsoft Entra ID? (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/concept-group-based-licensing (S)
8. List subscribedSkus (permissions and properties; last updated March 7, 2026). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/en-us/graph/api/subscribedsku-list (S)
9. Set up pay-as-you-go billing for Microsoft Copilot Chat and SharePoint agents (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/pay-as-you-go/setup (S)
10. Get started with the Microsoft Copilot Frontier Program (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier (S)
11. Copilot Chat in Microsoft Edge. Microsoft Learn. https://learn.microsoft.com/copilot/edge (S)
12. copilotAdminLimitedMode resource type (last updated August 8, 2025) and Get copilotAdminLimitedMode (last updated December 16, 2025). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminlimitedmode and https://learn.microsoft.com/graph/api/copilotadminlimitedmode-get (S)
13. Multiple account access to Copilot for work and school documents (feature no longer available; last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/multiple-account-access (S)
14. Microsoft Copilot adoption guide and overview for IT admins (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-setup (S)
15. Audit logs for Copilot and AI applications (last updated August 26, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/audit-copilot (S)
16. Apply principles of Zero Trust to Microsoft Copilot. Microsoft Learn. https://learn.microsoft.com/en-us/security/zero-trust/copilots/zero-trust-microsoft-copilot (S)
17. Olsen, G.: How to enable Copilot in Microsoft 365: A step-by-step guide (April 14, 2026). TechTarget. https://www.techtarget.com/enterprise-software/tip/How-to-enable-Copilot-in-Microsoft-365-A-step-by-step-guide (S, competitive analysis only)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 17 "Copilot admin settings". Videos: 3FP6g4Q-Kjk "Stop Using the M365 Admin Center for Microsoft Copilot" (SEO title "PowerShell vs M365 Admin Center for Copilot Governance"; argument still valid, "admin center is a toy" framing flagged as overstated), 1YghO6lJGQY "Copilot Settings Microsoft Won't Explain..." (opens with a past conference announcement; web access described as a "Bing plugin switch", now the Cloud Policy **Allow web search in Copilot** [2]; Loop and DLP chapter not re-verified against current Loop docs and therefore not repeated here). German transcripts of both videos and the English summaries in `data/video_seo/en.json.gz` were used.
- Boundaries: contracts, data boundary, Purview DLP for Copilot, DSPM and audit are unit 18; agent settings are unit 20; data readiness is unit 13; the Copilot course articles `copilot-privacy-and-memory` and `control-copilot-agents-risks` cover the user privacy view and agent governance and are not duplicated. Only one link to `copilot-privacy-and-memory`.
- Deviations from `microsoft-365-governance-guide.md` (Unit 17): full settings list and the "opens elsewhere" table from [1] (the guide listed examples only); AI Administrator scope and its licensing gap [5]; group-based licensing rules [7]; usage report definitions [6]; pay-as-you-go setup and the non-enforced budget [9]; Frontier terms [10]; Edge page context [11][16]; limited mode API [12]; monthly-billing price $31.50 [4].
- Our recommendations, not Microsoft statements: the decision table per user group, the three-group pattern, the 60-day inactivity rule, the change log, both worked examples (illustrative companies and numbers), and "build the runbook around the opens-elsewhere table".
- The PowerShell snippet is our own example on the documented `subscribedSku` properties and least privileged permission [8]; the `Get-MgSubscribedSku` cmdlet name is standard in the Graph PowerShell SDK but not printed in the page text that was read. Test before publishing. The `*Copilot*` part number filter is a heuristic, flagged in the text.
- Source [11] and [16] show no "last updated" date in the fetched text. [14] footer 2026-11-04, metadata 2026-11-19.
- Volatile, recheck: prices and promo end [4] (update January 1, 2027); settings list [1]; Rewrite in Edge availability [11]; Frontier terms [10]; pay-as-you-go scope (Cowork billed elsewhere) [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 17 section of `microsoft-365-governance-guide.md`, course data (`data/courses.json`, `data/course_videos.json`), video summaries and German transcripts of 3FP6g4Q-Kjk and 1YghO6lJGQY, and 16 Microsoft sources opened today (plus one competitor page).
- Re-verified from the guide: [1][2][3][4][8][13][14]. New: [5][6][7][9][10][11][12][15][16].
- Correction against the guide: the AI Administrator role does not manage user licensing [5], so the guide's single-role advice was split.
- Internal links: course page (3x), units 16 and 18 (previous, next), units 1, 3, 13, 20; Copilot course article `copilot-privacy-and-memory` (file exists in `imports/courses/en/`); blog `blog:mirko-p/mastering-microsoft-365-copilot-with-powershell` (key present in `data/sidebar_related.json`); entity `mirko-peters` (data/entities.json). Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,526.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [4], [5], [9]. Confirmed: AI Administrator scope, consent exception and "doesn't manage human user licensing" [5]; pay-as-you-go roles, Azure subscription, budget alerts only and not enforced, two-hour stop, Cowork and Work IQ billed elsewhere [9]; US prices $30.00/$31.50 and Copilot Business $18.00 yearly, $18.90 monthly, list $21.00, promo July 1 to December 31, 2026, first year only [4].
- Added the $18.90 monthly Copilot Business price in three places so prices match `which-microsoft-copilot-do-i-have.md`.
- Final word count (`wc -w`, H1 to end of conclusion): 4,544.
- `Get-MgSubscribedSku` example checked: properties `SkuPartNumber`, `ConsumedUnits`, `PrepaidUnits.Enabled` and scope `LicenseAssignment.Read.All` match [8]. No change.

### Round B: critic/SEO/expert 2026-12-04

- Checked short answer against the main keyword, meta title (48) and description (151), 7 FAQs, two course page links, Updated line, About box and prev/next links (unit 16 microsoft-365-backup-ransomware, unit 18): all correct.
- Overlap with unit 18 and the Copilot course: security, DLP and audit are linked, not repeated; the user side of web search links to `copilot-privacy-and-memory`. No text changes, so no net words added (close to the limit).
- Word count unchanged: 4,544.
