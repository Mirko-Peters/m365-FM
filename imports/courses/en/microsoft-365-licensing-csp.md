# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 CSP Licensing: Buy Right, Stop Overpaying (55 characters) |
| Meta description | Microsoft 365 CSP licensing in 2026: NCE terms, the 7-day window, July 2026 prices, group-based licensing and a safe way to reclaim unused seats. (145 characters) |
| Slug | https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/ |
| Main keyword | Microsoft 365 CSP licensing |
| Search intent | Practical and commercial investigation: "How do I buy Microsoft 365 licenses through a CSP partner under new commerce, and how do I stop paying for seats nobody uses?" Audience: admins and IT leads in small and mid-sized organizations, finance owners of the Microsoft bill, MSP account managers |
| Secondary keywords | new commerce experience, NCE cancellation policy 7 days, CSP direct bill vs indirect reseller, Microsoft 365 price increase July 2026, group-based licensing, inactive licenses Microsoft 365, lastSuccessfulSignInDateTime, license waste, reclaim Microsoft 365 licenses, Copilot Business price |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,595 (`wc -w`, H1 to end of "Conclusion and next steps") |

# Competitive analysis

Checked on December 4, 2026, for "Microsoft 365 CSP licensing", "Microsoft 365 CSP licensing NCE guide 2026" and "new commerce experience" (web search, US results).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| channelinsider.com "Microsoft CSP vs. NCE: A Guide for Channel Partners" (September 15, 2026) | 2,200 | clear split between the CSP program and NCE rules, cancellation and upgrade rules, renewal workflow | written for partners; no prices, no group-based licensing, no method to find unused seats |
| ninjaone.com "What is Microsoft's New Commerce Experience (NCE)?" (modified August 2025) | 1,800 | term options, launch timeline, premiums for monthly terms | dated promotions and deadlines, few primary sources, internal contradictions, vendor promotion |
| redresscompliance.com "Microsoft NCE licensing 2026" | not fetched | ranks for the 2026 query | advisory sales page; not assessed |
| learn.microsoft.com Partner Center pages (cancellation policy, subscriptions) | 1,000 to 2,500 each | authoritative rules | written for partners, spread over many pages, no customer view and no audit routine |

**Gaps this article fills:** one page for the customer side of CSP licensing that connects buying and using. It explains the CSP models, the NCE terms and the seven-day rule with Microsoft's current wording, the July 1, 2026 price list and new E3/E5 contents, the Copilot Business discount that ends December 31, 2026, group-based licensing design, how to find inactive licenses with Graph and usage reports, and a reclaim process that protects mailbox and OneDrive data. Every product claim cites a Microsoft page opened on December 4, 2026.

---

# Microsoft 365 CSP Licensing: Buy the Right Seats and Stop Overpaying

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Under Microsoft 365 CSP licensing, you buy subscriptions through a partner, and most of them run under Microsoft's new commerce rules. You choose a monthly, annual or three-year term, and you can cancel or reduce seats only within seven days of a purchase or renewal [8][9]. That makes the work before the order and before the renewal the part that saves money: assign licenses through groups, find seats nobody uses, and reclaim them on a fixed routine.

> **Key takeaways**
> - CSP has two sales models: direct-bill partners buy from Microsoft, indirect resellers buy through a distributor. For you as a customer, the partner is the first contact for billing and support [12].
> - New commerce subscriptions can be cancelled with a prorated refund only within 7 calendar days. Seat increases are possible at any time, decreases only in that window or at renewal [8][9].
> - Microsoft raised US list prices on July 1, 2026 (for example Microsoft 365 E3 from $36 to $39). Current subscribers keep their rate until their next renewal [1].
> - Group-based licensing is the default design: members of a group get the license, and the group can carry the reason [3].
> - Use `lastSuccessfulSignInDateTime` and the usage reports together to find inactive seats [4][14][15].
> - Removing a license starts clocks: mailbox data is held for 30 days, an unlicensed OneDrive becomes read-only after 60 days and is archived after 93 days [5][7].

> **About this unit:** This is unit 1 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit covers how to buy Microsoft 365 licenses through the Cloud Solution Provider program and how to stop paying for seats nobody needs. It is the first unit, so there is no previous one. The next unit is [Lighthouse and Partner Center](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-lighthouse-partner-center/), which looks at the same relationship from the partner side.

