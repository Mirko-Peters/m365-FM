# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Lighthouse: MSP Guide with GDAP (2026) (52 characters) |
| Meta description | Microsoft 365 Lighthouse for MSPs: requirements, GDAP templates, roles, baselines, Partner Center benefits and a daily routine, as of December 2026. (148 characters) |
| Slug | https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-lighthouse-partner-center/ |
| Main keyword | Microsoft 365 Lighthouse |
| Search intent | Informational and how-to: "What is Microsoft 365 Lighthouse, can I use it, and how do I set it up with GDAP to manage many customer tenants?" Secondary: "What do Partner Center benefits include?" Audience: MSP technicians and owners, partner account managers, customers who want to know what their partner can access |
| Secondary keywords | Microsoft 365 Lighthouse requirements, Lighthouse GDAP templates, granular delegated admin privileges, GDAP auto-extend, Lighthouse roles, Lighthouse baselines, deployment plan, Partner Center benefits, Partner Launch Benefits, Partner Success Core, Partner Center MFA, Lighthouse 2500 users |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,054 (`wc -w`, H1 to end of "Conclusion and next steps") |

# Competitive analysis

Checked on December 4, 2026, for "Microsoft 365 Lighthouse", "Microsoft 365 Lighthouse guide for MSPs GDAP 2026" and "Partner Center benefits" (web search, US results).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com Lighthouse overview, requirements, FAQ | 600 to 2,000 each | authoritative requirements, cost, data latency | split over many pages; overview last updated November 2024; no routine, no role design |
| getnerdio.com "GDAP vs Partner Center vs Lighthouse: MSP Guide 2027" (modified November 20, 2026) | 3,000 | explains the layers (GDAP, Partner Center, Azure Lighthouse, Microsoft 365 Lighthouse) and renewal waves | no step-by-step setup, benefits only in one line, vendor product focus |
| techcommunity.microsoft.com Lighthouse blog posts on GDAP templates (2023 and 2024) | 800 to 1,200 | template walkthroughs | dated; no current benefits, no customer view |
| microsoftpartners.microsoft.com Lighthouse page | short | product positioning | marketing page, no how-to |

**Gaps this article fills:** one current page that answers "can I use Lighthouse, and how do I run it safely?" It combines the requirements (CSP, GDAP or DAP, 2,500 licensed users, same region) with the GDAP rules from the December 2026 FAQ, the five default support roles and just-in-time access in Lighthouse templates, the Lighthouse RBAC roles, baselines and detection scans, Partner Center security requirements and the current benefits packages, plus a daily routine, a customer checklist and a worked onboarding example. Every claim cites a Microsoft page opened on December 4, 2026.

---

# Microsoft 365 Lighthouse: Manage Many Tenants with GDAP and Partner Center

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft 365 Lighthouse is a free, multi-tenant portal for partners in the Cloud Solution Provider (CSP) program. It shows the health, risky users, device compliance, threats and alerts of many customer tenants in one place and lets you apply standard configurations [1][2][4]. Full features need a GDAP or DAP relationship, a qualifying subscription, no more than 2,500 licensed users and the same region as the partner [3]. Partner Center is where that relationship, billing and your partner benefits live.

> **Key takeaways**
> - Lighthouse costs nothing extra, but only CSP partners (direct bill or indirect reseller) can sign up. Customers do not need to enroll in CSP [2][3].
> - Customer tenants that miss the requirements get only GDAP management, user search, user details, tenant tagging and service health [3].
> - GDAP relationships last at most two years. Auto-extend adds six months but is not possible with Global Administrator in the relationship [6].
> - Lighthouse GDAP templates come with five default support roles and optional just-in-time access, which needs Entra ID P2 [7].
> - Lighthouse RBAC roles control what you see in Lighthouse. Access to customer data comes only from GDAP [8].
> - As of December 2026, Partner Launch, Core and Expanded benefits give $700, $2,400 or $5,000 in Azure credits per year plus internal-use licenses [10].

> **About this unit:** This is unit 2 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit shows how managed service providers run many tenants with Lighthouse and what Partner Center offers them. The previous unit is [Microsoft 365 licensing and CSP](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/), which covers the same relationship from the customer's side. The next unit is [Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/).

