---
title: "Microsoft 365 Licensing Explained: Business, E3, E5 and Add-ons"
summary: "Microsoft 365 licensing explained: how base plans and add-ons fit together, Business plans versus E3 and E5, where Copilot fits, current US list prices and how group-based licensing keeps assignments clean."
status: approved
publish: true
author: mirko-p
date: 2026-12-03
render: v2
topics: [microsoft-365, microsoft-365-business-premium, microsoft-365-e3, microsoft-365-e5, copilot-chat, microsoft-365-admin-center]
video: mVl-7fpnIX4
video_title: "Licensing in Microsoft 365 - Simply Explained"
video_date: 2026-10-24
keypoints:
  - "Microsoft 365 licenses are per-user subscriptions: one base plan per person, with add-ons on top for extra capabilities."
  - "Business plans are for up to 300 users. Enterprise plans such as E3 and E5 have no user cap."
  - "Microsoft's US pages list Business Basic at $7.00, E3 at $39.00, E5 at $60.00 and Microsoft 365 Copilot at $30.00 per user per month, paid yearly."
  - "Group-based licensing assigns licenses through group membership but doesn't support nested groups."
  - "In practice, most wasted spend comes from overlapping licenses and unused seats, not from the choice of tier."
faq:
  - q: "How does Microsoft 365 licensing work?"
    a: "Each license is a subscription for one user. A person gets a base plan, such as Business Standard or Microsoft 365 E3, which includes email, Teams and the Office apps. Add-ons, such as Microsoft 365 Copilot, attach to that base plan and add specific capabilities."
  - q: "What is the difference between Microsoft 365 Business and Enterprise plans?"
    a: "Business plans (Basic, Standard, Premium and Apps for business) are sold for organizations with up to 300 users. Enterprise plans such as E3 and E5 have no user limit and add more advanced security, compliance and management features."
  - q: "What does E5 add compared to E3?"
    a: "According to Microsoft's plan page, E5 adds advanced identity and access management, extended detection and response (XDR) and SIEM capabilities, Power BI Pro and Teams Phone on top of what E3 includes."
  - q: "Can I mix E3 and E5 licenses in one tenant?"
    a: "Yes. Licenses are assigned per user, so you can give E5 to the people who need its security or analytics features and keep everyone else on E3. This is often cheaper than putting the whole company on E5."
  - q: "Does group-based licensing support nested groups?"
    a: "No. Microsoft Learn states that group-based licensing doesn't currently support nested groups. If you assign licenses to a group that contains other groups, only the direct members of the first-level group get licenses."
  - q: "Is Microsoft 365 Copilot included in E3 or E5?"
    a: "No. Microsoft 365 Copilot is a paid add-on that Microsoft lists at $30.00 per user per month, paid yearly, on top of an eligible plan such as E3 or E5. Copilot Chat, which answers from web content, is included at no extra cost with eligible Microsoft 365 plans."
---

Microsoft 365 licensing looks complicated because the price list is long. The model underneath is simple: every license is a monthly subscription for one person, built from a base plan and optional add-ons. Once you see those two layers, the price list makes sense, and so does where most of the money is wasted.

This guide explains the plan families, what separates E3 from E5, where Copilot fits and how to assign licenses so they stay tidy. Prices and rules come from Microsoft's plan pages and Microsoft Learn, linked at the end.

## Microsoft 365 licensing explained: base plan and add-ons

A **base plan** gives a person an account and the core services: email, Teams, OneDrive and the Office apps. Every licensed user needs one. An **add-on** attaches to a base plan and adds one capability, such as Copilot or Teams Premium.

Three terms show up everywhere:

- **Tenant:** your organization's space in Microsoft's cloud, holding users, mail and files.
- **Seat:** one person's license.
- **SKU:** a specific product you can buy, such as "Microsoft 365 E3".

Because you pay per person, the bill grows in a straight line with headcount. So every unused seat costs the full price every month.

## Business plans

The Business family is for organizations with up to 300 users. These are the current US list prices on Microsoft's plan page (per user per month, paid yearly):

| Plan | Price | Office apps | Highlights |
|---|---|---|---|
| Business Basic | $7.00 | Web and mobile only | Email, Teams, 1 TB OneDrive storage |
| Business Standard with Copilot | $23.50 | Desktop, web and mobile | Desktop apps on up to 5 PCs or Macs, 5 tablets and 5 phones per user |
| Business Premium with Copilot | $32.00 | Desktop, web and mobile | Adds device management, advanced threat protection and data protection (Intune, Defender, Purview) |
| Apps for business | $10.00 | Desktop and web | Office apps and 1 TB storage, no business email |