## Why licensing comes first

Every other unit in this course depends on licensing. Conditional Access needs Microsoft Entra ID P1. Device compliance needs Intune. OneDrive archive fees start when a license is removed. If you do not know who holds which license and why, you cannot plan security or budget.

The long video of this unit (1:30:20) makes one point that is worth repeating: most extra cost is not a price problem. It is an assignment problem. Organizations pay for seats that nobody should hold and that nobody watches. The second video explains the Cloud Solution Provider (CSP) model, which is how many small and mid-sized organizations buy. This article combines both: how you buy, and how you keep what you bought under control.

## How a Microsoft 365 license is built

When someone says "Joe has E3", they describe only the top layer. A license has four layers, and the cost problems sit in the bottom one.

| Layer | What it is | Example | Who looks at it |
|---|---|---|---|
| Product (SKU) | What you buy, with a name, price and quantity | Microsoft 365 E3, Business Premium, F3 | Finance |
| Service plans | The services inside a SKU that you can switch on or off | Exchange Online, SharePoint, Teams, Intune | Admins |
| Add-ons | Extra products on top of a suite | Microsoft 365 Copilot, Teams Premium | Finance and project owners |
| Assignments | Which user holds which product, directly or through a group | "Priya has E3 through the group Lic-Knowledge-Workers" | Admins and auditors |

The video also separates three counts per product: purchased units, assigned units and available units. The gap between purchased and assigned is money you pay for nothing. The gap between assigned and actually used is harder to see, and it is where most of the audit work goes.

## CSP explained: who sells, who supports

Microsoft offers several ways to buy. An Enterprise Agreement is a direct multi-year contract, usually for large organizations. The Microsoft Customer Agreement is the newer direct model. CSP means you buy through a partner who handles billing, provisioning and first-line support.

The CSP program has two sales models [12]:

| Model | How it works | Requirements for the partner (selection) |
|---|---|---|
| Direct bill | The partner buys directly from Microsoft and must "sell to, bill, manage, and support" customers on its own | at least 12 months as an indirect reseller, at least USD 1 million in CSP trailing 12-month revenue, a passed capabilities assessment, a Solutions Partner designation, and a paid Microsoft support plan for partners |
| Indirect | The partner (indirect reseller) buys through an authorized distributor, which can help with billing, support and marketing | active partner program membership, the right to sign agreements, a partnership with an authorized distributor |

All CSP partners must pass business verification and annual vetting [12]. For you as a customer, three things follow:

1. **Your partner is your first contact.** Billing questions, seat changes and many support cases go to the partner, not to Microsoft.
2. **The partner's skill matters more than the model.** The CSP video makes the point that partners earn little on the license itself and more on services. Ask what you get for your money: onboarding, security setup, monitoring, a helpdesk.
3. **Prices on the partner's invoice can differ from Microsoft's list prices.** Partners set their own prices. The list prices below are a reference, not your invoice.

When does CSP fit? The video's rule of thumb is that CSP suits organizations without a large IT team that want one invoice and a support contact, and that very large organizations may get better terms from a direct agreement. Treat the video's numbers on partner margins and Enterprise Agreement discounts as estimates; the Microsoft pages opened for this article do not state them.

## New commerce: terms, billing and the seven-day rule

Since September 1, 2024, all license-based subscription purchases in CSP use new commerce, except some legacy public sector offers [13]. New commerce is the set of rules that decides what you can change and when.

### Terms and billing

You can buy a subscription for 1, 12 or 36 months and pay upfront, monthly or annually [11]. "License-based prices are guaranteed for the subscription's billing term", but prices can change when you renew [11]. A three-year term preserves the price for the full term; price changes during the term apply only to new subscriptions and renewals [10].

Monthly terms cost more than annual terms. Microsoft's own price page for Microsoft 365 Business Standard with Copilot shows $23.50 per user per month for the annual plan and $28.20 for the monthly plan, a difference of 20 percent [2]. The CSP video names the same 20 percent premium. Check your partner's price list for the actual figures, because they vary by product.

### The seven-day rule