## What Lighthouse is, and what it is not

A tenant is one organization's private part of Microsoft 365, with its own users, mailboxes, files and settings. Most people work in exactly one. A managed service provider (MSP) works in dozens: a dental practice, a law firm, a small manufacturer and a café chain, each with its own tenant and its own problems.

Without a shared view, that means 50 admin centers and 50 browser tabs every morning. Lighthouse replaces this with one portal. Microsoft describes it as a way to manage and secure customer tenants at scale, with multi-tenant views, user tasks such as password resets and MFA adoption, device compliance insights, threat details from Microsoft Defender XDR, a default security baseline for small and medium-sized businesses, and AI-driven sales recommendations for account managers [1].

The first video of this unit has a good image for it: Lighthouse is a control room, not a workshop. You spot problems and apply standard fixes there. Deep configuration still happens in each tenant's own admin centers.

Three names are easy to mix up:

| Name | What it manages | Who uses it |
|---|---|---|
| Microsoft 365 Lighthouse | Microsoft 365 customer tenants: users, devices, threats, baselines | MSPs in CSP [1][2] |
| Azure Lighthouse | Azure resources and subscriptions across tenants | service providers for Azure; not covered here |
| Partner Center | the partner relationship with Microsoft: customers, billing, GDAP, benefits, support | everyone in the partner program [9][10] |

## Who can use Lighthouse

Lighthouse is built for partners, not for an organization's internal IT team. The partner must be enrolled in CSP as an indirect reseller or a direct-bill partner [2][3]. There is "no additional costs" for using it [2]. It is available in all countries where Microsoft 365 is available except China and the Palestinian Authority, and not in national clouds [2].

### Requirements for full functionality

A customer tenant is actively monitored and managed only when it meets all four conditions [3]:

| Requirement | Detail |
|---|---|
| Delegated access | GDAP or DAP for the partner. An indirect reseller relationship is no longer required. If both exist, GDAP takes precedence for technicians in GDAP-enabled security groups |
| Subscription | at least one Enterprise, Business, Frontline or Education subscription of Microsoft 365, Office 365, Exchange Online, Windows 365 Business or Microsoft Defender for Business |
| Size | no more than 2,500 licensed users |
| Region | same geographic region as the partner: Americas, European Union, or Asia plus Australia |

Tenants that miss these get a limited set: GDAP setup and management, user search, user details, tenant tagging and service health [3].

Some views need more [3]:

- **Devices:** customer devices enrolled in Intune with compliance policies assigned.
- **Risky users, MFA and self-service password reset reports:** Entra ID P1 or later (included in Business Premium and E3; P2 in E5).
- **Threats:** devices enrolled in Intune and protected by Microsoft Defender Antivirus.

So a customer on Business Standard without Intune appears in Lighthouse, but its device and threat views stay empty. That is a licensing conversation, not a Lighthouse bug.

### Timing

It can take up to 48 hours for a new customer's data to appear [2]. Changes made in Lighthouse refresh the deployment status automatically, but "changes made outside of Lighthouse are not immediately detected" until the next scheduled scan or a manual **Run detection** [2]. Expect this when a technician fixes something in the Intune admin center and Lighthouse still shows red.

## Partner Center: the relationship behind everything

Partner Center is the single portal for the partner's relationship with Microsoft: program membership, customers, billing, GDAP relationships, benefits and support. The second video of this unit walks through it and warns about two setup traps worth knowing:

- **Viral tenants:** if your company domain already exists as an unmanaged tenant created through self-service sign-ups, enrollment gets complicated. Check this before you start.
- **Profile details:** small formatting errors, such as the phone number format, can stall verification.

Both come from the video, not from Microsoft documentation, but they match what partners report. All CSP partners must pass business verification and annual vetting [12].

### Security requirements for partners

Partner access to many customers makes the partner tenant a prime target. Microsoft's partner security requirements say [9]:

- Enable MFA for all user accounts in the partner tenant. Security defaults or Entra ID P1/P2 per user meet this.
- Partners who integrate with Partner Center APIs must adopt the Secure Application Model. Microsoft strongly recommends it for automation against Graph and other APIs.
- Use GDAP for least-privileged, time-bound access.
- Admin agents in the CSP tenant should use Entra ID P2.
- Partners who do not meet the requirements can lose the ability to transact in CSP or to manage customer tenants with delegated admin rights.