Versions without Teams are cheaper, for example Business Basic without Teams at $5.40. Prices vary by region, currency and agreement, so check them before you budget.

My recommendation for most small businesses: if you need device management and protection against phishing, Business Premium usually beats buying those tools one by one.

## E3 versus E5

Enterprise plans have no user cap. Microsoft's enterprise plan page lists **Microsoft 365 E3 at $39.00** and **E5 at $60.00** per user per month, paid yearly, with Teams included. E5 without Teams is $51.45. Microsoft also lists a newer E7 plan at $99.00.

| Capability | E3 | E5 |
|---|---|---|
| Office apps, email, Teams | Included | Included |
| Identity and access management | Enhanced | Advanced |
| XDR and SIEM capabilities | Not listed | Included |
| Power BI Pro | Not included | Included |
| Teams Phone | Not included | Included |

Ask which people need E5, not whether the whole company does. Licenses are per user, so a security team can run on E5 while everyone else stays on E3. My rule of thumb: if a person needs two or three E5-only capabilities, compare the upgrade with the cost of the separate add-ons. If they need one, the add-on is usually cheaper. For frontline staff, see our comparison of [Microsoft 365 F3 and E3](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-f3-vs-e3-license-differences/).

## Where Copilot fits

Microsoft 365 Copilot is an add-on, not a base plan. Microsoft lists it at **$30.00 per user per month, paid yearly**, on top of an eligible Microsoft 365 plan. The real cost per person is therefore the base plan plus Copilot. On the Business side, Microsoft also lists Microsoft 365 Copilot Business at $18.00 per user per month (a promotional price, regularly $21.00, offered from July 1 to December 31, 2026), and sells Standard and Premium as bundles that already include Copilot.

Don't confuse it with **Copilot Chat**. Microsoft states that Copilot Chat is included at no additional cost for Entra account users with an eligible Microsoft 365 subscription. It answers from web content. The paid license also lets Copilot use your own emails, files and meetings. See [Is Copilot free in Outlook and Word?](https://www.m365.fm/community/u/mirko-p/blog/is-copilot-free-in-outlook-and-word-copilot-chat-vs-microsoft-365-copilot/) and [Microsoft Copilot license types](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-license-types-and-requirements/).

## How licenses get assigned

There are two ways to assign a license in the Microsoft 365 admin center:

- **Direct assignment:** an admin picks a user and assigns the license. Fine for a handful of people.
- **Group-based licensing:** you assign the license to a group, and every member gets it. Joining the group grants it, leaving removes it.

Microsoft Learn lists a few rules worth knowing:

- Group-based licensing **doesn't support nested groups**. Only direct members of the licensed group get licenses.
- You can assign licenses to a maximum of **20 groups at a time**.
- When moving a user between licensed groups, **add them to the new group first**, confirm the license is applied, then remove them from the old group. The reverse order leaves the user unlicensed for a while.
- An add-on assigned alone to a group fails, because it needs its base product.

The most common errors are "not enough licenses" and "conflicting service plans". Our guide to [fixing group-based licensing errors](https://www.m365.fm/community/u/mirko-p/blog/fix-group-based-licensing-assignment-errors/) walks through each one.

## Where the money leaks

The tier you pick is the visible decision. The waste usually happens later:

- **Overlap.** A user with an old direct license joins a licensed group and ends up with two base plans. Give every person exactly one primary license.
- **Inactive accounts.** Accounts that haven't signed in for weeks still hold paid licenses. Review sign-in activity regularly.
- **Leavers.** A disabled account keeps its license until someone removes it. Convert the mailbox to a shared mailbox if you need the data, then free the seat.
- **Unassigned licenses.** Purchased seats that sit in the pool are paid for anyway. Match purchases to actual headcount at renewal.

My recommendation: open the Licenses page in the Microsoft 365 admin center once a month and work through these four points. No extra tools are needed.

## Related

- [Microsoft 365](https://www.m365.fm/entity/microsoft-365/)
- [Microsoft 365 E3](https://www.m365.fm/entity/microsoft-365-e3/)
- [Microsoft 365 E5](https://www.m365.fm/entity/microsoft-365-e5/)

## Sources

- [Microsoft 365 business plans and pricing (Microsoft)](https://www.microsoft.com/microsoft-365/business/microsoft-365-plans-and-pricing)
- [Microsoft 365 enterprise plans and pricing (Microsoft)](https://www.microsoft.com/microsoft-365/enterprise/microsoft-365-plans-and-pricing)
- [Microsoft 365 Copilot for enterprise (Microsoft)](https://www.microsoft.com/copilot/solutions/enterprise)
- [Assign or unassign licenses to a group in the Microsoft 365 admin center (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/admin/manage/manage-group-licenses)