This is the rule that costs money when people ignore it:

- License-based subscriptions get a prorated refund only "within 7 calendar days of purchase" [8].
- Seat counts "can be increased at any time". They can be decreased "only within the first seven days of when the licenses were added" [9].
- After a renewal, the partner again has a seven-day window to cancel or reduce licenses [9].
- Upgrades have no cancellation window: once submitted, they cannot be changed [9].

So a mistake on day eight lasts until the end of the term. If you order 50 seats instead of 15 on an annual term, you pay for 50 for a year.

### Renewals and scheduled changes

New commerce subscriptions renew automatically by default, and auto-renew can be switched off [9]. Partners can schedule changes for the end of the term instead of making them immediately: seat reductions, upgrades, a different term or billing frequency [9]. Two conditions apply: the subscription must be active, and auto-renew must be on [9]. Scheduled changes are deleted if someone makes a mid-term change such as a quantity change or an upgrade [9].

Since May 4, 2026, Microsoft enforces "extended service terms" (EST) for eligible subscriptions, and the free grace period after expiry is gone [16]. At the end of the term the partner renews, cancels, or moves the subscription to an EST SKU. EST is a monthly term that can be cancelled at any time and costs 3 percent above the monthly rate of the SKU (23 percent if no monthly plan exists) [16]. A subscription with auto-renew off and no explicit cancel instruction also moves to EST [16]. As of December 2026, the safe habit is simple: never let a subscription lapse by accident. Decide each renewal on purpose.

### A practical term strategy (our recommendation)

| Seat type | Term | Why |
|---|---|---|
| Stable core (staff you will employ all year) | annual | lower price, price fixed for the term |
| Seasonal staff, projects, uncertain hires | monthly | can be cancelled at the end of a month; the premium is the price of flexibility |
| Large, stable base with a known price risk | consider three years | price preserved for the term [10]; you cannot reduce seats until renewal |
| Pilots of new add-ons (for example Copilot) | monthly or a small annual quantity | grow after the pilot proves value |

Split your seats into two subscriptions of the same product if needed: one annual for the base, one monthly for the buffer.

## Prices and contents as of December 2026

Microsoft changed commercial list prices on July 1, 2026 [1]. The table shows US list prices for the versions with Teams. The Microsoft page does not state the unit; Microsoft usually lists these prices per user per month.

| Plan | Before July 1, 2026 | From July 1, 2026 |
|---|---|---|
| Microsoft 365 Business Basic | $6.00 | $7.00 |
| Microsoft 365 Business Standard | $12.50 | $14.00 |
| Microsoft 365 Business Premium | $22.00 | $22.00 |
| Office 365 E3 | $23.00 | $26.00 |
| Microsoft 365 E3 | $36.00 | $39.00 |
| Microsoft 365 E5 | $57.00 | $60.00 |
| Microsoft 365 F1 | $2.25 | $3.00 |
| Microsoft 365 F3 | $8.00 | $10.00 |

"Current subscribers keep existing rates until their next renewal" [1]. That gives you a planning date per subscription: the renewal is when the new price hits.

The price change came with new contents [1]:

- **Office 365 E3:** Defender for Office 365 Plan 1, Copilot Chat enhancements and Copilot Chat analytics.
- **Microsoft 365 E3:** the same, plus Intune Remote Help, Intune Advanced Analytics and Intune Plan 2.
- **Microsoft 365 E5:** the E3 additions, plus Security Copilot, Intune Endpoint Privilege Management, Microsoft Cloud PKI and Intune Enterprise Application Management.

Check whether you still pay for standalone add-ons that the suite now includes. After a price change, that is often the fastest saving.

**Copilot Business:** Microsoft's US price pages list Microsoft 365 Copilot Business at $18.00 per user per month paid yearly, or $18.90 paid monthly, both with an annual commitment (list price $21.00) [2][17]. A monthly-term subscription costs $25.20 [2]. The footnote says the discount offer runs from July 1, 2026, to December 31, 2026, applies to the first year only and requires an annual commitment [2]. If you plan a Copilot pilot for small business users, the decision date is this month. Copilot licensing itself is covered in [unit 17, Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/).

## Group-based licensing: the default design