Scripts that log in with a user name and password belong in that last bucket. How app permissions work is the topic of [unit 3](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/).

## GDAP: least privilege for partners

Granular delegated admin privileges (GDAP) replace the old all-or-nothing delegated admin model (DAP). With GDAP, the customer explicitly grants specific Microsoft Entra roles for a limited time. Partners no longer receive Global Administrator by default; they get lower permissions, including read access to the customer directory [5].

The rules that matter, as of December 2026 [5][6]:

| Rule | Value |
|---|---|
| Maximum duration | two years; permanent relationships are not allowed |
| Pending request | expires after 90 days if the customer does nothing |
| Auto-extend | adds six months each time; customer consent not needed to enable it |
| Global Administrator | a relationship that contains it cannot auto-extend |
| Security groups | up to 100 per customer when assigning Entra roles |
| DAP for new customers | not granted since September 25, 2023 |
| Expiry | existing customer subscriptions are not affected; the partner must request a new relationship |
| Guest accounts | do not work with GDAP |

Microsoft's least-privilege guidance from the FAQ [6]:

- Service Support Administrator is the least-privileged role for creating support tickets.
- Global Reader, Directory Reader or Partner Tier 2 Support for read-only access.
- Request a time-bound Global Administrator only for known issues that need it.
- Do not replace Global Administrator with "every possible Microsoft Entra role".

Customers can also configure cross-tenant access to trust MFA from the partner tenant. Otherwise, technicians may be limited to MFA methods that the customer admin can register for them [6].

### A practical GDAP role design (our recommendation)

| Partner security group | Entra roles | Who |
|---|---|---|
| L1-Helpdesk | Helpdesk Administrator, Service Support Administrator | first-line technicians |
| L2-Workloads | Exchange Administrator, SharePoint Administrator, Teams Administrator, Intune Administrator | second-line technicians |
| Security-Ops | Security Reader, Security Operator | security analysts |
| Licensing | License Administrator, Billing Administrator | account managers |
| Break-fix-GA | Global Administrator, in a separate short relationship without auto-extend | requested per incident with the customer |

Keep Global Administrator out of the standing relationship, so the main relationship can auto-extend [6]. Start small and add a role when a real ticket proves the need.

## Setting up GDAP in Lighthouse with templates

You can create GDAP relationships in Partner Center, but Lighthouse makes it repeatable with templates [7]:

1. In Lighthouse, select **Home > Set up GDAP**, or go to **Delegated access > GDAP templates** and select **Create a template**.
2. Lighthouse offers five default support roles: **Account manager, Service desk agent, Specialist, Escalation engineer and Administrator**. Rename them to match your tiers and assign Entra roles, either Microsoft's recommended roles or your own selection.
3. Give every support role you use at least one security group. Leave unused roles without groups.
4. Optionally turn on **just-in-time (JIT) access** for a group: set user eligibility expiration, JIT access duration and an approver group. This needs Microsoft Entra ID P2. Technicians request access in the My Access portal, and an approver reviews it.
5. Save the template, then use **Assign template** and select customer tenants. Each tenant can have one template at a time.
6. For customers without GDAP, Lighthouse generates a relationship request link under **Delegated access > Relationships**. Send it to an admin in the customer tenant. You can edit the email text, not the link.

After approval, changes can take up to an hour to show in Lighthouse. Relationships then appear in Partner Center and the security groups in Microsoft Entra ID [7].

Lighthouse needs at least one prerequisite per customer: a reseller relationship or an existing GDAP relationship in Partner Center [7].

## Lighthouse roles: what you see versus what you can touch

Lighthouse has its own role-based access control. These roles decide what a person sees and changes in Lighthouse itself. They "don't grant access to customer data". That comes from GDAP in each customer tenant [8].

| Lighthouse role | What it can do [8] |
|---|---|
| Administrator | full Lighthouse permissions: manage RBAC and GDAP, audit logs, baselines, tags, alerts |
| Author | manage tenants, tags, alert rules and baselines; create, edit and assign baselines |
| Operator | manage customer tenants within the GDAP permissions per customer; assigned automatically to users with at least one Entra role |
| Account Manager | opportunities, subscription renewals and license requests across the partner tenant |
| Reader | read-only view of tenant status, alerts, baselines and delegated access status |