Direct assignment, one user at a time, does not scale and leaves no reason behind a license. Group-based licensing fixes both. You assign a license to a security group, a mail-enabled group or a Microsoft 365 group, and members get it automatically [3].

**Where:** Microsoft 365 admin center, **Billing > Licenses > Assign licenses**. Search for the group, select the subscription, optionally use **Turn apps and services on or off**, then **Assign licenses** [3].

Know the limits before you design groups [3]:

- You need at least the Groups Administrator, License Administrator or User Administrator role.
- You can assign licenses to at most 20 groups at a time.
- Nested groups are not supported. Only members of the first-level group receive licenses.
- Users without a usage location inherit the tenant location.
- **Reprocess** handles up to 20 users at a time.

### Group per SKU or group per persona?

A group per SKU ("Lic-E3") mirrors what finance buys and is easy to report on. A group per persona ("Frontline-Retail", "Knowledge-Worker-Sales") carries the reason for the license. Our recommendation: build persona groups as dynamic groups from HR attributes such as department and job type, and give each persona group the SKUs it needs. Keep one "Lic-Exceptions" group with an owner and a review date. When someone changes role, the persona changes and the license follows.

### Moving from direct to group assignment

Microsoft's rule for moving users between licensed groups also applies here: add the user to the new group first, confirm the new license is applied, then remove the old assignment [3]. Never remove the direct license first, or users lose access in between.

1. Export users with licenses and note whether each license is direct or inherited from a group.
2. Add the direct-only users to the matching persona group.
3. Wait until the group license shows as active for them.
4. Remove the direct assignment.
5. Check **Billing > Licenses > (product) > Errors & issues** for conflicts, such as too few licenses, conflicting service plans or a missing usage location, and use **Reprocess** after the fix [3].

## Finding inactive licenses

"Inactive" has two meanings, and you need both.

### 1. Sign-in activity

Did the account authenticate at all? Microsoft Graph stores `signInActivity` on the user. `lastSignInDateTime` records the last interactive sign-in *attempt*, successful or not. For real access, Microsoft recommends `lastSuccessfulSignInDateTime`, which covers interactive and non-interactive sign-ins. It has been available since December 1, 2023, and "the data isn't backfilled" [14].

Reading it through Graph needs Microsoft Entra ID P1 or P2 and the permissions AuditLog.Read.All and User.Read.All [4]. Microsoft says many organizations use a window of 90 to 180 days, while keeping legitimate absences such as long leave in mind [4]. Without a script, you can add the column **Last interactive sign-in time** in the Entra admin center under **Entra ID > Users > Manage view > Edit columns** and filter by date [4].

This script lists licensed users without a successful sign-in in the last 90 days:

```powershell
Connect-MgGraph -Scopes "User.Read.All","AuditLog.Read.All"
$cutoff = (Get-Date).AddDays(-90)

Get-MgUser -All -Property "displayName,userPrincipalName,accountEnabled,assignedLicenses,signInActivity" |
  Where-Object {
    $_.AssignedLicenses.Count -gt 0 -and (
      -not $_.SignInActivity.LastSuccessfulSignInDateTime -or
      $_.SignInActivity.LastSuccessfulSignInDateTime -lt $cutoff)
  } |
  Select-Object DisplayName, UserPrincipalName, AccountEnabled,
    @{n = "LastSuccessfulSignIn"; e = { $_.SignInActivity.LastSuccessfulSignInDateTime }} |
  Export-Csv .\inactive-licensed-users.csv -NoTypeInformation
```

An empty value can mean the account never signed in since the property started recording. Cross-check before you act. Permissions for scripts like this are the topic of [unit 3, Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/).

### 2. Workload activity

Did the person actually use Exchange, OneDrive, SharePoint or Teams? The usage reports in the Microsoft 365 admin center under **Reports > Usage** show the last 7, 30, 90 or 180 days; data can take 24 to 72 hours to appear [15]. By default, reports hide user names. A Global Administrator can show them under **Settings > Org settings > Services > Reports** with **Display concealed user, group, and site names in all reports**. The change is logged in the Purview audit log [15]. Agree on this with your works council or privacy officer first, where one exists.