Many actions need both a Lighthouse role and an Entra role through GDAP [8]. A common support case is "I can see the tenant but cannot reset a password". The answer is almost always a missing Entra role in the GDAP group, not a Lighthouse role.

## Baselines and deployment plans

The **default baseline** applies to all managed tenants and is found under **Deployment > Baselines > Default baseline** [4]. Its tasks fall into six categories [4]:

1. Identity protection
2. Email and apps protection
3. Endpoint enrollment
4. Endpoint protection
5. Data protection
6. End-user experience

Each tenant gets a deployment plan built from the baseline. Two details from the FAQ prevent surprises [2]:

- A task is "Not compliant" if one or more users have a setting that is missing or not compliant. Unlicensed users can be excluded, or you assign the missing license.
- "Dismissal of a deployment task impacts all users in the tenant", including dismissals such as "Risk accepted" or "Resolved through a third party". Use them with a written reason.

One wording trap the video points out: "compliant" in Lighthouse means the tenant matches the baseline you chose. It does not mean anyone passed a legal audit.

Recent changes worth knowing: since January 2025 you can create an executive summary report per tenant from **Overview > Summary**, and since March 2025 the **Assigned roles** page separates Lighthouse RBAC roles from Entra roles [11]. Microsoft's What's new page shows no Lighthouse entries for 2026 as of December 4, 2026 [11].

## The sales side: renewals and opportunities

Lighthouse is also a business tool. Account managers see **Subscription renewals**, a **Licenses** tab with assigned licenses per plan, and an **Opportunities** page with renewal-related opportunities [11]. Viewing opportunities needs only the Account Manager role in Lighthouse, not extra permissions from the customer [3].

Used well, this connects directly to [unit 1](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/). The renewal list is where you start the seat review 90 days before renewal, while the seven-day window after renewal still lies ahead. A partner who only uses Opportunities to upsell loses trust. A partner who also shows unused seats keeps the customer.

## Partner Center benefits as of December 2026

Benefits packages give partners licenses for their own use, Azure credits and support. Microsoft lists these allocations on the "Benefits at a glance" page (last updated November 16, 2026) [10]:

| Item | Partner Launch | Partner Success Core | Partner Success Expanded |
|---|---|---|---|
| Azure credits per year | $700 | $2,400 | $5,000 |
| Microsoft 365 Business Premium (no Teams) | 5 users | 15 users | 35 users |
| Microsoft 365 Copilot | 1 (Copilot Business) | 5 (Copilot Business) | 35 |
| Copilot Studio credits | none listed | none listed | 25,000 per month |
| Entra ID P2 | 5 users | 15 users | 35 users |
| Defender Suite | 5 users | 15 users | 35 users |
| Windows 365 Enterprise | none listed | 1 | 2 |
| Advisory hours | none listed | 5 | 10 |
| Partner cloud support incidents | none listed | 2 | 5 |

There is also a separate Partner Success Advanced package that does not replace Core. Its allocations include a bundle of 15 Business Premium plus Copilot Business users, 10 standalone Business Premium users, 5 Microsoft 365 Copilot users and 25 Entra ID P2 users; its Azure credits are listed in the Benefits Guide, not on this page [10]. Prices are not on the page; they are shown in Partner Center [10]. Microsoft notes a mid-cycle refresh with 18 additions and increases, and that the quantities shown are totals, not amounts added to earlier allocations [10].

The second video is titled "FY26". Allocations change between fiscal years, so check your Benefits workspace before you plan internal licenses around them.

Internal-use licenses are for your own staff. Use them to run your own tenant the way you want customers to run theirs: Business Premium with Intune, Entra ID P2 for admin agents [9], Defender, and a Copilot pilot.

## A daily and weekly MSP routine

**Daily (15 minutes):**

- [ ] Review the alerts page and the risky users view across tenants.
- [ ] Check tenants with new non-compliant devices.
- [ ] Check deployment plan tasks that changed status since yesterday; run detection where a fix was made outside Lighthouse [2].
- [ ] Look at service health for incidents that affect several customers.

**Weekly:**

- [ ] Review GDAP relationships that expire in the next 30 days and requests still pending.
- [ ] Review JIT approvals and who still holds eligibility.
- [ ] Check subscription renewals due in the next 90 days and start seat reviews.

**Quarterly:**

- [ ] Compare each support role's Entra roles with the tickets of the quarter. Remove roles nobody used.
- [ ] Review Lighthouse RBAC assignments for people who changed jobs or left.
- [ ] Re-check your benefits allocations.

## For customers: what to ask your partner

If you are the customer, Lighthouse is invisible to you, but GDAP is not. Ask these questions once a year:

- [ ] Which GDAP relationships exist, which roles do they include, and when do they end? (Visible to your admins in the Microsoft admin center under partner relationships.)
- [ ] Does any relationship include Global Administrator? Why, and for how long?
- [ ] Is MFA from the partner tenant trusted through cross-tenant access, or do technicians use other methods [6]?
- [ ] Do you still have an old DAP relationship? If so, ask the partner to remove it.
- [ ] Who receives termination notifications? Microsoft sends them to users with the Global Administrator role [6].

## Worked example: onboarding a 60-user customer

*Illustrative example.* An MSP signs a law firm with 60 users on Microsoft 365 Business Premium, bought through the MSP as an indirect reseller. The firm is in the European Union, like the MSP.

**Week 1, relationship:**

- Requirements check: 60 licensed users (below 2,500), Business Premium (qualifying), same region. Full functionality is possible [3].
- The MSP assigns its standard GDAP template: Service desk agent with Helpdesk Administrator and Service Support Administrator; Specialist with Exchange, SharePoint, Teams and Intune Administrator; Account manager with License Administrator. Escalation engineer uses JIT with an approver group [7].
- The relationship request link goes to the firm's managing partner, who approves it. No Global Administrator in the standing relationship, so auto-extend is enabled [6].
- The firm configures cross-tenant access to trust MFA from the MSP tenant [6].

**Week 1 to 2, data:**

- Lighthouse shows the tenant within 48 hours [2]. Device views stay empty because nothing is enrolled in Intune yet [3].

**Week 2 to 6, baseline:**

- The deployment plan shows the identity tasks first. The MSP enforces MFA, then enrolls devices in Intune, then assigns compliance policies. Device and threat views fill as devices enroll [3].
- One task is dismissed as "Resolved through a third party" because the firm uses another backup tool. The dismissal applies to all users [2], so the reason goes into the ticket.

**Ongoing:**

- The renewal date appears in Subscription renewals. Ninety days before it, the account manager runs the unit 1 seat review with the firm.
- When a lawyer's mailbox needs a litigation hold, the Specialist group already holds Exchange Administrator. Nobody asks for Global Administrator.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Global Administrator in the standing GDAP relationship | no auto-extend, maximum blast radius [6] | separate short relationship for break-fix |
| Giving all Entra roles instead of Global Administrator | Microsoft advises against it [6] | role per task, add only when a ticket proves need |
| Expecting device views without Intune | device and threat views need Intune enrollment [3] | discuss licensing and enrollment at onboarding |
| Trusting a red task after a fix in another portal | outside changes appear only after the next scan [2] | select **Run detection** |
| Dismissing tasks without a reason | dismissal affects all users in the tenant [2] | document every dismissal |
| Confusing Lighthouse roles with customer access | Lighthouse roles do not grant customer data access [8] | fix the GDAP group's Entra roles |
| Guest accounts for technicians | guest accounts do not work with GDAP [6] | use GDAP security groups |
| Planning on last year's benefits | allocations change [10] | check the Benefits workspace |

## Limits and licensing as of December 2026

- **Cost:** no additional cost for Lighthouse [2].
- **Eligibility:** CSP partners only; customer tenants up to 2,500 licensed users, same region, qualifying subscription [3].
- **Availability:** not in China, the Palestinian Authority or national clouds [2].
- **GDAP:** two years maximum, auto-extend by six months, no auto-extend with Global Administrator, 100 security groups per customer [5][6].
- **JIT access in templates:** needs Entra ID P2 [7].
- **Benefits:** Launch $700, Core $2,400, Expanded $5,000 Azure credits per year; package prices only in Partner Center [10].