Signed in but never used a workload? That is the "ghost" pattern below. For Copilot seats, our post [Find inactive Microsoft 365 Copilot licenses](https://www.m365.fm/community/u/mirko-p/blog/find-inactive-microsoft-365-copilot-licenses-graph-power-bi/) shows the same idea with Copilot usage data.

## The five patterns of license waste

The licensing video names five recurring shapes of waste. They make a good checklist for your first audit:

- [ ] **Orphan:** a license on someone who is gone. The employee left, the contractor's project ended, but the account and license remain. Find them by filtering disabled accounts that still hold a license.
- [ ] **Ghost:** the account is enabled but never signs in. It was created for someone who never started, or it is left over from a rename or merger. You catch ghosts by behavior, not by status.
- [ ] **Duplicate:** overlapping licenses on one person, such as E3 and E5 together, Business Premium plus an Enterprise plan, or an add-on that the suite already includes. Billing charges both.
- [ ] **Overbought:** purchased but never assigned. A hiring plan or rollout shrank, the seats stayed. Compare purchased and consumed units per SKU (`Get-MgSubscribedSku`).
- [ ] **Over-licensing:** the person and the activity are real, but the tier is too high, for example E5 for someone who uses E3 features, or E3 for frontline staff who would fit F3. Our post [Microsoft 365 F3 vs E3](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-f3-vs-e3-license-differences/) helps with that decision.

Also check shared and service accounts with user licenses. Some need one, many do not.

## Reclaim without breaking things

A license removal is one click. On the other side of that click is a person who might need a file on Monday. Use four steps: **notify, wait, remove, retain**.

1. **Notify** the user and the manager with a date and a way to object.
2. **Wait** a fixed period, such as 14 days.
3. **Remove** the license, ideally by removing the user from the license group.
4. **Retain** data deliberately, before the removal.

Step 4 matters because removal starts clocks:

| Data | What happens after the license is removed | Source |
|---|---|---|
| Mailbox and other user content | held for 30 days, then permanently deleted except documents in SharePoint | [5] |
| Holds | must be removed before you remove a license; for legal or eDiscovery cases, a hold-capable license is needed first | [5] |
| Large tenants (more than 5,000 non-trial licenses) | can turn on Exchange Online delicensing resiliency, which keeps mailbox access for a 30-day grace period after an accidental removal | [6] |
| OneDrive | read-only after 60 days, archived after 93 days; from July 1, 2026, unpaid unlicensed accounts can be deleted after 365 cumulative days | [7] |
| OneDrive archive fees | $0.05 per GB per month storage for unlicensed accounts older than 93 days, $0.60 per GB to reactivate | [7] |

The order that works: convert mailboxes you need to keep into shared mailboxes or place them on hold first, move OneDrive content that matters to a SharePoint site or a licensed OneDrive, then remove the license. Finally, reduce the subscription count under **Billing > Your products > (subscription) > Remove licenses** [5]. Without that last step, the freed license simply becomes an unassigned seat you still pay for. In CSP, ask your partner to schedule the reduction for the renewal date, because a mid-term reduction outside the seven-day window is not possible [9].

Mail and OneDrive lifecycles are covered in depth in [unit 6, Exchange mail flow and OneDrive](https://www.m365.fm/learn/course/m365-administration-professional/exchange-mail-flow-onedrive-admin/). For recovering mailboxes of people who left, see our post [Recover inactive mailboxes and hold data](https://www.m365.fm/community/u/mirko-p/blog/recover-inactive-mailboxes-and-hold-data-exchange-online-powershell/).

## Worked example: 400 users, renewal in 90 days

*Illustrative example.* A company with 400 employees buys through an indirect CSP partner. It holds 345 Microsoft 365 E3 seats on an annual term, 60 F3 seats and 20 Copilot seats. The E3 renewal is in 90 days, and the new list price applies from then [1].

**Day 1 to 14, baseline:**

- Export purchased versus assigned units per SKU. Result: 345 E3 purchased, 331 assigned. Fourteen overbought seats.
- Run the sign-in script. Result: 22 licensed accounts without a successful sign-in in 90 days. HR confirms 9 leavers (orphans), 4 accounts for people who never started (ghosts) and 9 people on long leave.
- Compare with usage reports: 11 frontline staff with E3 use only Teams and mobile email (over-licensing candidates for F3).

**Day 15 to 45, reclaim:**

- Notify, wait 14 days, then convert the 9 leaver mailboxes needed for records to shared mailboxes, move OneDrive content, and remove the 13 orphan and ghost licenses.
- Move the 11 frontline staff to the F3 persona group after their manager agrees.
- Keep the 9 people on leave. Note them in the exceptions group with a review date.

**Day 46 to 80, renewal decision:**

- E3 need: 331 assigned, minus 13 reclaimed and 11 moved to F3, gives 307 users. The company adds 12 seats of headroom for planned hires and asks the partner to schedule the renewal at 319 E3 seats on an annual term [9].
- F3 grows by 11. Five seasonal seats move to a separate monthly subscription.
- The Copilot seats are checked against Copilot usage before the renewal.

**Result:** 26 fewer E3 seats at the new $39 list price, about $12,000 per year less at list price, before any partner discount. The work happened before the quote, not after it.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Ordering seats without a check on day 1 | after 7 days you cannot reduce them until renewal [9] | four-eyes check on every order |
| Cleaning up after the renewal quote | the quote is already wrong, and the window after renewal is only 7 days [9] | start the audit 90 days before renewal |
| Removing a license without a retention step | mailbox content is gone after 30 days [5] | convert, hold or move data first |
| Removing the license but not the seat | you keep paying for an unassigned unit | reduce the subscription count, or schedule it for renewal |
| Direct assignments everywhere | no reason behind any license, no automatic leaver handling | persona groups, dynamic membership |
| Using `lastSignInDateTime` only | failed attempts look like activity [14] | use `lastSuccessfulSignInDateTime` plus usage reports |
| Letting a subscription lapse | the service moves to a paid extended service term at the monthly rate plus 3 percent [16] | decide every renewal on purpose |
| Trusting promotional prices beyond their end date | the Copilot Business discount ends December 31, 2026 [2] | note promotion end dates in the renewal calendar |

## Limits and licensing as of December 2026

- **Cancellation:** prorated refund within 7 calendar days for license-based subscriptions; seat reductions only in that window or at renewal [8][9].
- **Prices:** US list prices from July 1, 2026, apply to existing subscribers at their next renewal [1]. Partner prices may differ.
- **Copilot Business:** $18.00 paid yearly or $18.90 paid monthly on an annual commitment (list price $21.00; discount offer until December 31, 2026, first year only), or $25.20 on a monthly term [2][17].
- **Expiry:** no free grace period since May 4, 2026; eligible subscriptions move to EST at the monthly rate plus 3 percent [16].
- **Group-based licensing:** 20 groups at a time, no nested groups, Reprocess in batches of 20 users [3].
- **Sign-in data:** needs Entra ID P1 or P2 for Graph access; `lastSuccessfulSignInDateTime` only from December 1, 2023 [4][14].
- **OneDrive:** 60/93/365-day lifecycle and archive fees [7].

## Notes on the unit videos

The long licensing video (1:30:20) contains a sponsor segment. Its five waste patterns and its four-step reclaim idea are used here as a framework, not as Microsoft facts. Its industry estimates of 10 to 30 percent wasted license spend are not sourced and are not repeated as facts. The CSP video's figures on partner margins (8 to 15 percent), Enterprise Agreement discounts and three-year savings could not be confirmed on Microsoft pages and should be read as estimates. Its 20 percent premium for monthly terms matches Microsoft's own price pages for the products checked [2]. Its claim of a 3 percent surcharge after expiry matches Microsoft's extended service terms page [16].

## FAQ

### What is Microsoft 365 CSP licensing?

It means you buy Microsoft 365 subscriptions through a Cloud Solution Provider partner instead of directly from Microsoft. The partner either buys from Microsoft (direct bill) or through a distributor (indirect reseller) and handles billing and first-line support [12]. Most license-based subscriptions follow the new commerce rules [13].

### Can I cancel Microsoft 365 licenses bought through CSP?

Only within 7 calendar days of the purchase, with a prorated refund [8]. Seat reductions are also possible only within seven days of adding the seats, or in the seven days after a renewal [9]. Outside these windows, you can schedule a reduction for the end of the term [9].

### How much does Microsoft 365 E3 cost in 2026?

The US list price rose from $36.00 to $39.00 on July 1, 2026 [1]. Existing subscribers pay the new price from their next renewal [1]. Your CSP partner's price can differ.

### Is a monthly CSP subscription more expensive than an annual one?

Yes. On Microsoft's own price page, Microsoft 365 Business Standard with Copilot costs $23.50 per user per month on an annual plan and $28.20 on a monthly plan [2]. Use monthly terms only for seats you really expect to drop.

### How do I find unused Microsoft 365 licenses?

Combine two checks: the `lastSuccessfulSignInDateTime` property in Microsoft Graph for sign-ins [14], and the usage reports in the Microsoft 365 admin center for workload activity [15]. Microsoft suggests a window of 90 to 180 days for inactive accounts [4]. Also compare purchased and assigned units per product.

### What happens to data when I remove a Microsoft 365 license?

User data is held for 30 days, then permanently deleted except documents in SharePoint [5]. An unlicensed OneDrive becomes read-only after 60 days and is archived after 93 days [7]. Convert, hold or move data before you remove the license.

### When does the Copilot Business discount end?

Microsoft's US price page says the discount offer is available between July 1, 2026, and December 31, 2026, for the first year with an annual commitment [2].

## Conclusion and next steps

Microsoft 365 CSP licensing is not hard, but it is unforgiving. The seven-day rule turns every order and every renewal into a decision you live with for the whole term. The money is saved before those dates: with persona groups that carry the reason for each license, a sign-in and usage check that finds orphans, ghosts and over-licensing, and a reclaim routine that protects data before a license disappears.

Your next steps:

1. List every subscription with its term, renewal date and seat count, and mark the first renewal after July 1, 2026.
2. Run the sign-in script and the usage reports, and sort the results into the five waste patterns.
3. Move direct assignments into persona groups.
4. Agree with your partner on a four-eyes check for orders and a review 90 days before each renewal.
5. If you consider Copilot Business, decide before December 31, 2026.
6. Continue with [unit 2, Lighthouse and Partner Center](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-lighthouse-partner-center/), to see what your partner can see and do in your tenant.

All units, videos, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/m365-administration-professional/). Related terms: [New commerce experience](https://www.m365.fm/entity/new-commerce-experience/), [Microsoft 365 E3](https://www.m365.fm/entity/microsoft-365-e3/), [Microsoft 365 E5](https://www.m365.fm/entity/microsoft-365-e5/), [Microsoft 365 Business Premium](https://www.m365.fm/entity/microsoft-365-business-premium/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 4, 2026 (S).

1. 2026 Microsoft 365 packaging and pricing updates (page date February 16, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates (S)
2. Microsoft 365 Copilot Business pricing (US). Microsoft. https://www.microsoft.com/en-us/copilot/pricing/business (S)
3. What is group-based licensing in Microsoft Entra ID? (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/concept-group-based-licensing (S)
4. How to detect and investigate inactive user accounts (last updated February 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-manage-inactive-user-accounts (S)
5. Step 6: Remove and delete the Microsoft 365 license from a former employee (last updated January 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6 (S)
6. Exchange Online delicensing resiliency (last updated November 5, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/exchange-online-delicensing-resiliency (S)
7. Manage unlicensed OneDrive user accounts (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/unlicensed-onedrive-accounts (S)
8. New commerce experience cancellation policy (last updated November 25, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/customers/new-commerce-cancellation-policy (S)
9. Manage customer subscriptions (create a new subscription) (last updated November 25, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/customers/create-a-new-subscription (S)
10. Pricing and offers (last updated June 16, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/pricing/pricing-and-offers (S)
11. Billing overview for the CSP program (last updated March 5, 2025). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/billing/billing-basics (S)
12. CSP authorization overview (last updated May 18, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/enroll/csp-overview (S)
13. New commerce experience for license-based services (last updated August 12, 2025). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/new-commerce-license-based (S)
14. signInActivity resource type. Microsoft Graph documentation, Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/resources/signinactivity (S)
15. Microsoft 365 reports in the admin center. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/activity-reports (S)
16. Use Extended Service Terms (EST) for Cloud Solution Provider (CSP) subscriptions (last updated June 1, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/customers/extended-service-terms (S)
17. Microsoft 365 Copilot Chat (US price page with Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)

# Editorial notes

- Unit 1 of 20, course `m365-administration-professional`, videos wWgSHcuqGS0 ("Microsoft 365 Licensing: How to Stop Overpaying for Seats", 1:30:20) and rD2YxxfsOa4 ("Microsoft Cloud Solution Provider CSP Simply Explained", 14:11). The site embeds them before the first H2; no YouTube links in the text.
- Main keyword "Microsoft 365 CSP licensing" (buying through CSP plus controlling seats). Unit 2 owns the partner side (Lighthouse, GDAP, Partner Center benefits); this article only names the CSP models from the customer view. Unit 3 owns Graph permissions, unit 6 the OneDrive and mailbox lifecycle in depth, unit 17 Copilot licensing.
- Our recommendations (not Microsoft statements): term strategy table, persona groups, the four-step reclaim order, 90-day audit timing, worked example (illustrative numbers).

## Review log

### Round 1: draft 2026-12-04

- Read the brief, the Unit 1 section, sources [1] to [9], [15], [34], [35], [54] and the fact-check log of the big article "Microsoft 365 Administration Guide", the German transcripts of both videos and the English summary of rD2YxxfsOa4 (no summary in the repo for wWgSHcuqGS0).
- Re-opened every source today. Changes against the big article: (1) group-based licensing: the current Learn page [3] no longer lists the license prerequisite (Entra ID P1 and similar) that the big article cites from it, so this article does not repeat it; it adds Reprocess in batches of 20 users and the "add first, then remove" rule from [3]. (2) Cancellation: Microsoft's subscription page [9] adds the seven-day window after renewal and "no cancellation window for upgrades". (3) Monthly premium: the big article says "around 20 percent" without a Microsoft source; now backed by Microsoft's own price page [2] ($23.50 vs $28.20). (4) Copilot Business discount until December 31, 2026 [2] added. (5) Extended service term SKUs [10] added; no enforcement date published.
- Not claimed because no opened source states it: the 5 percent surcharge for monthly billing of annual terms (only in a NinjaOne article), the 3 percent post-expiry surcharge from the CSP video, partner margins, EA discounts, the 50 GB shared mailbox limit (not re-opened today, removed).
- Statements from general admin knowledge: `Get-MgSubscribedSku`, `Connect-MgGraph`/`Get-MgUser` with `signInActivity` (property name confirmed in [14]).
- Checked: no exam codes, no certification wording, no em dashes, no YouTube links. Internal links: course page (3), next unit 2 (2), units 3, 6, 17; blog posts verified in `imports/blog/en/` with `publish: true` (`fix-group-based-licensing-assignment-errors` not linked because it has `publish: false`); entities `new-commerce-experience`, `microsoft-365-e3`, `microsoft-365-e5`, `microsoft-365-business-premium`, `mirko-peters` verified in `data/entities.json`.
- Open: (a) The Copilot Business footnote is not visibly tied to the price on the rendered page [2]; recheck in January 2027 when the offer has ended and update the price. (b) Recheck the extended service term enforcement date [10].

### Round A: fact check 2026-12-04

- Re-opened [2], [10] and opened new [16], [17]. Fixed: extended service terms are enforced since May 4, 2026 (no free grace period, monthly rate plus 3 percent, 23 percent without a monthly plan) [16]; the "no enforcement date" statement and the "3 percent not confirmed" note were outdated. Copilot Business now matches unit 1 of the Copilot course: $18.00 yearly / $18.90 monthly on an annual commitment, list $21.00 [2][17]; $25.20 kept as the monthly-term price [2]. Confirmed: 20 percent monthly-term premium ($23.50 vs $28.20) [2], discount window July 1 to December 31, 2026, first year only [2].
- Open: recheck Copilot Business prices in January 2027.

### Round B: critic/SEO/expert 2026-12-04

- About box, Updated line, prev/next (course page as no previous unit) and 7 FAQs checked; correct. Corrected character counts in the SEO table. No text added (word count stays 4,595). No overlap with unit 2 beyond one cross-link.