## Notes on the unit videos

The Lighthouse video describes requirements and cost correctly. It mentions machine-learning sales recommendations including Copilot adoption, which matches Microsoft's description of AI-driven recommendations [1]. The Partner Center video is titled "FY26"; check current allocations in your Benefits workspace [10]. Its warnings about viral tenants and phone number formats are practical advice from the video, not Microsoft documentation. Its mention of mandatory MFA for API calls is consistent with Microsoft's partner security requirements [9].

## FAQ

### Is Microsoft 365 Lighthouse free?

Yes. Microsoft says there are no additional costs for using Lighthouse to manage Microsoft 365 customer tenants [2]. You must be enrolled in the CSP program as an indirect reseller or direct-bill partner [2][3].

### Can an internal IT team use Microsoft 365 Lighthouse?

Not for its own tenant. Lighthouse is built for CSP partners who manage customer tenants, and partner tenants cannot be managed in it [2].

### What are the requirements for a customer tenant in Lighthouse?

GDAP or DAP for the partner, at least one qualifying Microsoft 365, Office 365, Exchange Online, Windows 365 Business or Defender for Business subscription, no more than 2,500 licensed users, and the same region as the partner [3].

### How long does a GDAP relationship last?

Up to two years. With auto-extend, the end date moves by six months each time, unless the relationship includes Global Administrator [6].

### Why can I see a customer in Lighthouse but not change anything?

Lighthouse roles control what you see in Lighthouse; changing customer data needs a Microsoft Entra role through a GDAP security group [8]. Check the group membership and its roles.

### How long does it take for customer data to appear in Lighthouse?

Up to 48 hours after onboarding [2]. Changes made outside Lighthouse show after the next scheduled scan or a manual detection run [2].

### What do Partner Center benefits include?

As of December 2026, the Launch, Core and Expanded packages include Azure credits ($700, $2,400 or $5,000 per year), internal-use licenses such as Business Premium, Copilot, Entra ID P2 and Defender Suite, and, for Core and Expanded, advisory hours and support incidents [10].

## Conclusion and next steps

Microsoft 365 Lighthouse gives an MSP one control room for many small tenants, at no extra cost. Its value depends on two things outside Lighthouse: a clean GDAP design in which every technician holds only the roles a task needs, and customer licensing that lights up the device and identity views. Partner Center ties it together with the relationship, the security requirements and the benefits that run your own tenant.

Your next steps:

1. Check every customer against the four requirements and note who gets only the limited feature set.
2. Build one GDAP template with the five support roles, move Global Administrator into a separate short relationship and turn on auto-extend for the rest.
3. Assign Lighthouse RBAC roles: Operator for technicians, Author for the people who maintain baselines, Account Manager for sales.
4. Start the daily routine and add the 90-day renewal review from [unit 1](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/).
5. Continue with [unit 3, Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/), to automate work across tenants without broad rights. For Conditional Access policies that you roll out to customers, see [unit 4](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/); for Intune app protection, [unit 5](https://www.m365.fm/learn/course/m365-administration-professional/intune-app-protection-policies/). For agent governance across several tenants, see [unit 20](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/).

All units, videos, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/m365-administration-professional/). Related: [Microsoft 365 Lighthouse](https://www.m365.fm/entity/microsoft-365-lighthouse/), [Microsoft Partner Center](https://www.m365.fm/entity/microsoft-partner-center/), [Azure Lighthouse](https://www.m365.fm/entity/azure-lighthouse/), and our post [Manage multiple tenant accounts in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/manage-multiple-tenant-accounts-in-microsoft-365/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 4, 2026 (S).

1. Overview of Microsoft 365 Lighthouse (last updated November 11, 2024). Microsoft Learn. https://learn.microsoft.com/microsoft-365/lighthouse/m365-lighthouse-overview (S)
2. Microsoft 365 Lighthouse frequently asked questions (last updated August 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-faq (S)
3. Requirements for Microsoft 365 Lighthouse (footer: last updated January 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-requirements (S)
4. Overview of using Microsoft 365 Lighthouse baselines to deploy standard tenant configurations (last updated July 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-deploy-standard-tenant-configurations-overview (S)
5. Introduction to granular delegated admin privileges (GDAP) (last updated April 28, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/customers/gdap-introduction (S)
6. GDAP frequently asked questions (last updated October 28, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/gdap-faq (S)
7. Set up GDAP for your customers in Microsoft 365 Lighthouse (last updated December 20, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-setup-gdap (S)
8. Overview of permissions in Microsoft 365 Lighthouse (last updated May 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-overview-of-permissions (S)
9. Partner security requirements (last updated September 11, 2025). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/partner-security-requirements (S)
10. Partner benefits packages at a glance (last updated November 16, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/benefits/benefits-at-a-glance (S)
11. What's new in Microsoft 365 Lighthouse. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-whats-new (S)
12. CSP authorization overview (last updated May 18, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/enroll/csp-overview (S)

# Editorial notes

- Unit 2 of 20, course `m365-administration-professional`, videos nExLxjt9LPs ("Microsoft 365 Lighthouse: The Free Tool You Aren't Using", 15:21) and uiVjifpxK38 ("Microsoft Partner Center Explained: FY26 Benefits & CSP Guide", 16:34). The site embeds them before the first H2; no YouTube links in the text.
- Main keyword "Microsoft 365 Lighthouse" (partner side). Unit 1 owns CSP buying, NCE terms and seat reviews; this article links there and does not repeat the NCE rules. Unit 3 owns app permissions and the Secure Application Model in practice.
- Our recommendations (not Microsoft statements): GDAP role design table, daily/weekly/quarterly routine, customer checklist, worked example (illustrative).

## Review log

### Round 1: draft 2026-12-04

- Read the brief, the Unit 2 section, sources [10] to [15] of the big article and the fact-check log of the big article "Microsoft 365 Administration Guide", the German transcripts of both videos and the English summary of uiVjifpxK38 (no summary in the repo for nExLxjt9LPs).
- Re-opened every source today. Changes against the big article: (1) GDAP FAQ [6] now also states the 90-day expiry of pending requests, that guest accounts do not work with GDAP, the MFA trust option and the least-privilege roles for tickets and read-only access; added. (2) Lighthouse GDAP templates with five default support roles and JIT (Entra ID P2) [7] and Lighthouse RBAC roles [8] added. (3) Benefits page [10] now also lists Partner Success Advanced and a mid-cycle refresh; added. (4) Lighthouse availability (not in China, Palestinian Authority, national clouds) [2] added.
- Video claims not repeated as facts: viral tenant and phone format warnings (practical advice from the video, labeled as such).
- Not claimed: a DAP end date (the FAQ gives none), a maximum JIT duration (not stated), custom baseline limits (not stated on the opened page).
- The customer-side path to view partner relationships is described generally ("partner relationships" in the Microsoft admin center); no source opened today states the exact menu path.
- Checked: no exam codes, no certification wording, no em dashes, no YouTube links. Internal links: course page (3), previous unit 1 (3), next unit 3 (3), units 4, 5, 20; blog post `manage-multiple-tenant-accounts-in-microsoft-365` verified with `publish: true`; entities `microsoft-365-lighthouse`, `microsoft-partner-center`, `azure-lighthouse`, `mirko-peters` verified in `data/entities.json`.
- Open: Lighthouse overview [1] and requirements [3] have old footer dates and conflicting metadata; recheck in Q1 2027. Recheck benefits allocations at the start of Microsoft's next fiscal year (July 2027).

### Round A: fact check 2026-12-04

- Re-opened [5], [6], [7], [10]. Confirmed: five default support roles in Lighthouse GDAP templates (the page does not map Entra roles to them, so the worked example is our design), JIT needs Entra ID P2 with approval in My Access, one template per tenant [7]; pending requests expire after 90 days, two-year maximum, six-month auto-extend, no auto-extend with Global Administrator [6]; 100 security groups per customer [5]. Fixed: Partner Success Advanced allocations made precise (15 Business Premium plus Copilot Business bundle, 10 Business Premium, 5 Copilot, 25 Entra ID P2) [10].

### Round B: critic/SEO/expert 2026-12-04

- About box, Updated line, prev/next links, 7 FAQs and two course page links checked; correct. Corrected character counts in the SEO table. Overlap with unit 1 limited to the renewal cross-reference. Word count 4,054.
